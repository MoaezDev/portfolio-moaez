import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { NAV_LINKS, SECTION_IDS } from '@constants/navigation';
import { PERSONAL } from '@constants/personal';
import { useScrollSpy } from '@hooks/useScrollSpy';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { cn } from '@utils/cn';
import { easeOut } from '@styles/animations';
import Button from '@components/ui/Button';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS);
  const { handleAnchorClick } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-night-950/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <a
          href="#home"
          onClick={handleAnchorClick}
          className="group inline-flex items-center gap-2.5"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand font-display text-[15px] font-bold text-white shadow-glow-brand transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
            {PERSONAL.initials}
          </span>
          <span className="hidden font-display text-[17px] font-semibold tracking-tight text-white sm:inline">
            {PERSONAL.shortName}
          </span>
        </a>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1.5 shadow-soft backdrop-blur-md">
            {NAV_LINKS.map(({ id, label, href }) => {
              const active = activeId === id;
              return (
                <li key={id}>
                  <a
                    href={href}
                    onClick={handleAnchorClick}
                    className={cn(
                      'relative inline-flex items-center rounded-full px-5 py-2 text-[15px] font-medium tracking-tight transition-colors',
                      active ? 'text-white' : 'text-night-200 hover:text-white',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-0 rounded-full bg-gradient-brand opacity-90 shadow-glow-brand"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button as="a" href="#contact" size="md" onClick={handleAnchorClick}>
            Get in touch
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-night-100 shadow-soft backdrop-blur-md md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: easeOut }}
            className="overflow-hidden border-t border-white/10 bg-night-950/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map(({ id, label, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    onClick={(e) => {
                      handleAnchorClick(e);
                      setOpen(false);
                    }}
                    className={cn(
                      'block rounded-xl px-4 py-3 text-[17px] font-medium tracking-tight transition-colors',
                      activeId === id
                        ? 'bg-gradient-brand text-white shadow-glow-brand'
                        : 'text-night-100 hover:bg-white/5',
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Button
                  as="a"
                  href="#contact"
                  size="md"
                  className="w-full"
                  onClick={(e) => {
                    handleAnchorClick(e);
                    setOpen(false);
                  }}
                >
                  Get in touch
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
