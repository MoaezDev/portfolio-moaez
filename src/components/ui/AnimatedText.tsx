import { motion } from 'framer-motion';
import { easeOut } from '@styles/animations';
import { cn } from '@utils/cn';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * Word-by-word entrance animation. Useful for hero headlines.
 */
const AnimatedText = ({ text, className, delay = 0 }: AnimatedTextProps) => {
  const words = text.split(' ');

  return (
    <motion.span
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06, delayChildren: delay } },
      }}
      className={cn('inline-flex flex-wrap gap-x-2', className)}
    >
      {words.map((word, i) => (
        <motion.span
          // eslint-disable-next-line react/no-array-index-key
          key={`${word}-${i}`}
          variants={{
            hidden: { opacity: 0, y: '0.6em' },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: easeOut },
            },
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default AnimatedText;
