import { motion } from 'framer-motion';
import { fadeUp, maskReveal, stagger } from '@styles/animations';
import { cn } from '@utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) => (
  <motion.div
    variants={stagger(0.1, 0.05)}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    className={cn(
      'flex flex-col gap-4',
      align === 'center' && 'items-center text-center',
      className,
    )}
  >
    {eyebrow ? (
      <motion.span
        variants={fadeUp}
        whileHover={{ y: -2 }}
        className="eyebrow w-fit"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand-400 shadow-glow-brand" />
        {eyebrow}
      </motion.span>
    ) : null}
    <motion.h2
      variants={maskReveal}
      className="text-balance text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
    >
      {title}
    </motion.h2>
    {description ? (
      <motion.p
        variants={fadeUp}
        className={cn(
          'max-w-2xl text-pretty text-base leading-relaxed text-night-200 sm:text-lg',
          align === 'center' && 'mx-auto',
        )}
      >
        {description}
      </motion.p>
    ) : null}
  </motion.div>
);

export default SectionHeading;
