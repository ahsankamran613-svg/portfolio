import { type CSSProperties, useEffect, useRef, useState } from 'react';

interface Spark {
  dx: number;
  dy: number;
}

interface ClickBurst {
  id: number;
  x: number;
  y: number;
  sparks: Spark[];
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [data-cursor="interactive"]';

const RED_CORE = '#ff1e42';
const RED_BRIGHT = '#ff4d6d';

export function VibratingCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: -120, y: -120 });
  const ringPosRef = useRef({ x: -120, y: -120 });
  const rafRef = useRef<number | null>(null);
  const burstIdRef = useRef(0);
  const visibleRef = useRef(false);
  const lastTargetRef = useRef<EventTarget | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)');

    const updateEnabled = () => {
      const matches = finePointer.matches;
      setEnabled(matches);
      if (matches) {
        document.documentElement.classList.add('custom-cursor-active');
      } else {
        document.documentElement.classList.remove('custom-cursor-active');
      }
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);

    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    // Snappy dual-layer loop: core dot updates synchronously on pointermove (0ms lag);
    // trailing hover round catches up quickly with crisp 0.48 lerp
    const animateLoop = () => {
      const tx = targetRef.current.x;
      const ty = targetRef.current.y;

      ringPosRef.current.x += (tx - ringPosRef.current.x) * 0.48;
      ringPosRef.current.y += (ty - ringPosRef.current.y) * 0.48;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
      }

      const dist = Math.hypot(tx - ringPosRef.current.x, ty - ringPosRef.current.y);
      if (dist > 0.2) {
        rafRef.current = window.requestAnimationFrame(animateLoop);
      } else {
        ringPosRef.current.x = tx;
        ringPosRef.current.y = ty;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        }
        rafRef.current = null;
      }
    };

    const scheduleLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(animateLoop);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const firstShow = !visibleRef.current;
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;

      // Instant 0ms hardware-speed update for the core red dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      if (firstShow) {
        ringPosRef.current.x = e.clientX;
        ringPosRef.current.y = e.clientY;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        }
        visibleRef.current = true;
        setVisible(true);
      }
      scheduleLoop();

      // Only query closest() when crossing into a new DOM element
      if (e.target !== lastTargetRef.current) {
        lastTargetRef.current = e.target;
        const target = e.target as HTMLElement | null;
        const interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
        setIsInteractive((prev) => (prev === interactive ? prev : interactive));
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      setIsPressed(true);
      const id = ++burstIdRef.current;
      const sparkCount = 6;
      const sparks: Spark[] = Array.from({ length: sparkCount }).map((_, idx) => {
        const angle = (Math.PI * 2 * idx) / sparkCount + (Math.random() - 0.5) * 0.35;
        const dist = 24 + Math.random() * 14;
        return {
          dx: Math.round(Math.cos(angle) * dist),
          dy: Math.round(Math.sin(angle) * dist),
        };
      });

      setBursts((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY, sparks }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 720);
    };

    const handlePointerUp = () => {
      setIsPressed(false);
    };

    const handlePointerLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setIsPressed(false);
    };

    const handlePointerEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);
    document.documentElement.addEventListener('mouseenter', handlePointerEnter);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      document.documentElement.removeEventListener('mouseenter', handlePointerEnter);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringClass = isInteractive ? 'cursor-vibrate-ring-fast' : 'cursor-vibrate-ring';

  return (
    <div
      aria-hidden="true"
      style={{ contain: 'layout style' }}
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Tactile Click Shockwaves + Bright Red Micro-Sparks */}
      {bursts.map((burst) => (
        <div key={burst.id}>
          <span
            style={{ left: burst.x, top: burst.y, borderColor: RED_CORE }}
            className="cursor-click-burst fixed h-6 w-6 rounded-full border-2"
          />
          <span
            style={{ left: burst.x, top: burst.y, borderColor: RED_BRIGHT }}
            className="cursor-click-burst-outer fixed h-6 w-6 rounded-full border"
          />
          {burst.sparks.map((spark, i) => (
            <span
              key={i}
              style={
                {
                  left: burst.x,
                  top: burst.y,
                  backgroundColor: i % 2 === 0 ? RED_CORE : RED_BRIGHT,
                  boxShadow: `0 0 8px ${RED_CORE}`,
                  '--spark-x': `${spark.dx}px`,
                  '--spark-y': `${spark.dy}px`,
                } as CSSProperties
              }
              className="cursor-spark-dot fixed h-1.5 w-1.5 rounded-full"
            />
          ))}
        </div>
      ))}

      {/* Elastic Trailing Hover Round + Vibrating Sonar Waves */}
      <div
        ref={ringRef}
        style={{
          transform: 'translate3d(-120px, -120px, 0)',
          opacity: visible ? 1 : 0,
        }}
        className="fixed left-0 top-0 transition-opacity duration-150 will-change-transform"
      >
        {/* Sonar Wave 1 */}
        <span
          style={{ borderColor: RED_CORE }}
          className={`${ringClass} absolute left-0 top-0 rounded-full border ${
            isInteractive ? 'h-10 w-10 border-[1.75px]' : 'h-6 w-6'
          }`}
        />

        {/* Sonar Wave 2 (staggered with negative delay so it is always centered & active) */}
        <span
          style={{
            borderColor: RED_BRIGHT,
            animationDelay: isInteractive ? '-0.28s' : '-0.5s',
          }}
          className={`${ringClass} absolute left-0 top-0 rounded-full border ${
            isInteractive ? 'h-10 w-10 border-[1.5px]' : 'h-6 w-6'
          }`}
        />

        {/* Sonar Wave 3 (staggered with negative delay so it is always centered & active) */}
        <span
          style={{
            borderColor: 'rgba(255, 30, 66, 0.72)',
            animationDelay: isInteractive ? '-0.56s' : '-1s',
          }}
          className={`${ringClass} absolute left-0 top-0 rounded-full border ${
            isInteractive ? 'h-10 w-10' : 'h-6 w-6'
          }`}
        />

        {/* Spinning Dashed Focus Reticle (activates on hover over interactive elements) */}
        <span
          style={{
            borderColor: isPressed ? RED_BRIGHT : RED_CORE,
            opacity: isInteractive ? 0.95 : 0,
            transform: `translate(-50%, -50%) scale(${isPressed ? 0.78 : isInteractive ? 1 : 0.6})`,
          }}
          className={`${
            isInteractive ? 'cursor-reticle-spin' : ''
          } absolute left-0 top-0 h-12 w-12 rounded-full border-2 border-dashed transition-[opacity,border-color] duration-150`}
        />

        {/* Main Tactile Hover Round Halo */}
        <span
          style={{
            borderColor: isPressed ? '#ff6b81' : RED_CORE,
            backgroundColor: isPressed
              ? 'rgba(255, 30, 66, 0.28)'
              : isInteractive
                ? 'rgba(255, 30, 66, 0.14)'
                : 'rgba(255, 30, 66, 0.08)',
            boxShadow: isPressed
              ? '0 0 22px rgba(255, 30, 66, 0.75), inset 0 0 12px rgba(255, 77, 109, 0.45)'
              : isInteractive
                ? '0 0 18px rgba(255, 30, 66, 0.55)'
                : '0 0 10px rgba(255, 30, 66, 0.3)',
            transform: `translate(-50%, -50%) scale(${isPressed ? 0.74 : 1})`,
          }}
          className={`absolute left-0 top-0 rounded-full border transition-all duration-150 ease-out ${
            isInteractive ? 'h-10 w-10 border-[2px]' : 'h-6 w-6 border-[1.5px]'
          }`}
        />
      </div>

      {/* Instant Pinpoint Bright Red Vibrating Core Dot */}
      <div
        ref={dotRef}
        style={{
          transform: 'translate3d(-120px, -120px, 0)',
          opacity: visible ? 1 : 0,
        }}
        className="fixed left-0 top-0 transition-opacity duration-150 will-change-transform"
      >
        <span
          style={{
            backgroundColor: isPressed ? '#ffffff' : RED_CORE,
            boxShadow: isPressed
              ? `0 0 16px #ff1e42, 0 0 6px #ffffff`
              : `0 0 14px ${RED_CORE}, 0 0 5px ${RED_BRIGHT}`,
          }}
          className={`cursor-core-jitter absolute left-0 top-0 rounded-full transition-[width,height,background-color] duration-100 ${
            isPressed ? 'h-2 w-2' : isInteractive ? 'h-3 w-3' : 'h-2.5 w-2.5'
          }`}
        />
      </div>
    </div>
  );
}
