// Tailwind-Konfiguration für den statischen Build (ersetzt das Play-CDN).
// Neu bauen nach Änderungen an HTML/JS:  sh build-css.sh
// Auf GitHub baut .github/workflows/tailwind.yml die CSS bei jedem Push automatisch neu.

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './*.html',
    './{blog,vorschule,grundschule,teenager,junge-erwachsene,erwachsene,wissen,social-stories,spiele}/**/*.html',
    './js/**/*.js',
    './spiele/**/*.js',
    // Vorlagen, aus denen neue Seiten entstehen (damit deren Klassen schon enthalten sind)
    './n8n-pipeline/n8n-config/demo-template.html',
    './n8n-pipeline/n8n-config/*.js',
    './.claude/commands/*.md',
    './STYLEGUIDE.md',
  ],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#1b4332', light: '#2d6a4f' },
        sunflower: { DEFAULT: '#FFC107', hover: '#E6A800' },
        brown: '#3E2723',
        softwhite: '#FAFAF8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
};
