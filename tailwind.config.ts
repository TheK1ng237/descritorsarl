import type { Config } from 'tailwindcss';

/**
 * Couleurs pilotées par variables CSS (cf. globals.css) : les thèmes clair et
 * sombre sont deux compositions distinctes, pas une inversion.
 */
const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0288A2',
          dark: '#026A80',
          light: '#35A9BC',
          soft: '#E5F5F7',
        },
        /* Accent terracotta : contrepoint chaud du turquoise du logo. */
        accent: {
          DEFAULT: '#A85B2A',
          soft: '#F4E6DA',
        },
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        'ink-muted': 'rgb(var(--ink-muted) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-secondary)', 'Georgia', 'serif'],
        sans: ['var(--font-primary)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: [
          'clamp(2.5rem, 6vw, 5rem)',
          { lineHeight: '0.98', letterSpacing: '-0.03em' },
        ],
        h2: [
          'clamp(1.8rem, 3.2vw, 2.9rem)',
          { lineHeight: '1.08', letterSpacing: '-0.02em' },
        ],
        h3: [
          'clamp(1.2rem, 1.7vw, 1.5rem)',
          { lineHeight: '1.22', letterSpacing: '-0.01em' },
        ],
        label: ['0.72rem', { lineHeight: '1', letterSpacing: '0.16em' }],
      },
      maxWidth: {
        shell: '80rem',
        prose: '60ch',
      },
      borderRadius: {
        field: '0.25rem',
        card: '0.5rem',
        panel: '1rem',
      },
      transitionTimingFunction: {
        calm: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
