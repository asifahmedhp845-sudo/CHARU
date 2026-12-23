/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // All values live in src/index.css as CSS variables.
      colors: {
        canvas: 'var(--color-background)',
        surface: 'var(--color-surface)',
        mist: 'var(--color-surface-alt)',
        ink: 'var(--color-text)',
        soft: 'var(--color-text-secondary)',
        muted: 'var(--color-text-muted)',
        body: 'var(--color-text-body)',
        accent: {
          DEFAULT: 'var(--color-accent)',
          soft: 'var(--color-accent-soft)',
          ink: 'var(--color-accent-ink)',
        },
        line: {
          DEFAULT: 'var(--color-border)',
          strong: 'var(--color-border-strong)',
          field: 'var(--color-border-field)',
        },
        danger: 'var(--color-danger)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
    },
  },
  plugins: [],
};
