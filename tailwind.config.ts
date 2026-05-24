import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      colors: {
        background: '#0A0A0A',
        'background-secondary': '#121212',
        'background-tertiary': '#1A1A1A',
        foreground: '#F5F5F5',
        'foreground-secondary': '#E0E0E0',
        'foreground-tertiary': '#B0B0B0',
        accent: '#E8D5C4',
        'accent-dark': '#D4B8A0',
        'accent-light': '#F0E5DB',
        primary: '#FFFFFF',
        'primary-muted': '#CCCCCC',
        border: '#2A2A2A',
        'border-light': '#3A3A3A',
        gold: '#E8D5C4',
        'gold-dark': '#D4B8A0',
        success: '#4CAF50',
        error: '#FF6B6B',
        warning: '#FFC107',
      },
      backgroundColor: {
        glass: 'rgba(255, 255, 255, 0.05)',
        'glass-secondary': 'rgba(255, 255, 255, 0.08)',
      },
      backdropBlur: {
        glass: '10px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.05)',
        'glass-lg': '0 20px 60px 0 rgba(0, 0, 0, 0.3)',
        glow: '0 0 20px rgba(232, 213, 196, 0.1)',
        'glow-lg': '0 0 40px rgba(232, 213, 196, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-out': 'fadeOut 0.6s ease-in',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-in',
        'scale-in': 'scaleIn 0.6s ease-out',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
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
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(232, 213, 196, 0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(232, 213, 196, 0.2)' },
        },
      },
      spacing: {
        xs: '0.5rem',
        sm: '1rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
        '2xl': '3rem',
        '3xl': '4rem',
        '4xl': '5rem',
        '5xl': '6rem',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
