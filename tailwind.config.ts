import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        backdrop: '#080A12',
        panel: '#111827',
        accent: '#34D399'
      }
    }
  },
  plugins: [],
};

export default config;
