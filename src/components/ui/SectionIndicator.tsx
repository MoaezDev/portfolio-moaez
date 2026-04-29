import { motion } from 'framer-motion';
import { NAV_LINKS, SECTION_IDS } from '@constants/navigation';
import { useScrollSpy } from '@hooks/useScrollSpy';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { cn } from '@utils/cn';

/**
 * Fixed vertical "page rail" on the right edge that mirrors the scroll progress.
 * - One dot per section, active dot grows and glows
 * - Hovering reveals the section label
 * - Click any dot to smooth-scroll there
 * - Hidden on mobile (header nav handles it there)
 */
const SectionIndicator = () => {
  const activeId = useScrollSpy(SECTION_IDS);
  const { scrollTo } = useSmoothScroll();

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      <ul className="flex flex-col items-end gap-4">
        {NAV_LINKS.map(({ id, label, href }) => {
          const active = activeId === id;
          return (
            <li key={id} className="group relative flex items-center justify-end">
              {/* Floating label (appears on hover or when active) */}
              <span
                className={cn(
                  'pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-white/10 bg-night-900/85 px-3 py-1 text-xs font-medium text-night-100 shadow-soft backdrop-blur-md transition-all duration-200',
                  active
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
                )}
              >
                {label}
              </span>

              <button
                type="button"
                onClick={() => scrollTo(href)}
                aria-label={`Scroll to ${label}`}
                aria-current={active ? 'true' : undefined}
                className="grid h-6 w-6 place-items-center rounded-full"
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  className={cn(
                    'block rounded-full transition-colors duration-300',
                    active
                      ? 'h-3 w-3 bg-gradient-brand shadow-glow-brand'
                      : 'h-2 w-2 bg-white/25 group-hover:bg-white/60',
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default SectionIndicator;
