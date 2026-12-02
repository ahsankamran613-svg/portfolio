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

    const updateActive = () => {
      const firstTop = elements[0].getBoundingClientRect().top;
      if (window.scrollY < 160 && firstTop > window.innerHeight * 0.45) {
        setActiveId('');
        return;
      }

      // If near the very bottom of the page, highlight the last section (Contact)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      const visibleOrdered = elements.filter((el) => intersecting.has(el.id));
      if (visibleOrdered.length > 0) {
        setActiveId(visibleOrdered[0].id);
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
        updateActive();
      },
      { rootMargin, threshold: [0, 0.15, 0.4] },
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateActive);
    };
  }, [sectionIds, rootMargin]);

  return activeId;
}
