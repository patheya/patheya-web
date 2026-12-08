import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        secondary: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
          950: '#4a044e',
        },
        'conifer': {
          '50': '#f5fbea',
          '100': '#e8f6d1',
          '200': '#d1eda9',
          '300': '#acdd6b',
          '400': '#95cf4c',
          '500': '#76b42e',
          '600': '#5b9020',
          '700': '#466e1d',
          '800': '#3a581c',
          '900': '#324b1c',
          '950': '#18290a',
        },
        // Logo colours (icon-dark.png): green = human wisdom, blue = AI precision.
        // Used by the dark hero sections. TODO: migrate primary/secondary site-wide to these.
        brand: {
          blue: '#0088D1',
          green: '#A5DB74',
          'blue-hi': '#3CBAFF',
          'green-hi': '#C9F59F',
          navy: '#040B1C',
        },
        // Portfolio deck: dark on screen, switched to a light set for the print-friendly PDF.
        // Values live on .deck-wrap in globals.css.
        deck: {
          fg: 'var(--deck-fg)',
          strong: 'var(--deck-strong)',
          soft: 'var(--deck-soft)',
          muted: 'var(--deck-muted)',
          dim: 'var(--deck-dim)',
          green: 'var(--deck-green)',
          blue: 'var(--deck-blue)',
          card: 'var(--deck-card)',
          line: 'var(--deck-line)',
          footer: 'var(--deck-footer)',
        },
        // Per-product theme, set via CSS variables by productThemeStyle()
        product: {
          DEFAULT: 'rgb(var(--product-brand) / <alpha-value>)',
          strong: 'rgb(var(--product-strong) / <alpha-value>)',
          accent: 'rgb(var(--product-accent) / <alpha-value>)',
          tint: 'rgb(var(--product-tint) / <alpha-value>)',
        },
        // OLED-compatible dark mode colors
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        marquee: 'marquee 38s linear infinite',
        'marquee-reverse': 'marquee-reverse 38s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          from: { transform: 'translateX(-50%)' },
          to: { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
