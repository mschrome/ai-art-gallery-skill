import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
}

export default function GlassButton({ children, variant = 'primary', className, ...props }: GlassButtonProps) {
  return (
    <button
      className={cn(
        'px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]',
        variant === 'primary' && 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-primary-foreground)] hover:brightness-110 hover:shadow-lg hover:shadow-[var(--color-primary)]/25',
        variant === 'ghost' && 'gallery-glass text-[var(--color-foreground)] hover:bg-white/10',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
