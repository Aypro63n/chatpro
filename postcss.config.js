export default {
  plugins: {
    '@tailwindcss/postcss': {},
    'postcss-preset-env': {
      browsers: ['chrome >= 61'],
      features: {
        'cascade-layers': true
      }
    }
  }
}
