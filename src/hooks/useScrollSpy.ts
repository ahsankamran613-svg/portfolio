import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds: string[], rootMargin = '-25% 0px -50% 0px') {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const intersecting = new Set<string>();
    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      const scrollY = window.scrollY;

      if (scrollY < 160) {
        const firstTop = elements[0].getBoundingClientRect().top;
        if (firstTop > window.innerHeight * 0.45) {
          setActiveId((prev) => (prev === '' ? prev : ''));
          return;
        }
      }

      // Highlight the last section (Contact) when scrolled to the bottom
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + scrollY >= docHeight - 40) {
        const lastId = elements[elements.length - 1].id;
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const visibleOrdered = elements.filter((el) => intersecting.has(el.id));
      if (visibleOrdered.length > 0) {
        const nextId = visibleOrdered[0].id;
        setActiveId((prev) => (prev === nextId ? prev : nextId));
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id);
          } else {
            intersecting.delete(entry.target.id);
          }
        });
        scheduleUpdate();
      },
      { rootMargin, threshold: [0, 0.15, 0.4] },
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [sectionIds, rootMargin]);

  return activeId;
}
