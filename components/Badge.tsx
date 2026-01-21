import { FC, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  className?: string;
}

export const Badge: FC<BadgeProps> = ({ children, variant = 'default', className }) => {
  const variants = {
    default: 'bg-muted text-muted-foreground border-border',
    success: 'bg-primary/10 text-primary border-primary/20',
    warning: 'bg-accent/10 text-accent border-accent/20',
    error: 'bg-destructive/10 text-destructive border-destructive/20',
    info: 'bg-primary/10 text-primary border-primary/20',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
