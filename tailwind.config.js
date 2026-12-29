/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#FFFFFF',
          soft: '#F5F5F5',
          card: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#050505',
          soft: '#2A2D33',
          mute: '#6B7280',
          line: '#E5E7EB',
        },
        graphite: {
          DEFAULT: '#3A3F47',
          dark: '#1F2329',
        },
        accent: {
          DEFAULT: '#00AE42',
          soft: '#4FD17F',
          // Texto e ícone pequeno sobre fundo claro (AA no branco).
          dark: '#007A2F',
        },
        brand: {
          DEFAULT: '#050505',
          light: '#F5F5F5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(5,5,5,0.04), 0 8px 24px rgba(5,5,5,0.06)',
        soft: '0 1px 2px rgba(5,5,5,0.04), 0 4px 14px rgba(5,5,5,0.05)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      backgroundImage: {
        'grid-soft': 'linear-gradient(to right, rgba(5,5,5,.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(5,5,5,.04) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
