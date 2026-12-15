import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(7, 20, 40, 0.14)',
        'luxury-lg': '0 30px 70px -20px rgba(7, 20, 40, 0.22)',
        gold: '0 14px 36px -10px rgba(201, 162, 77, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
