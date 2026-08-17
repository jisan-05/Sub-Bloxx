import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  href,
  variant = 'primary',
  size = 'md',
  children,
  className,
  external,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold tracking-wide transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-neutral-950 disabled:opacity-50 disabled:pointer-events-none rounded-none cursor-pointer';

  const variants = {
    primary: 'bg-[#FCC101] text-neutral-950 hover:bg-[#E5AF01] active:bg-amber-500 shadow-lg shadow-amber-500/10',
    secondary: 'bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-700',
    outline: 'bg-transparent text-[#FCC101] border border-[#FCC101] hover:bg-[#FCC101] hover:text-neutral-950',
    ghost: 'bg-transparent text-neutral-300 hover:text-white hover:bg-neutral-900',
  };

  const sizes = {
    sm: 'text-xs px-4 py-2 uppercase',
    md: 'text-sm px-6 py-3 uppercase tracking-wider',
    lg: 'text-base px-8 py-4 uppercase tracking-wider',
  };

  const combinedClasses = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
