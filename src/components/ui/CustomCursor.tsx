import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const HOVER_SELECTOR = 'a, button, [role="button"], [data-cursor="hover"]';
const TEXT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

/**
 * Dual-element custom cursor.
 *  - A small dot that follows the mouse instantly (mix-blend-difference for legibility)
 *  - A larger ring that lags with a spring; expands and glows on hoverable targets
 *
 * Disabled automatically on touch devices (no hover capability).
 */
const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [text, setText] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hidden, setHidden] = useState(true);

  // Raw mouse position
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Springy follower — ring lags slightly behind the dot
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setEnabled(mq.matches);

    const handleMqChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    mq.addEventListener('change', handleMqChange);

    return () => mq.removeEventListener('change', handleMqChange);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const root = document.documentElement;
    root.classList.add('cursor-none-root');

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (hidden) setHidden(false);

      const target = e.target as HTMLElement | null;
      setHovering(!!target?.closest?.(HOVER_SELECTOR));
      setText(!!target?.closest?.(TEXT_SELECTOR));
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      root.classList.remove('cursor-none-root');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, hidden, x, y]);

  if (!enabled) return null;

  // Scale logic: text fields shrink to 0.5 so the caret stays clean,
  // hover targets bump to 1.4, clicks pulse to 0.75.
  const computeScale = () => {
    if (text) return 0.5;
    if (clicking) return 0.75;
    if (hovering) return 1.4;
    return 1;
  };

  return (
    <>
      {/* Inner dot — instant follow, mix-blend-difference for contrast on any bg */}
      <motion.div
        aria-hidden
        style={{ x, y, opacity: hidden ? 0 : 1 }}
        className="pointer-events-none fixed left-0 top-0 z-[200] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
      />

      {/* Outer ring — spring-follow, expands on hover, contracts on click/text */}
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY, scale: computeScale(), opacity: hidden ? 0 : 1 }}
        transition={{ scale: { type: 'spring', stiffness: 320, damping: 26 } }}
        className={
          'pointer-events-none fixed left-0 top-0 z-[200] -ml-4 -mt-4 h-8 w-8 rounded-full border border-brand-400/80 ' +
          'bg-brand-500/10 backdrop-blur-[2px] shadow-glow-brand transition-colors duration-200'
        }
      />
    </>
  );
};

export default CustomCursor;
