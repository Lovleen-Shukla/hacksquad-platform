// tailwind.config.js (COMPLETE AND VERIFIED FOR ANIMATIONS)
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all JS/JSX files in src
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1', // Electric Indigo
        secondary: '#06b6d4', // Vibrant Cyan
        accent: '#f43f5e', // Rose/Magenta
        'accent-amber': '#fbbf24', // Amber/Gold
        darkbg: '#080b11', // Deep Space Dark Background
        cardbg: 'rgba(13, 18, 30, 0.45)', // Semi-transparent glass card
        lighttext: '#f1f5f9', // Slate Light text
        mutedtext: '#94a3b8', // Slate Muted text
      },
      boxShadow: {
        'glow-primary': '0 0 25px rgba(99, 102, 241, 0.25)',
        'glow-secondary': '0 0 25px rgba(6, 182, 212, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
        'glass-inset': 'inset 0 1px 1px rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      keyframes: {
        // --- Keyframes for blob animation ---
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        // --- Keyframes for fadeIn animation ---
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        // Add more custom keyframes as needed
      },
      animation: {
        // --- Animation utilities for blob ---
        blob: 'blob 7s infinite',
        'blob-2000': 'blob 7s infinite 2s', // Add this for animation-delay-2000
        'blob-4000': 'blob 7s infinite 4s', // Add this for animation-delay-4000
        // --- Animation utilities for fadeIn ---
        fadeIn: 'fadeIn 0.6s ease-out forwards',
        // Add more custom animations as needed
      },
    },
  },
  plugins: [],
}