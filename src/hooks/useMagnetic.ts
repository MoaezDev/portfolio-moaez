import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

interface UseMagneticOptions {
  /** Pull strength — fraction of the offset to apply (0 disables). */
  strength?: number;
  /** Distance from the element where the magnetic effect activates. */
  range?: number;
}

/**
 * Returns a ref + motion-value pair you spread onto a motion element so it
 * gently follows the cursor when the cursor is near. Disabled on touch.
 */
export const useMagnetic = <T extends HTMLElement>({
  strength = 0.35,
  range = 110,
}: UseMagneticOptions = {}) => {
  const ref = useRef<T>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof window !== 'undefined') {
      const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
      if (!mq.matches) return undefined;
    }

    const onMove = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const distance = Math.hypot(dx, dy);

      if (distance < range) {
        x.set(dx * strength);
        y.set(dy * strength);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    const onLeave = () => {
      x.set(0);
      y.set(0);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [strength, range, x, y]);

  return { ref, x: springX, y: springY };
};
