import type { ReactNode, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@utils/cn';
import { useMagnetic } from '@hooks/useMagnetic';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-gradient-to-br from-indigo-500 via-brand-600 to-brand-700 text-white shadow-glow-brand border border-brand-400/30 hover:border-brand-300/50 hover:from-indigo-400 hover:via-brand-500 hover:to-brand-600',
  secondary:
    'bg-white/[0.06] text-white border border-white/15 hover:bg-white/[0.10] hover:border-white/25 backdrop-blur-md',
  ghost: 'bg-transparent text-night-100 hover:text-white hover:bg-white/5 border border-transparent',
};

const SIZES: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  /** When true, button gently follows the cursor on proximity. */
  magnetic?: boolean;
  children: ReactNode;
}

interface ButtonAsButton extends BaseProps {
  as?: 'button';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

interface ButtonAsAnchor extends BaseProps {
  as: 'a';
  href: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const MotionButton = motion.button;
const MotionAnchor = motion.a;

const Button = (props: ButtonProps) => {
  const {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    className,
    magnetic = false,
    children,
  } = props;

  const buttonMag = useMagnetic<HTMLButtonElement>({ strength: magnetic ? 0.25 : 0, range: 100 });
  const anchorMag = useMagnetic<HTMLAnchorElement>({ strength: magnetic ? 0.25 : 0, range: 100 });

  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);
  const inner = (
    <>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </>
  );

  if (props.as === 'a') {
    return (
      <MotionAnchor
        ref={magnetic ? anchorMag.ref : undefined}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        style={magnetic ? { x: anchorMag.x, y: anchorMag.y } : undefined}
        className={classes}
        href={props.href}
        target={props.target}
        rel={props.rel}
        download={props.download}
        onClick={props.onClick}
      >
        {inner}
      </MotionAnchor>
    );
  }

  return (
    <MotionButton
      ref={magnetic ? buttonMag.ref : undefined}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      style={magnetic ? { x: buttonMag.x, y: buttonMag.y } : undefined}
      className={classes}
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {inner}
    </MotionButton>
  );
};

export default Button;
