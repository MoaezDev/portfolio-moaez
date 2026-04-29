import { motion } from 'framer-motion';
import { fadeUp } from '@styles/animations';

interface SkillBadgeProps {
  label: string;
}

const SkillBadge = ({ label }: SkillBadgeProps) => (
  <motion.span
    variants={fadeUp}
    whileHover={{ y: -2, scale: 1.04 }}
    transition={{ duration: 0.2 }}
    className="inline-flex select-none items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm font-medium text-night-100 backdrop-blur transition-colors hover:border-brand-400/40 hover:bg-brand-500/10 hover:text-white"
  >
    <span className="h-1.5 w-1.5 rounded-full bg-brand-400 shadow-glow-brand" />
    {label}
  </motion.span>
);

export default SkillBadge;
