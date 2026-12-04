import type { Config } from 'tailwindcss';

/**
 * Zinviq Design System
 * Clean enterprise Indigo (#4F46E5) & Slate palette.
 * Spacing scale strictly follows 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.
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
      },
      screens: {
        xl: '1200px',
      },
    },
    extend: {
      colors: {
        brand: {
          50: 'var(--brand-50)',
          100: 'var(--brand-100)',
          500: 'var(--brand-500)',
          600: 'var(--brand-600)',
          700: 'var(--brand-700)',
        },
        ink: {
          950: 'var(--ink-950)',
          900: 'var(--ink-900)',
          700: 'var(--ink-700)',
          600: 'var(--ink-600)',
          500: 'var(--ink-500)',
        },
        line: 'var(--line)',
        bg: {
          DEFAULT: 'var(--bg)',
          soft: 'var(--bg-soft)',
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
          DEFAULT: 'var(--brand-600)',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: 'var(--bg-soft)',
          foreground: 'var(--ink-900)',
        },
        destructive: {
          DEFAULT: 'var(--error)',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: 'var(--bg-soft)',
          foreground: 'var(--ink-600)',
        },
        card: {
          DEFAULT: 'var(--bg)',
          foreground: 'var(--ink-900)',
        },
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
        '32': '128px',
        'section-sm': '56px',
        'section-md': '72px',
        'section-lg': '96px',
      },
      borderRadius: {
        control: '10px',
        card: '16px',
        lg: '16px',
        md: '10px',
        sm: '10px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.06)',
        'card-hover': '0 8px 24px rgba(15, 23, 42, 0.08)',
      },
      fontFamily: {
        heading: ['var(--font-jakarta)', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
