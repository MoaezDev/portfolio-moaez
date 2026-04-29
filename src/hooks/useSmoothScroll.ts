import { useCallback } from 'react';
import { scrollToElement } from '@utils/scrollTo';

/**
 * Returns a stable handler that smoothly scrolls to the section matching an
 * anchor href (e.g. "#about"). Falls back to default behavior when missing.
 */
export const useSmoothScroll = (offset = 80) => {
  const scrollTo = useCallback(
    (href: string) => {
      if (!href.startsWith('#')) return;
      const id = href.slice(1);
      scrollToElement(id, offset);
    },
    [offset],
  );

  const handleAnchorClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      const href = event.currentTarget.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      event.preventDefault();
      scrollTo(href);
      window.history.replaceState(null, '', href);
    },
    [scrollTo],
  );

  return { scrollTo, handleAnchorClick };
};
