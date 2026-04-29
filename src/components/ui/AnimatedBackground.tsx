import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Full-page animated background.
 * - Aurora behind everything (slow conic rotation)
 * - Three floating gradient blobs with mix-blend-screen
 * - Each blob has its own scroll-linked parallax for depth
 * - Dotted grid + edge vignettes
 */
const AnimatedBackground = () => {
  const { scrollYProgress } = useScroll();
  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const blob3Y = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const meshOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 0.5, 0.35]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ opacity: meshOpacity }}
        className="absolute inset-0 bg-gradient-mesh"
      />

      <div className="absolute -top-1/3 left-1/2 h-[120vh] w-[120vh] -translate-x-1/2 animate-aurora-spin opacity-30 blur-3xl">
        <div className="h-full w-full rounded-full bg-gradient-aurora" />
      </div>

      <motion.div
        style={{ y: blob1Y }}
        className="absolute -left-32 top-20 h-96 w-96 animate-blob-1 rounded-full bg-brand-500/40 mix-blend-screen blur-3xl"
      />
      <motion.div
        style={{ y: blob2Y }}
        className="absolute right-[-8rem] top-40 h-[28rem] w-[28rem] animate-blob-2 rounded-full bg-indigo-500/35 mix-blend-screen blur-3xl"
      />
      <motion.div
        style={{ y: blob3Y }}
        className="absolute bottom-0 left-1/3 h-[32rem] w-[32rem] animate-blob-3 rounded-full bg-ice-500/30 mix-blend-screen blur-3xl"
      />

      <div className="absolute inset-0 grid-bg opacity-[0.35]" />

      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night-950 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night-950 to-transparent" />
    </div>
  );
};

export default AnimatedBackground;
