// Configurazione del CSS del sito (prima era tailwind.config dentro index.html con Tailwind da CDN).
// Dopo ogni modifica alle classi di index.html rigenera assets/tailwind.css con tailwind/build.sh.
module.exports = {
  content: ['./index.html', './data/site.json'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        racing: ['Montserrat', 'sans-serif'],
      },
      colors: {
        brand: { red: '#e10600', green: '#00a859', dark: '#09090b', card: '#121216' },
      },
    },
  },
};
