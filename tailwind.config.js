/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ── Golden Hour Luxury Palette ──
        night: {
          DEFAULT: '#0F0F0F',
          900: '#0A0A0A',
          800: '#141414',
          700: '#1A1A1A',
        },
        gold: {
          DEFAULT: '#D97706',
          400: '#F59E0B',
          300: '#FBBF24',
          200: '#FDE68A',
        },
        coral: {
          DEFAULT: '#F43F5E',
          400: '#FB7185',
          300: '#FDA4AF',
        },
        moss: {
          DEFAULT: '#166534',
          400: '#22C55E',
          300: '#4ADE80',
        },
        // Legacy aliases for compatibility
        primary: '#D97706',
        secondary: '#F43F5E',
        accent: '#166534',
        success: '#22C55E',
        danger: '#F43F5E',
        surface: '#0F0F0F',
        muted: '#78716C',
      },
      fontFamily: {
        display: ['Satoshi', 'NeueMontreal', 'System', 'sans-serif'],
        body: ['Satoshi', 'System', 'sans-serif'],
        serif: ['PlayfairDisplay', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
