import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import { motion } from 'framer-motion';
import { SOCIALS } from '@constants/personal';
import { cn } from '@utils/cn';

interface SocialLinksProps {
  className?: string;
  size?: 'sm' | 'md';
}

interface SocialItem {
  href: string;
  label: string;
  Icon: IconType;
  external?: boolean;
}

const ITEMS: SocialItem[] = [
  { href: SOCIALS.github, label: 'GitHub', Icon: FiGithub, external: true },
  { href: SOCIALS.linkedin, label: 'LinkedIn', Icon: FiLinkedin, external: true },
  { href: SOCIALS.email, label: 'Email', Icon: FiMail },
  { href: SOCIALS.phone, label: 'Phone', Icon: FiPhone },
];

const SocialLinks = ({ className, size = 'md' }: SocialLinksProps) => {
  const dim = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';
  const icon = size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]';

  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {ITEMS.map(({ href, label, Icon, external }) => (
        <li key={label}>
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            href={href}
            aria-label={label}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className={cn(
              dim,
              'inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-night-100 shadow-soft backdrop-blur-md transition-colors hover:border-brand-400/40 hover:bg-brand-500/15 hover:text-white',
            )}
          >
            <Icon className={icon} />
          </motion.a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
