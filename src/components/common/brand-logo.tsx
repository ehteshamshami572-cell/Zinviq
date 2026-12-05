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
  const isDark = variant === 'dark';
  const textColor = isDark ? 'text-on-dark-heading' : 'text-ink-900';
  const tileFill = isDark ? '#F7F6F2' : '#101C2C';
  const stroke = isDark ? '#101C2C' : '#17A995';
  const dot = isDark ? '#17A995' : '#F7F6F2';

  return (
    <span className={`inline-flex select-none items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 shrink-0"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="11" fill={tileFill} />
        <path
          d="M11.5 12.5h17L12.5 27.5h16"
          stroke={stroke}
          strokeWidth={3.2}
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="28.5" cy="12.5" r="2.2" fill={dot} />
      </svg>

      {!symbolOnly && (
        <span
          className={`font-heading text-[1.35rem] font-extrabold leading-none tracking-[-0.045em] ${textColor}`}
        >
          Zinviq
        </span>
      )}
    </span>
  );
}
