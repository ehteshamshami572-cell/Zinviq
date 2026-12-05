import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.02em]',
  {
    variants: {
      variant: {
        default: 'border-brand-200 bg-brand-50 text-brand-800',
        teal: 'border-brand-200 bg-brand-50 text-brand-800',
        navy: 'border-ink-900 bg-ink-900 text-bg',
        outline: 'border-line bg-transparent text-ink-600',
        muted: 'border-line bg-bg-deep text-ink-600',
        dark: 'border-white/20 bg-white/5 text-on-dark-heading',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
