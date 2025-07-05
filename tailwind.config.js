/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'rgb(var(--background-val))',
        foreground: 'rgb(var(--text-primary-val))',
        primary: {
          DEFAULT: 'rgb(var(--primary-val))',
          foreground: 'rgb(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'rgb(var(--secondary-val))',
          foreground: 'rgb(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'rgb(var(--destructive-val))',
          foreground: 'rgb(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'rgb(var(--muted-val))',
          foreground: 'rgb(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent-val))',
          foreground: 'rgb(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'rgb(var(--popover-val))',
          foreground: 'rgb(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'rgb(var(--card-val))',
          foreground: 'rgb(var(--card-foreground))',
        },
        'brand-primary': 'rgb(var(--primary-val))',
        'brand-secondary': 'rgb(var(--secondary-val))',
        'brand-accent': 'rgb(var(--accent-val))',
        'text-primary': 'rgb(var(--text-primary-val))',
        'text-secondary': 'rgb(var(--text-secondary-val))',
        'background-light': 'rgb(var(--background-val))', /* Legacy, map to new */
        'success': 'rgb(var(--success-val))',
        'error': 'rgb(var(--error-val))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'neumorphic-light': '8px 8px 16px #d1d9e6, -8px -8px 16px #ffffff',
        'neumorphic-light-inset': 'inset 4px 4px 8px #d1d9e6, inset -4px -4px 8px #ffffff',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0px' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0px' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'subtle-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(var(--accent-val), 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(var(--accent-val), 0)' },
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
        'subtle-pulse': 'subtle-pulse 2s infinite ease-in-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};