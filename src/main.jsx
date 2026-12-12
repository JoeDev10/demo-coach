import React from 'react'
import ReactDOM from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App.jsx'
import { coach } from './data/coach.js'
import './index.css'

// Pasa los colores del archivo de datos a variables CSS
const rgb = (hex) => {
  const n = parseInt(hex.replace('#', ''), 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}
for (const [k, v] of Object.entries(coach.colores)) {
  document.documentElement.style.setProperty(`--${k}`, rgb(v))
}
document.title = `${coach.nombre} · ${coach.profesion}`

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>
)
