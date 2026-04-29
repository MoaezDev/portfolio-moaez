import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiBookOpen, FiCode, FiStar } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import SectionHeading from '@components/ui/SectionHeading';
import { TIMELINE } from '@constants/timeline';
import type { TimelineEntry } from '@constants/timeline';
import { fadeUp, popIn, slideInLeft, slideInRight, stagger } from '@styles/animations';
import { cn } from '@utils/cn';

const TYPE_META: Record<TimelineEntry['type'], { Icon: IconType; ring: string; label: string }> = {
  education: { Icon: FiBookOpen, ring: 'from-indigo-400 to-brand-500', label: 'Education' },
  project: { Icon: FiCode, ring: 'from-brand-400 to-ice-400', label: 'Project' },
  milestone: { Icon: FiStar, ring: 'from-ice-400 to-indigo-400', label: 'Milestone' },
};

const Experience = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 80%', 'end 40%'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="section">
      <SectionHeading
        eyebrow="Journey"
        title="Education & milestones"
        description="The path from first 'Hello, World' to shipped Flutter apps."
      />

      <motion.ol
        ref={listRef}
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        className="relative mt-12 flex flex-col gap-6"
      >
        {/* Static dimmed line */}
        <span
          aria-hidden
          className="absolute left-[19px] top-2 bottom-2 w-px bg-white/10 sm:left-[23px]"
        />
        {/* Animated gradient line that grows as you scroll */}
        <motion.span
          aria-hidden
          style={{ height: lineHeight }}
          className="absolute left-[19px] top-2 w-px origin-top bg-gradient-to-b from-brand-400 via-ice-400 to-indigo-400 shadow-glow-brand sm:left-[23px]"
        />

        {TIMELINE.map((entry, idx) => {
          const meta = TYPE_META[entry.type];
          const slide = idx % 2 === 0 ? slideInLeft : slideInRight;
          return (
            <motion.li
              key={entry.id}
              variants={fadeUp}
              className="relative pl-12 sm:pl-16"
            >
              <motion.span
                variants={popIn}
                className={cn(
                  'absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full bg-night-900 shadow-soft ring-2 ring-night-950',
                  'before:absolute before:inset-0 before:-z-0 before:rounded-full before:bg-gradient-to-br before:opacity-90',
                  meta.ring,
                )}
              >
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-night-900">
                  <meta.Icon className="h-[18px] w-[18px] text-white" />
                </span>
              </motion.span>

              <motion.article
                variants={slide}
                className="card card-hover gradient-border flex flex-col gap-2 p-5 sm:p-6"
              >
                <header className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-brand-300">
                    {entry.date}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="text-xs font-medium uppercase tracking-wider text-night-300">
                    {meta.label}
                  </span>
                </header>
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  {entry.title}
                </h3>
                <p className="text-sm font-medium text-night-200">{entry.org}</p>
                <p className="text-sm leading-relaxed text-night-300">{entry.description}</p>
              </motion.article>
            </motion.li>
          );
        })}
      </motion.ol>
    </section>
  );
};

export default Experience;
