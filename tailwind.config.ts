import type { Config } from 'tailwindcss';

/**
 * Zinviq design system
 * Deep navy (#101C2C), warm ivory (#F7F6F2), teal (#17A995), white and slate.
 * Display type: Manrope. Body type: Inter.
 */
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '24px',
        md: '32px',
        lg: '40px',
      },
      screens: {
        '2xl': '1200px',
      },
    },
    extend: {
      colors: {
        brand: {
          50: 'var(--brand-50)',
          100: 'var(--brand-100)',
          200: 'var(--brand-200)',
          300: 'var(--brand-300)',
          400: 'var(--brand-400)',
          500: 'var(--brand-500)',
          600: 'var(--brand-600)',
          700: 'var(--brand-700)',
          800: 'var(--brand-800)',
        },
        ink: {
          950: 'var(--ink-950)',
          900: 'var(--ink-900)',
          800: 'var(--ink-800)',
          700: 'var(--ink-700)',
          600: 'var(--ink-600)',
          500: 'var(--ink-500)',
          400: 'var(--ink-400)',
        },
        line: 'var(--line)',
        bg: {
          DEFAULT: 'var(--bg)',
          soft: 'var(--bg-soft)',
          deep: 'var(--bg-deep)',
        },
        'on-dark': {
          heading: 'var(--on-dark-heading)',
          body: 'var(--on-dark-body)',
        },
        success: 'var(--success)',
        error: 'var(--error)',
        border: 'var(--line)',
        input: 'var(--line)',
        ring: 'var(--brand-500)',
        background: 'var(--bg)',
        foreground: 'var(--ink-900)',
        primary: {
          DEFAULT: 'var(--brand-500)',
          foreground: 'var(--ink-900)',
        },
        secondary: {
          DEFAULT: 'var(--ink-900)',
          foreground: 'var(--bg)',
        },
        destructive: {
          DEFAULT: 'var(--error)',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: 'var(--bg-deep)',
          foreground: 'var(--ink-600)',
        },
        card: {
          DEFAULT: 'var(--bg-soft)',
          foreground: 'var(--ink-900)',
        },
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
        '20': '80px',
        '24': '96px',
        '32': '128px',
        'section-sm': '64px',
        'section-md': '96px',
        'section-lg': '128px',
      },
      borderRadius: {
        control: '10px',
        card: '20px',
        panel: '28px',
        lg: '20px',
        md: '12px',
        sm: '8px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 28, 44, 0.04), 0 18px 40px -30px rgba(16, 28, 44, 0.35)',
        'card-hover': '0 2px 4px rgba(16, 28, 44, 0.05), 0 28px 60px -32px rgba(16, 28, 44, 0.45)',
        lift: '0 2px 4px rgba(16, 28, 44, 0.05), 0 28px 60px -32px rgba(16, 28, 44, 0.45)',
        panel: '0 40px 100px -45px rgba(16, 28, 44, 0.6)',
        inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        heading: ['var(--font-manrope)', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        display: [
          'clamp(2.85rem, 6.2vw, 5.25rem)',
          { lineHeight: '0.98', letterSpacing: '-0.045em', fontWeight: '700' },
        ],
        'display-sm': [
          'clamp(2.35rem, 4.6vw, 3.75rem)',
          { lineHeight: '1.02', letterSpacing: '-0.038em', fontWeight: '700' },
        ],
        section: [
          'clamp(2rem, 3.6vw, 3.25rem)',
          { lineHeight: '1.05', letterSpacing: '-0.032em', fontWeight: '700' },
        ],
        lead: [
          'clamp(1.125rem, 1.5vw, 1.3rem)',
          { lineHeight: '1.6', letterSpacing: '-0.01em' },
        ],
      },
      maxWidth: {
        container: '1200px',
        prose: '68ch',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fade: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'draw-line': {
          from: { transform: 'scaleY(0)' },
          to: { transform: 'scaleY(1)' },
        },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        fade: 'fade 0.6s ease-out both',
        'draw-line': 'draw-line 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};

export default config;
