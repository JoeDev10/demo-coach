/** Los colores salen de variables CSS que se cargan desde src/data/coach.js */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        marca: 'rgb(var(--marca) / <alpha-value>)',
        apoyo: 'rgb(var(--apoyo) / <alpha-value>)',
        acento: 'rgb(var(--acento) / <alpha-value>)',
        tinta: 'rgb(var(--tinta) / <alpha-value>)',
        fondo: 'rgb(var(--fondo) / <alpha-value>)',
      },
      fontFamily: {
        titulo: ['Fraunces', 'Georgia', 'serif'],
        texto: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: { sitio: '1200px' },
    },
  },
  plugins: [],
}
