import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { useMagnetic } from '@hooks/useMagnetic';
import { easeOut } from '@styles/animations';

const FloatingCTA = () => {
  const [visible, setVisible] = useState(false);
  const { handleAnchorClick } = useSmoothScroll();
  const { ref, x, y } = useMagnetic<HTMLAnchorElement>({ strength: 0.3, range: 120 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3, ease: easeOut }}
          className="fixed bottom-6 right-6 z-40"
        >
          <motion.a
            ref={ref}
            href="#contact"
            onClick={handleAnchorClick}
            style={{ x, y }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group relative inline-flex items-center gap-2 rounded-full border border-brand-400/40 bg-gradient-to-br from-indigo-500 via-brand-600 to-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-glow-brand"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 animate-pulse-glow rounded-full bg-gradient-aurora opacity-50 blur-md"
            />
            <FiSend className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:translate-x-0.5" />
            <span>Hire me</span>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingCTA;
