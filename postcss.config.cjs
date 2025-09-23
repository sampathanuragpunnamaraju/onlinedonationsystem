module.exports = {
  plugins: {
    'postcss-import': {},
    'tailwindcss/nesting': 'postcss-nested',
    tailwindcss: { config: './tailwind.config.js' },
    autoprefixer: {},
  },
}
