import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  showArrow?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}

/* Magnetic hover: the button gently follows the pointer (desktop only). */
const canMagnetize = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const magneticMove = (e: React.MouseEvent<HTMLElement>) => {
  if (!canMagnetize()) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
  const y = (e.clientY - (rect.top + rect.height / 2)) * 0.3;
  el.style.transform = `translate(${x}px, ${y}px)`;
};

const magneticLeave = (e: React.MouseEvent<HTMLElement>) => {
  e.currentTarget.style.transform = '';
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  className,
  showArrow = false,
  disabled = false,
  ariaLabel,
}) => {
  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 rounded-full font-display font-medium tracking-tight transition-[transform,background-color,border-color,box-shadow,color] duration-300 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary:
      'bg-[#8A4EF7] text-white hover:bg-[#7A3FE8] shadow-[0_0_24px_rgba(155,92,255,0.28)] hover:shadow-[0_0_38px_rgba(155,92,255,0.5)]',
    secondary:
      'bg-[#FF7043] text-[#090909] hover:bg-[#FF8560] shadow-[0_0_24px_rgba(255,112,67,0.25)]',
    outline:
      'border border-theme-strong text-theme-primary bg-transparent hover:bg-theme-elevated hover:border-[#9B5CFF]',
    ghost: 'text-theme-primary hover:text-accent-purple bg-transparent px-0',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs uppercase tracking-wider',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const classes = cn(
    baseStyles,
    variants[variant],
    variant !== 'ghost' ? sizes[size] : 'py-2 text-sm',
    className
  );

  const magnetic =
    variant === 'ghost' ? {} : { onMouseMove: magneticMove, onMouseLeave: magneticLeave };

  const innerContent = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} data-cursor="hover" {...magnetic}>
        {innerContent}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
        data-cursor="hover"
        {...magnetic}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      data-cursor="hover"
      {...magnetic}
    >
      {innerContent}
    </button>
  );
};
