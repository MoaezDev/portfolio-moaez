import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL } from '@constants/personal';
import { easeOut } from '@styles/animations';

interface WelcomeSplashProps {
  /** Total visible duration in ms before the splash starts fading out. */
  duration?: number;
  /** If true, only shows once per browser session (key in sessionStorage). */
  oncePerSession?: boolean;
  /** Called after the exit animation completes. */
  onComplete?: () => void;
}

const STORAGE_KEY = 'portfolio:welcome-shown';

const WelcomeSplash = ({
  duration = 2400,
  oncePerSession = true,
  onComplete,
}: WelcomeSplashProps) => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (!oncePerSession) return true;
    if (typeof window === 'undefined') return true;
    return window.sessionStorage.getItem(STORAGE_KEY) !== '1';
  });

  useEffect(() => {
    if (!visible) return undefined;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => setVisible(false), duration);
    return () => {
      window.clearTimeout(timer);
    };
  }, [visible, duration]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
    }
  }, [visible]);

  const handleExit = () => {
    document.body.style.overflow = '';
    if (oncePerSession && typeof window !== 'undefined') {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    }
    onComplete?.();
  };

  const greetings = ['Hello', 'سلام', 'Welcome'];

  return (
    <AnimatePresence onExitComplete={handleExit}>
      {visible && (
        <motion.div
          key="welcome"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="fixed inset-0 z-[100] grid place-items-center bg-night-950"
        >
          {/* Animated gradient mesh behind the logo */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.4, opacity: 0.7 }}
              transition={{ duration: 2.4, ease: easeOut }}
              className="absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-mesh blur-3xl"
            />
          </div>

          {/* Pulsing orbital rings */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, opacity: 0.6 }}
                animate={{ scale: 3, opacity: 0 }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: i * 0.7,
                  ease: easeOut,
                }}
                className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-400/40"
              />
            ))}
          </div>

          {/* Logo + name */}
          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.2 }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 rounded-3xl bg-gradient-aurora opacity-70 blur-md"
              />
              <div className="relative grid h-24 w-24 place-items-center rounded-3xl bg-night-900 shadow-glow-brand">
                <span className="font-display text-4xl font-bold gradient-text gradient-text-animated">
                  {PERSONAL.initials}
                </span>
              </div>
            </motion.div>

            {/* Cycling greetings */}
            <div className="relative h-9 overflow-hidden">
              <AnimatePresence mode="wait">
                {greetings.map((g, idx) => (
                  <CycleWord
                    key={g}
                    word={g}
                    index={idx}
                    total={greetings.length}
                    cycleDelay={0.7}
                  />
                ))}
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeOut, delay: 0.6 }}
              className="text-center text-sm font-medium text-night-300"
            >
              I&apos;m{' '}
              <span className="font-semibold text-white">{PERSONAL.shortName}</span>
              {' · '}
              {PERSONAL.role}
            </motion.p>

            {/* Loading bar */}
            <div className="relative h-[3px] w-48 overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: duration / 1000, ease: easeOut }}
                className="h-full w-full origin-left rounded-full bg-gradient-brand"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const CycleWord = ({
  word,
  index,
  total,
  cycleDelay,
}: {
  word: string;
  index: number;
  total: number;
  cycleDelay: number;
}) => (
  <motion.span
    initial={{ y: 30, opacity: 0 }}
    animate={{
      y: [30, 0, 0, -30],
      opacity: [0, 1, 1, 0],
    }}
    transition={{
      duration: cycleDelay * total,
      times: [0, 0.15, 0.85, 1],
      delay: index * cycleDelay,
      ease: easeOut,
    }}
    className="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-white"
  >
    {word}
  </motion.span>
);

export default WelcomeSplash;
