import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Dark slate + teal guide theme for Xtreme IPTV Guide (orange kept for CTAs).
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#f0fdfa',
        brand: { DEFAULT: '#0d9488', light: '#2dd4bf', dark: '#0f766e' },
        gold: { DEFAULT: '#ffa51f', light: '#ffc93c', pale: '#ffe1a1', dark: '#e07b00' },
      },
      fontFamily: {
        display: ['Sora', 'Public Sans', 'sans-serif'],
        body: ['Public Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
