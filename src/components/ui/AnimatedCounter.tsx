import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface AnimatedCounterProps {
  /** Final value to count up to. Pass a number; non-numeric chars in suffix preserve formatting. */
  value: number;
  /** Suffix appended after the number (e.g. "+", "K", "%", "/4.0"). */
  suffix?: string;
  /** Decimals to display (default infers from value). */
  decimals?: number;
  duration?: number;
}

const AnimatedCounter = ({ value, suffix = '', decimals, duration = 1.4 }: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [hasStarted, setHasStarted] = useState(false);

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    duration: duration * 1000,
    bounce: 0,
  });
  const display = useTransform(spring, (v) => {
    const d = decimals ?? (Number.isInteger(value) ? 0 : 2);
    return v.toFixed(d);
  });

  useEffect(() => {
    if (inView && !hasStarted) {
      motionValue.set(value);
      setHasStarted(true);
    }
  }, [inView, hasStarted, motionValue, value]);

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <motion.span>{display}</motion.span>
      {suffix ? <span>{suffix}</span> : null}
    </span>
  );
};

export default AnimatedCounter;
