import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors: { ink: '#0D2D5C', gold: '#D4A23A', soft: '#F8F9FB' }, fontFamily: { sans: ['var(--font-inter)'], display: ['var(--font-manrope)'] } } }, plugins: [] };
export default config;
