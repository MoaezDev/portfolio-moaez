/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        night: {
          50: '#eef0fb',
          100: '#d6daf2',
          200: '#a7adda',
          300: '#7980c0',
          400: '#5358a4',
          500: '#3a3e85',
          600: '#2a2c64',
          700: '#1d1f47',
          800: '#121432',
          900: '#0a0b1f',
          950: '#050614',
        },
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        plum: {
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
        },
        ice: {
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        },
      },
      backgroundImage: {
        'gradient-brand':
          'linear-gradient(135deg, #4f46e5 0%, #6366f1 35%, #7c3aed 70%, #8b5cf6 100%)',
        'gradient-aurora':
          'conic-gradient(from 180deg at 50% 50%, #4f46e5 0deg, #7c3aed 90deg, #06b6d4 180deg, #6366f1 270deg, #4f46e5 360deg)',
        'gradient-mesh':
          'radial-gradient(at 18% 12%, rgba(99,102,241,0.45) 0px, transparent 50%), radial-gradient(at 82% 0%, rgba(124,58,237,0.32) 0px, transparent 50%), radial-gradient(at 50% 100%, rgba(6,182,212,0.25) 0px, transparent 55%)',
        'gradient-text':
          'linear-gradient(90deg, #67e8f9 0%, #818cf8 50%, #c4b5fd 100%)',
        'shimmer':
          'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0) 100%)',
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)',
        ring: '0 16px 60px -16px rgba(139,92,246,0.45), inset 0 1px 0 rgba(255,255,255,0.08)',
        'glow-brand': '0 0 60px rgba(139,92,246,0.35)',
        'glow-pink': '0 0 60px rgba(217,70,239,0.30)',
        'glow-cyan': '0 0 60px rgba(6,182,212,0.30)',
      },
      animation: {
        'gradient-x': 'gradientX 8s ease infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'aurora-spin': 'auroraSpin 18s linear infinite',
        'blob-1': 'blob 22s ease-in-out infinite',
        'blob-2': 'blob 26s ease-in-out infinite reverse',
        'blob-3': 'blob 30s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        auroraSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(40px, -60px) scale(1.12)' },
          '66%': { transform: 'translate(-30px, 30px) scale(0.92)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.45 },
          '50%': { opacity: 0.85 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
};
