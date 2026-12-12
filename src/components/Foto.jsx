import { useState } from 'react'

// Muestra una foto; si no carga, muestra un fondo de reemplazo con las iniciales
export default function Foto({ src, alt, iniciales = '', className = '', redonda = false }) {
  const [fallo, setFallo] = useState(!src)
  if (fallo) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative grid place-items-center overflow-hidden bg-[#d9cfc2] ${redonda ? 'rounded-full' : ''} ${className}`}
      >
        <svg viewBox="0 0 200 240" className="absolute bottom-0 h-[85%] w-auto text-marca/15" aria-hidden="true">
          <circle cx="100" cy="78" r="44" fill="currentColor" />
          <path d="M18 240c0-56 37-92 82-92s82 36 82 92z" fill="currentColor" />
        </svg>
        {iniciales && <span className="relative font-titulo text-marca/70 text-[clamp(16px,6vw,64px)]">{iniciales}</span>}
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFallo(true)}
      className={`object-cover ${redonda ? 'rounded-full' : ''} ${className}`}
    />
  )
}
