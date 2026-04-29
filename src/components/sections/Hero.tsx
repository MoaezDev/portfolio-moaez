import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowDown, FiDownload, FiMapPin } from 'react-icons/fi';
import Button from '@components/ui/Button';
import AnimatedText from '@components/ui/AnimatedText';
import RotatingText from '@components/ui/RotatingText';
import SocialLinks from '@components/ui/SocialLinks';
import { PERSONAL } from '@constants/personal';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { easeOut, fadeUp, stagger } from '@styles/animations';
import profileImg from '@assets/profile';

const Hero = () => {
  const { handleAnchorClick } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="section relative flex min-h-[calc(100vh-5rem)] items-center pt-12"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          animate="visible"
          style={{ y: textY, opacity: textOpacity }}
          className="flex flex-col gap-6 lg:col-span-7"
        >
          <motion.span variants={fadeUp} className="eyebrow w-fit">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Associate SWE roles
          </motion.span>

          <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <AnimatedText text="Hi, I'm" />
            <br />
            <span className="gradient-text gradient-text-animated">
              <AnimatedText text={PERSONAL.shortName} delay={0.2} />
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-pretty text-lg leading-relaxed text-night-200 sm:text-xl"
          >
            I build{' '}
            <RotatingText
              words={[
                'Flutter apps.',
                'ML-powered UIs.',
                'cross-platform mobile.',
                'clean, shipped code.',
              ]}
            />
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex items-center gap-2 text-sm text-night-300"
          >
            <FiMapPin className="h-4 w-4" />
            <span>{PERSONAL.location}</span>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              as="a"
              href="#projects"
              size="lg"
              magnetic
              onClick={handleAnchorClick}
              rightIcon={<FiArrowDown className="h-4 w-4" />}
            >
              See my work
            </Button>
            <Button
              as="a"
              href={PERSONAL.resumeUrl}
              variant="secondary"
              size="lg"
              download
              leftIcon={<FiDownload className="h-4 w-4" />}
            >
              Download CV
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="pt-4">
            <SocialLinks size="md" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: easeOut, delay: 0.2 }}
          style={{ y: photoY, scale: photoScale }}
          className="relative mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:col-span-5"
        >
          <div className="relative aspect-square">
            {/* Rotating gradient halo */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              aria-hidden
              className="absolute -inset-4 -z-10 rounded-full bg-gradient-aurora opacity-60 blur-2xl"
            />

            {/* Static gradient ring around avatar */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-indigo-400/70 via-brand-500/60 to-ice-400/50 blur-[2px]" />

            {/* Circular avatar */}
            <div className="relative h-full w-full overflow-hidden rounded-full border border-white/15 bg-night-900 shadow-ring">
              <motion.img
                src={profileImg}
                alt={PERSONAL.name}
                className="h-full w-full object-cover object-center"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: easeOut }}
                loading="eager"
              />
            </div>

            {/* "Currently" floating chip */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-3 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-night-900/90 px-4 py-2 shadow-glow-brand backdrop-blur-md sm:flex sm:items-center sm:gap-2.5"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-brand text-white shadow-glow-brand">
                <span className="font-display text-xs font-bold">F</span>
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-[10px] font-medium uppercase tracking-wider text-night-300">
                  Currently
                </span>
                <span className="text-xs font-semibold text-white">
                  Building Flutter apps
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
