import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-brand-100 bg-brand-50 text-brand-700',
        secondary: 'border-line bg-bg-soft text-ink-700',
        destructive: 'border-error bg-bg text-error',
        outline: 'border-line bg-transparent text-ink-700',
        lavender: 'border-brand-100 bg-brand-50 text-brand-700',
        royal: 'border-brand-100 bg-brand-50 text-brand-700',
        neutral: 'border-line bg-bg-soft text-ink-700',
        dot: 'border-line bg-bg-soft pl-2.5 text-ink-700',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {variant === 'dot' && (
        <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
      )}
      {children}
    </div>
  );
}

export { Badge, badgeVariants };
