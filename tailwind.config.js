/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Archivo"', 'sans-serif'],
        body: ['"Inter"', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // concrete grays, sampled from the emblem's architectural base
        concrete: {
          50: '#f6f7f6',
          100: '#eceeed',
          200: '#d4d6d5',
          300: '#b4b7b6',
          400: '#8f9394',
          500: '#6b6e6c',
          600: '#4a4d4b',
          700: '#343735',
          800: '#1f211f',
          900: '#121312',
          950: '#0e100e',
        },
        // deep mossy green-black, used for shadow/background tinting
        moss: {
          950: '#0f1a0c',
          900: '#13200f',
          800: '#1c2e15',
          700: '#28401d',
          600: '#375626',
        },
        // mid brand green, sampled from the foliage overgrowth
        fern: {
          300: '#9ed47a',
          400: '#7cc257',
          500: '#5a9c3a',
          600: '#407020',
          700: '#305417',
          800: '#243d12',
        },
        // bright lime accent, sampled from the vine drip highlights
        lime: {
          300: '#c9f27a',
          400: '#a8e84c',
          500: '#8fd62e',
          600: '#70d020',
          700: '#5aab19',
        },
      },
      backgroundImage: {
        'verdant-gradient': 'linear-gradient(135deg, #243d12 0%, #407020 55%, #70d020 100%)',
        'concrete-gradient': 'linear-gradient(180deg, #121312 0%, #1f211f 100%)',
      },
    },
  },
  plugins: [],
}
