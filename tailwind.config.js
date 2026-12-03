/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        border: 'var(--border)',
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        primary: 'var(--primary)',
        ring: 'var(--ring)',
        spa: {
          50: '#fbf9f6',
          100: '#f6f1eb',
          200: '#ece2d6',
          300: '#decbb9',
          400: '#cbaf97',
          500: '#b89478',
          600: '#a37e63',
          700: '#85644e',
          800: '#6d5242',
          900: '#584337',
        },
        sage: {
          50: '#f4f7f4',
          100: '#e5ece5',
          200: '#ccdacc',
          300: '#a6c0a6',
          400: '#7fa27f',
          500: '#618561',
          600: '#4c6a4c',
          700: '#3d543d',
          800: '#334433',
          900: '#2b382b',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif', 'Georgia'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
