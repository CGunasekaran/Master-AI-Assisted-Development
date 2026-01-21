import { FC, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
}

export const Card: FC<CardProps> = ({ children, className, title, description }) => {
  return (
    <div
      className={cn(
        'bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm',
        className
      )}
    >
      {title && (
        <div className="mb-4">
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          {description && <p className="mt-1 text-muted-foreground">{description}</p>}
        </div>
      )}
      {children}
    </div>
  );
};
