import customPlugin from './plugins/custom.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "./**/*.html",
  ],
  theme: {
    extend: {
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(0, 0, 0, 0.08), 0 1px 2px -1px rgba(0, 0, 0, 0.04)',
        'soft': '0 4px 16px -4px rgba(0, 0, 0, 0.1), 0 2px 6px -2px rgba(0, 0, 0, 0.05)',
        'soft-md': '0 8px 24px -6px rgba(0, 0, 0, 0.12), 0 4px 10px -4px rgba(0, 0, 0, 0.06)',
        'soft-lg': '0 12px 40px -8px rgba(0, 0, 0, 0.14), 0 6px 16px -6px rgba(0, 0, 0, 0.08)',
        'soft-xl': '0 20px 50px -12px rgba(0, 0, 0, 0.16), 0 8px 20px -8px rgba(0, 0, 0, 0.1)',
        'soft-colored': '0 8px 30px -6px rgba(99, 102, 241, 0.25), 0 4px 12px -4px rgba(99, 102, 241, 0.15)',
        'soft-warm': '0 8px 30px -6px rgba(251, 146, 60, 0.25), 0 4px 12px -4px rgba(251, 146, 60, 0.12)',
        'soft-cool': '0 8px 30px -6px rgba(14, 165, 233, 0.22), 0 4px 12px -4px rgba(14, 165, 233, 0.12)',
      },
      colors: {
        primary: 'rgb(var(--theme-primary-rgb) / <alpha-value>)',
        surface: 'var(--theme-surface)',
      },
    },
  },
  plugins: [customPlugin],
}