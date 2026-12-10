/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Silkscreen"', 'monospace'],
        bitmap: ['"Pixelify Sans"', '"Silkscreen"', 'monospace'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        blueprint: {
          DEFAULT: '#1D5CE0',
          dark: '#0B132B',
          light: '#2A6DF4',
        },
        paper: {
          DEFAULT: '#FAF7F0',
          warm: '#F3EFE4',
          dark: '#162033',
          darkSoft: '#1E293B',
        },
        cork: {
          DEFAULT: '#C79B6B',
          border: '#8E6239',
          dark: '#3D2A1D',
          darkBorder: '#241810',
        },
        sticker: {
          yellow: '#FACC15',
          pink: '#EC4899',
          cyan: '#38BDF8',
        },
      },
      boxShadow: {
        paper: '0 10px 30px -8px rgba(15, 23, 42, 0.28), 0 2px 6px rgba(15, 23, 42, 0.12)',
        sticker: '3px 4px 0px rgba(15, 23, 42, 0.85)',
        stickerSm: '2px 2px 0px rgba(15, 23, 42, 0.85)',
      },
    },
  },
  plugins: [],
};
