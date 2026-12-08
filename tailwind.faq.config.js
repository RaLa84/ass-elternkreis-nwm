// Eigener Build nur für faq.html: dort ist "forest" ein helleres Grün (#2E7D32).
const base = require('./tailwind.config.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  ...base,
  content: ['./faq.html'],
  theme: {
    extend: {
      ...base.theme.extend,
      colors: { ...base.theme.extend.colors, forest: '#2E7D32' },
    },
  },
};
