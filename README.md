# Web demo para coaches · MJR Digital

Landing de una página hecha con Vite + React + Tailwind CSS + Framer Motion.

## Adaptarla a un coach
Todo el contenido (nombre, colores, WhatsApp, textos, programas y precios, testimonios,
horarios de la agenda y preguntas) está en `src/data/coach.js`. Las fotos van en `public/fotos/`.
En el sitio real, poné `esDemo: false` para sacar el aviso de ejemplo.

## Comandos
- `npm install`
- `npm run dev` para verla en tu compu
- `npm run build` genera la carpeta `dist/`, que es lo que se publica en GitHub Pages

## Publicación
Cada push a `main` compila y publica solo en GitHub Pages (`.github/workflows/deploy.yml`).
Sitio: https://joedev10.github.io/demo-coach/
