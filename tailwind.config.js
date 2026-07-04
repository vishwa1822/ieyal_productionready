/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.25rem',
      screens: { lg: '1024px', xl: '1200px', '2xl': '1320px' },
    },
    extend: {
      colors: {
        surface: {
          DEFAULT: '#FCFBF8',
          50: '#F7F5F2',
          100: '#FFFFFF',
          200: '#FFFFFF',
          300: '#E5E7EB',
          400: '#D1D5DB',
        },
        ink: {
          DEFAULT: '#172033',
          secondary: '#596273',
          muted: '#98A2B3',
          faint: '#CBD5E1',
        },
        accent: {
          DEFAULT: '#8C1D40',
          hover: '#6F1732',
          400: '#C48B5A',
          500: '#8C1D40',
          600: '#6F1732',
          secondary: '#7562E0',
          support: '#E7C58A',
          glow: 'rgba(140, 29, 64, 0.03)',
        },
        border: {
          DEFAULT: 'rgba(23, 32, 51, 0.08)',
          strong: 'rgba(23, 32, 51, 0.14)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-lg': ['3.5rem', { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '700' }],
        'display-md': ['2.75rem', { lineHeight: '1.12', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-sm': ['2rem', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '600' }],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        small: '0 4px 16px rgba(23, 32, 51, 0.04)',
        card: '0 10px 30px rgba(23, 32, 51, 0.06)',
        elevated: '0 20px 60px rgba(23, 32, 51, 0.08)',
      },
      backgroundImage: {
        'grid-pattern': 'none',
        'radial-glow': 'none',
        'radial-glow-bottom': 'none',
      },
      backgroundSize: {
        grid: '64px 64px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        shimmer: 'shimmer 2.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
