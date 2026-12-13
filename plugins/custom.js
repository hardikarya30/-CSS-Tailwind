import plugin from 'tailwindcss/plugin'

const customPlugin = plugin(function ({ addUtilities, addComponents }) {
  addUtilities({
    '.text-shadow-sm': {
      textShadow: '0 1px 2px rgb(0 0 0 / 0.1)',
    },
    '.text-shadow': {
      textShadow: '0 2px 4px rgb(0 0 0 / 0.15)',
    },
    '.text-shadow-lg': {
      textShadow: '0 4px 8px rgb(0 0 0 / 0.2)',
    },
    '.text-balance': {
      textWrap: 'balance',
    },
    '.bg-gradient-soft': {
      backgroundImage: 'linear-gradient(135deg, rgb(var(--theme-primary-rgb) / 0.1), transparent)',
    },
  })

  addComponents({
    '.btn-primary': {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0.5rem 1rem',
      borderRadius: '0.5rem',
      fontWeight: '500',
      backgroundColor: 'rgb(var(--theme-primary-rgb))',
      color: '#fff',
      transition: 'all 0.15s ease',
      '&:hover': {
        opacity: '0.9',
        transform: 'translateY(-1px)',
      },
    },
    '.card-soft': {
      backgroundColor: '#fff',
      borderRadius: '1rem',
      padding: '1.5rem',
      boxShadow: '0 8px 24px -6px rgb(0 0 0 / 0.12), 0 4px 10px -4px rgb(0 0 0 / 0.06)',
    },
  })
})

export default customPlugin