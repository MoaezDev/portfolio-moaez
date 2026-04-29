/**
 * Smoothly scrolls to a DOM element by id, accounting for sticky-header offset.
 */
export const scrollToElement = (id: string, offset = 80): void => {
  const target = document.getElementById(id);
  if (!target) return;
  const rect = target.getBoundingClientRect();
  const top = rect.top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
};
