import { useEffect, useState } from 'react';

interface UseScrollSpyOptions {
  rootMargin?: string;
  threshold?: number | number[];
}

/**
 * Tracks which section is currently in view based on the IntersectionObserver API.
 * Returns the id of the section closest to the viewport top.
 */
export const useScrollSpy = (
  sectionIds: readonly string[],
  { rootMargin = '-40% 0px -55% 0px', threshold = 0 }: UseScrollSpyOptions = {},
): string => {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin, threshold },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds, rootMargin, threshold]);

  return activeId;
};
