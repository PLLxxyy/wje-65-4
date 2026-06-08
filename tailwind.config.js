/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        chalkboard: {
          DEFAULT: '#1a3a2e',
          dark: '#0f281e',
          light: '#2d5a47',
        },
        chalk: {
          DEFAULT: '#f5f1e6',
          yellow: '#f9e79f',
          pink: '#f5b7b1',
          blue: '#aed6f1',
          green: '#82e0aa',
          orange: '#f8c471',
        },
        veggie: {
          tomato: '#e74c3c',
          leaf: '#27ae60',
          pumpkin: '#e67e22',
          eggplant: '#8e44ad',
          mushroom: '#d4a574',
        },
      },
      fontFamily: {
        display: ['"Ma Shan Zheng"', 'cursive'],
        body: ['"Noto Sans SC"', 'sans-serif'],
      },
      backgroundImage: {
        'chalk-texture': "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noise\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noise)\" opacity=\"0.08\"/%3E%3C/svg%3E')",
        'wood-texture': "url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\"%3E%3Crect fill=\"%238B4513\" width=\"100\" height=\"100\"/%3E%3Crect fill=\"%23A0522D\" width=\"100\" height=\"2\" y=\"10\"/%3E%3Crect fill=\"%23A0522D\" width=\"100\" height=\"1\" y=\"25\"/%3E%3Crect fill=\"%23A0522D\" width=\"100\" height=\"3\" y=\"40\"/%3E%3Crect fill=\"%23A0522D\" width=\"100\" height=\"2\" y=\"58\"/%3E%3Crect fill=\"%23A0522D\" width=\"100\" height=\"1\" y=\"72\"/%3E%3Crect fill=\"%23A0522D\" width=\"100\" height=\"2\" y=\"88\"/%3E%3C/svg%3E')",
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'bounce-soft': 'bounceSoft 0.5s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'chalk-draw': 'chalkDraw 1s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        bounceSoft: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        chalkDraw: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
};
