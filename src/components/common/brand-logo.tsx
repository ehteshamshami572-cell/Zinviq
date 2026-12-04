import React from 'react';

interface BrandLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  symbolOnly?: boolean;
}

export function BrandLogo({
  className = '',
  variant = 'light',
  symbolOnly = false,
}: BrandLogoProps) {
  const textColor = variant === 'dark' ? 'text-on-dark-heading' : 'text-ink-900';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 shrink-0"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#4F46E5" />
        <path
          d="M11 12h18L11 28h18"
          stroke="#FFFFFF"
          strokeWidth={3.5}
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
      </svg>

      {!symbolOnly && (
        <span className={`font-heading text-xl font-bold tracking-[-0.02em] ${textColor}`}>
          Zinviq
        </span>
      )}
    </span>
  );
}
