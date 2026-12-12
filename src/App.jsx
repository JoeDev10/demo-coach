import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { coach } from './data/coach.js'
import Foto from './components/Foto.jsx'

const ease = [0.22, 1, 0.36, 1]
const iniciales = (n) => n.split(' ').map((p) => p[0]).join('').slice(0, 2)
const waLink = (texto) => `https://wa.me/${coach.whatsapp}?text=${encodeURIComponent(texto)}`

/* ---------- Piezas de animación ---------- */

// Aparición suave al entrar en pantalla
const Aparece = ({ children, delay = 0, y = 40, className = '', as = 'div', ...rest }) => {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </M>
  )
}

// Título que sube palabra por palabra
const TituloRevelado = ({ texto, className = '', delay = 0, enVista = false }) => {
  const palabras = texto.split(' ')
  const anim = enVista
    ? { initial: 'oculto', whileInView: 'visible', viewport: { once: true, margin: '-80px' } }
    : { initial: 'oculto', animate: 'visible' }
  return (
    <motion.span className={className} {...anim} transition={{ staggerChildren: 0.05, delayChildren: delay }}>
      {palabras.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="inline-block" variants={{ oculto: { y: '110%' }, visible: { y: 0 } }} transition={{ duration: 1, ease }}>
            {w}{i < palabras.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

// Foto con parallax dentro de un marco
const FotoParallax = ({ src, alt, className = '', fuerza = 10 }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${fuerza}%`, `${fuerza}%`])
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[14%]">
        <Foto src={src} alt={alt} iniciales={iniciales(coach.nombre)} className="h-full w-full" />
      </motion.div>
    </div>
  )
}

const Flecha = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
    <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const IconoWA = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7c0 1.6 1.2 3.1 1.3 3.3.2.2 2.3 3.5 5.5 4.9 2 .9 2.8 1 3.8.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z" />
  </svg>
)

/* ---------- Navegación ---------- */
function Nav() {
  const [scroll, setScroll] = useState(false)
  const [abierto, setAbierto] = useState(false)
  useEffect(() => {
    const f = () => setScroll(window.scrollY > 60)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const links = [
    ['Sobre mí', '#sobre-mi'],
    ['Programas', '#programas'],
    ['Proceso', '#proceso'],
    ['Testimonios', '#testimonios'],
    ['Preguntas', '#preguntas'],
  ]
  const solido = scroll || abierto
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${solido ? 'bg-fondo/90 text-tinta shadow-[0_1px_0] shadow-black/5 backdrop-blur-md' : 'bg-transparent text-white'}`}>
      <div className={`sitio flex items-center justify-between gap-4 transition-all duration-500 ${solido ? 'h-[68px]' : 'h-[88px]'}`}>
        <a href="#inicio" className="font-titulo text-[22px] tracking-tight">{coach.nombre}</a>
        <nav className="hidden items-center gap-8 text-[15px] lg:flex" aria-label="Secciones">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="group relative py-1">
              {t}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <a href="#agenda" className={`btn !min-h-[44px] !px-5 ${solido ? 'bg-marca text-white hover:bg-marca/90' : 'bg-white text-tinta hover:bg-white/90'}`}>Reservar charla</a>
        </nav>
        <button
          className="grid h-11 w-11 place-items-center rounded-full lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-acento"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            {abierto
              ? <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              : <path d="M4 9h16M4 15h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
          </svg>
        </button>
      </div>
      <AnimatePresence>
        {abierto && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden bg-fondo lg:hidden"
            aria-label="Menú"
          >
            <div className="sitio flex flex-col pb-8 pt-2">
              {links.map(([t, h], i) => (
                <motion.a
                  key={h}
                  href={h}
                  onClick={() => setAbierto(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="border-b border-black/5 py-4 font-titulo text-2xl"
                >
                  {t}
                </motion.a>
              ))}
              <a href="#agenda" onClick={() => setAbierto(false)} className="btn mt-6 bg-marca text-white">Reservar charla</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ---------- Portada con video ---------- */
function Portada() {
  const p = coach.portada
  const ref = useRef(null)
  const reducir = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const escala = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const yTexto = useTransform(scrollYProgress, [0, 1], [0, -120])
  const opacidad = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  return (
    <section id="inicio" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-marca text-white">
      <motion.div style={{ scale: escala }} className="absolute inset-0">
        {p.poster && <img src={p.poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none' }} />}
        {p.video && !reducir && (
          <video className="absolute inset-0 h-full w-full object-cover" src={p.video} poster={p.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
        )}
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#13201b]/85 via-[#13201b]/35 to-[#13201b]/25" aria-hidden="true" />
      <motion.div style={{ y: yTexto, opacity: opacidad }} className="sitio relative flex h-full flex-col justify-end pb-16 sm:pb-24">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }} className="text-[15px] text-white/80">
          {coach.profesion} · {coach.zona}
        </motion.p>
        <h1 className="mt-5 max-w-4xl font-titulo text-[42px] font-normal leading-[1.02] tracking-[-0.02em] sm:text-[64px] lg:text-[80px]">
          <TituloRevelado texto={p.titulo} delay={0.35} />
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.1, ease }} className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-lg text-lg leading-relaxed text-white/80">{p.bajada}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#agenda" className="btn btn-acento">Reservá tu primera charla <Flecha /></a>
          </div>
        </motion.div>
      </motion.div>
      <motion.a
        href="#para-quien"
        aria-label="Bajar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden h-12 w-7 -translate-x-1/2 justify-center rounded-full border border-white/40 pt-2 sm:flex"
      >
        <motion.span animate={reducir ? {} : { y: [0, 10, 0], opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }} className="h-2 w-1 rounded-full bg-white" />
      </motion.a>
    </section>
  )
}

/* ---------- Para quién es ---------- */
function ParaQuien() {
  const q = coach.paraQuien
  return (
    <section id="para-quien" className="banda">
      <div className="sitio grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <h2 className="titulo-seccion lg:sticky lg:top-32 lg:self-start">
          <TituloRevelado texto={q.titulo} enVista />
        </h2>
        <ul>
          {q.items.map((t, i) => (
            <Aparece key={t} as="li" delay={i * 0.08} className="group flex items-baseline gap-6 border-t border-black/10 py-8 last:border-b">
              <span className="w-8 flex-none text-sm text-tinta/40 transition-colors duration-500 group-hover:text-acento">0{i + 1}</span>
              <p className="font-titulo text-[24px] leading-snug transition-transform duration-500 group-hover:translate-x-2 sm:text-[30px]">{t}</p>
            </Aparece>
          ))}
          <Aparece as="li" className="pt-8 text-lg text-tinta/70">
            Si te pasó al menos una, <a href="#agenda" className="text-tinta underline decoration-acento decoration-2 underline-offset-[6px] hover:decoration-[3px]">conversemos</a>.
          </Aparece>
        </ul>
      </div>
    </section>
  )
}

/* ---------- Frase que se ilumina con el scroll ---------- */
function Palabra({ children, progreso, rango }) {
  const opacidad = useTransform(progreso, rango, [0.15, 1])
  return <motion.span style={{ opacity: opacidad }}>{children} </motion.span>
}

function Frase() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const palabras = coach.frase.split(' ')
  return (
    <section ref={ref} className="bg-marca py-28 text-white sm:py-40">
      <p className="sitio max-w-5xl font-titulo text-[30px] leading-[1.2] tracking-tight sm:text-[48px] lg:text-[58px]">
        {palabras.map((w, i) => (
          <Palabra key={i} progreso={scrollYProgress} rango={[i / palabras.length, (i + 1) / palabras.length]}>{w}</Palabra>
        ))}
      </p>
    </section>
  )
}

/* ---------- Sobre mí ---------- */
function SobreMi() {
  const s = coach.sobreMi
  return (
    <section id="sobre-mi" className="banda">
      <div className="sitio grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.3, ease }}
          className="lg:sticky lg:top-28"
        >
          <FotoParallax src={s.foto} alt={s.fotoAlt} className="aspect-[4/5] w-full rounded-[4px]" fuerza={8} />
        </motion.div>
        <div className="lg:pt-10">
          <Aparece><p className="text-sm text-tinta/50">Sobre mí</p></Aparece>
          <h2 className="titulo-seccion mt-4"><TituloRevelado texto={s.titulo} enVista /></h2>
          <div className="mt-8 space-y-6 text-[17px] leading-[1.75] text-tinta/80">
            {s.historia.map((t, i) => <Aparece key={i} delay={i * 0.06} as="p">{t}</Aparece>)}
          </div>
          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-black/10 pt-8">
            {s.datos.map((d, i) => (
              <Aparece key={d.texto} delay={i * 0.1}>
                <dt className="font-titulo text-[40px] leading-none sm:text-[52px]">{d.numero}</dt>
                <dd className="mt-2 text-sm text-tinta/55">{d.texto}</dd>
              </Aparece>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

/* ---------- Programas ---------- */
function Programas({ elegir }) {
  const pr = coach.programas
  return (
    <section id="programas" className="banda bg-apoyo">
      <div className="sitio">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="titulo-seccion max-w-xl"><TituloRevelado texto={pr.titulo} enVista /></h2>
          <Aparece as="p" className="max-w-sm text-tinta/65">{pr.bajada}</Aparece>
        </div>
        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {pr.lista.map((p, i) => (
            <Aparece
              key={p.nombre}
              delay={i * 0.12}
              className={`group relative flex flex-col rounded-[6px] p-8 transition-all duration-500 hover:-translate-y-2 sm:p-10 ${p.destacado ? 'bg-marca text-white hover:shadow-[0_30px_60px_-30px] hover:shadow-marca' : 'bg-fondo hover:shadow-[0_30px_60px_-30px] hover:shadow-black/25'}`}
            >
              {p.etiqueta && <span className="mb-6 text-sm text-acento">{p.etiqueta}</span>}
              <h3 className="font-titulo text-[28px] leading-tight">{p.nombre}</h3>
              <p className={`mt-3 leading-relaxed ${p.destacado ? 'text-white/70' : 'text-tinta/65'}`}>{p.texto}</p>
              <p className={`mt-8 border-t pt-8 ${p.destacado ? 'border-white/15' : 'border-black/10'}`}>
                <span className="font-titulo text-[46px] leading-none">{p.precio}</span>
                <span className={`mt-2 block text-sm ${p.destacado ? 'text-white/55' : 'text-tinta/50'}`}>{p.periodo}</span>
              </p>
              <ul className="mb-10 mt-8 space-y-3 text-[15px]">
                {p.incluye.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="mt-[9px] h-[5px] w-[5px] flex-none rounded-full bg-acento" aria-hidden="true" />
                    <span className={p.destacado ? 'text-white/85' : 'text-tinta/80'}>{x}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#agenda"
                onClick={() => elegir(p.nombre)}
                className={`mt-auto inline-flex min-h-[44px] items-center gap-2 self-start border-b pb-1 text-[15px] font-medium transition-all duration-300 group-hover:gap-3 ${p.destacado ? 'border-acento text-acento' : 'border-tinta'}`}
              >
                {p.boton} <Flecha />
              </a>
            </Aparece>
          ))}
        </div>
        <p className="mt-8 text-sm text-tinta/45">{pr.nota}</p>
      </div>
    </section>
  )
}

/* ---------- Proceso ---------- */
function Proceso() {
  const pr = coach.proceso
  return (
    <section id="proceso" className="banda">
      <div className="sitio">
        <h2 className="titulo-seccion max-w-2xl"><TituloRevelado texto={pr.titulo} enVista /></h2>
        <Aparece className="mt-14">
          <FotoParallax src={coach.fotoSesion} alt={coach.fotoSesionAlt} className="aspect-[16/10] w-full rounded-[4px] sm:aspect-[21/9]" fuerza={12} />
        </Aparece>
        <ol className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {pr.pasos.map((p, i) => (
            <Aparece key={p.titulo} as="li" delay={i * 0.12} className="border-t border-tinta pt-6">
              <span className="text-sm text-tinta/45">Paso {i + 1}</span>
              <h3 className="mt-3 font-titulo text-[24px] leading-tight">{p.titulo}</h3>
              <p className="mt-3 leading-relaxed text-tinta/65">{p.texto}</p>
            </Aparece>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Testimonios ---------- */
function Testimonios() {
  const t = coach.testimonios
  return (
    <section id="testimonios" className="banda bg-marca text-white">
      <div className="sitio">
        <h2 className="titulo-seccion"><TituloRevelado texto={t.titulo} enVista /></h2>
        <Aparece as="p" className="mt-3 text-sm text-white/45">{t.nota}</Aparece>
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {t.lista.map((x, i) => (
            <Aparece key={x.nombre} delay={i * 0.15} as="figure" className="group">
              <div className="overflow-hidden rounded-[4px]">
                <Foto
                  src={x.foto}
                  alt={`Foto de ${x.nombre}`}
                  iniciales={x.nombre[0]}
                  className="aspect-[6/7] w-full grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <blockquote className="mt-7 font-titulo text-[21px] leading-[1.45] text-white/90">“{x.texto}”</blockquote>
              <figcaption className="mt-5 text-[15px]">
                <span className="block text-white">{x.nombre}</span>
                <span className="block text-white/50">{x.detalle}</span>
              </figcaption>
            </Aparece>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Agenda ---------- */
const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

function Agenda({ programa, setPrograma }) {
  const a = coach.agenda
  const dias = useMemo(() => {
    const out = []
    const d = new Date()
    d.setHours(12, 0, 0, 0)
    while (out.length < a.diasAMostrar) {
      d.setDate(d.getDate() + 1)
      if (a.diasQueTrabaja.includes(d.getDay())) out.push(new Date(d))
    }
    return out
  }, [])
  const [dia, setDia] = useState(0)
  const [hora, setHora] = useState('')
  const [nombre, setNombre] = useState('')
  const [modalidad, setModalidad] = useState('Online')
  const [tema, setTema] = useState('')
  const [error, setError] = useState('')
  const [link, setLink] = useState('')

  const etiquetaDia = (d) => `${DIAS[d.getDay()].toLowerCase()} ${d.getDate()} de ${MESES[d.getMonth()]}`

  const enviar = (e) => {
    e.preventDefault()
    if (!hora) return setError('Elegí un horario.')
    if (!nombre.trim()) return setError('Contame tu nombre.')
    setError('')
    const lineas = [
      `Hola ${coach.nombre.split(' ')[0]}, soy ${nombre.trim()} y quiero reservar la primera charla.`,
      `Día: ${etiquetaDia(dias[dia])} a las ${hora} h`,
      `Modalidad: ${modalidad}`,
      `Me interesa: ${programa}`,
    ]
    if (tema.trim()) lineas.push(`Quiero trabajar: ${tema.trim()}`)
    const url = waLink(lineas.join('\n'))
    setLink(url)
    try { window.open(url, '_blank', 'noopener') } catch { /* sin ventanas emergentes */ }
  }

  const campo = 'mt-2 w-full min-h-[52px] border-0 border-b border-black/15 bg-transparent px-0 py-3 text-base font-normal text-tinta outline-none transition-colors focus:border-tinta focus:ring-0'

  return (
    <section id="agenda" className="banda">
      <div className="sitio grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div>
          <h2 className="titulo-seccion"><TituloRevelado texto={a.titulo} enVista /></h2>
          <Aparece as="p" className="bajada">{a.bajada}</Aparece>
          <ul className="mt-10 space-y-4">
            {a.puntos.map((x, i) => (
              <Aparece key={x} as="li" delay={i * 0.08} className="flex items-center gap-4 text-tinta/80">
                <span className="h-px w-6 bg-acento" aria-hidden="true" />{x}
              </Aparece>
            ))}
          </ul>
          <Aparece>
            <a href={waLink(coach.mensajeWhatsapp)} target="_blank" rel="noopener" className="mt-10 inline-flex min-h-[44px] items-center gap-2 border-b border-tinta pb-1 text-[15px] font-medium">
              <IconoWA className="h-4 w-4" /> Prefiero escribir directo
            </a>
          </Aparece>
        </div>

        <Aparece delay={0.1}>
          <form onSubmit={enviar} noValidate className="rounded-[6px] bg-apoyo p-6 sm:p-10">
            <fieldset>
              <legend className="text-sm text-tinta/60">Día</legend>
              <div className="-mx-1 mt-3 flex snap-x gap-2 overflow-x-auto px-1 pb-2">
                {dias.map((d, i) => (
                  <button
                    type="button"
                    key={d.toDateString()}
                    onClick={() => { setDia(i); setHora('') }}
                    aria-pressed={dia === i}
                    className={`flex min-h-[76px] min-w-[64px] flex-none snap-start flex-col items-center justify-center rounded-[4px] text-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-acento ${dia === i ? 'bg-marca text-white' : 'bg-fondo hover:-translate-y-0.5'}`}
                  >
                    <span className="opacity-60">{DIAS[d.getDay()]}</span>
                    <span className="font-titulo text-[26px] leading-tight">{d.getDate()}</span>
                    <span className="text-xs opacity-50">{MESES[d.getMonth()]}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-7">
              <legend className="text-sm text-tinta/60">Horario</legend>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {a.horarios.map((h) => (
                  <button
                    type="button"
                    key={h}
                    onClick={() => setHora(h)}
                    aria-pressed={hora === h}
                    className={`min-h-[48px] rounded-[4px] text-[15px] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-acento ${hora === h ? 'bg-acento text-tinta' : 'bg-fondo hover:bg-white'}`}
                  >
                    {h}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[13px] text-tinta/50">{a.nota}</p>
            </fieldset>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <label className="block text-sm text-tinta/60" htmlFor="ag-nombre">Tu nombre
                <input id="ag-nombre" className={campo} value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" placeholder="Cómo te llamás" />
              </label>
              <label className="block text-sm text-tinta/60" htmlFor="ag-modalidad">Modalidad
                <select id="ag-modalidad" className={campo} value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
                  <option>Online</option><option>Presencial</option><option>Me da igual</option>
                </select>
              </label>
            </div>
            <label className="mt-6 block text-sm text-tinta/60" htmlFor="ag-programa">Me interesa
              <select id="ag-programa" className={campo} value={programa} onChange={(e) => setPrograma(e.target.value)}>
                {coach.programas.lista.map((p) => <option key={p.nombre}>{p.nombre}</option>)}
                <option>Todavía no sé</option>
              </select>
            </label>
            <label className="mt-6 block text-sm text-tinta/60" htmlFor="ag-tema">Qué te gustaría trabajar (opcional)
              <textarea id="ag-tema" rows="2" className={`${campo} resize-y`} value={tema} onChange={(e) => setTema(e.target.value)} placeholder="Por ejemplo: quiero decidir si cambio de trabajo" />
            </label>

            <AnimatePresence>
              {error && (
                <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="mt-5 text-[15px] text-[#a4471f]">{error}</motion.p>
              )}
            </AnimatePresence>
            <button type="submit" className="btn mt-8 w-full bg-marca text-base text-white hover:bg-marca/90">
              {hora ? `Pedir el ${etiquetaDia(dias[dia])} a las ${hora}` : 'Enviar pedido por WhatsApp'} <Flecha />
            </button>
            {link && (
              <p role="status" className="mt-4 text-[15px] text-tinta/75">
                Listo. Si WhatsApp no se abrió, <a href={link} target="_blank" rel="noopener" className="text-tinta underline">tocá acá para enviar el pedido</a>.
              </p>
            )}
          </form>
        </Aparece>
      </div>
    </section>
  )
}

/* ---------- Preguntas ---------- */
function Preguntas() {
  const [abierta, setAbierta] = useState(0)
  return (
    <section id="preguntas" className="banda bg-apoyo">
      <div className="sitio grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <h2 className="titulo-seccion"><TituloRevelado texto="Preguntas que me hacen seguido" enVista /></h2>
          <Aparece as="p" className="bajada">Si la tuya no está, escribime y te respondo.</Aparece>
        </div>
        <Aparece delay={0.1} className="border-t border-black/15">
          {coach.preguntas.map((q, i) => {
            const on = abierta === i
            return (
              <div key={q.p} className="border-b border-black/15">
                <button
                  type="button"
                  id={`p-${i}`}
                  aria-expanded={on}
                  aria-controls={`r-${i}`}
                  onClick={() => setAbierta(on ? -1 : i)}
                  className="flex min-h-[72px] w-full items-center justify-between gap-6 py-5 text-left font-titulo text-[21px] leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-acento sm:text-[23px]"
                >
                  {q.p}
                  <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.35, ease }} className="grid h-8 w-8 flex-none place-items-center">
                    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true"><path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`r-${i}`}
                      role="region"
                      aria-labelledby={`p-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-10 leading-[1.75] text-tinta/70">{q.r}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </Aparece>
      </div>
    </section>
  )
}

/* ---------- Cierre y pie ---------- */
function Cierre() {
  return (
    <section className="bg-marca text-white">
      <div className="sitio py-28 sm:py-40">
        <h2 className="max-w-4xl font-titulo text-[38px] leading-[1.05] tracking-tight sm:text-[64px]">
          <TituloRevelado texto={coach.cierre.titulo} enVista />
        </h2>
        <Aparece delay={0.3} className="mt-12 flex flex-wrap gap-3">
          <a href="#agenda" className="btn btn-acento">Reservar mi charla <Flecha /></a>
          <a href={waLink(coach.mensajeWhatsapp)} target="_blank" rel="noopener" className="btn border border-white/30 text-white hover:bg-white/10"><IconoWA /> Escribirme</a>
        </Aparece>
      </div>
      <footer className="border-t border-white/10">
        <div className="sitio flex flex-col gap-6 py-10 text-[15px] text-white/60 md:flex-row md:items-center md:justify-between">
          <p><span className="font-titulo text-xl text-white">{coach.nombre}</span><span className="ml-3">{coach.profesion}</span></p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {coach.redes.map((r) => <a key={r.nombre} href={r.url} target="_blank" rel="noopener" className="hover:text-white">{r.nombre}</a>)}
            <span>{coach.email}</span>
          </div>
        </div>
        <p className="sitio pb-8 text-[13px] text-white/35">
          {coach.esDemo ? 'Sitio de ejemplo hecho por MJR Digital' : `© ${new Date().getFullYear()} ${coach.nombre} · Sitio hecho por MJR Digital`}
        </p>
      </footer>
    </section>
  )
}

function BotonWhatsApp() {
  return (
    <motion.a
      href={waLink(coach.mensajeWhatsapp)}
      target="_blank"
      rel="noopener"
      aria-label="Escribir por WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,.5)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-acento"
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <IconoWA className="h-7 w-7" />
    </motion.a>
  )
}

function BarraProgreso() {
  const { scrollYProgress } = useScroll()
  return <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-acento" />
}

export default function App() {
  const [programa, setPrograma] = useState(coach.programas.lista.find((p) => p.destacado)?.nombre || coach.programas.lista[0].nombre)
  return (
    <>
      <BarraProgreso />
      <Nav />
      <main>
        <Portada />
        <ParaQuien />
        <Frase />
        <SobreMi />
        <Programas elegir={setPrograma} />
        <Proceso />
        <Testimonios />
        <Agenda programa={programa} setPrograma={setPrograma} />
        <Preguntas />
        <Cierre />
      </main>
      <BotonWhatsApp />
      {coach.esDemo && (
        <div className="fixed bottom-5 left-5 z-50 max-w-[calc(100vw-110px)] rounded-full bg-tinta/85 px-4 py-2 text-[12.5px] text-white/85 backdrop-blur">
          Sitio de ejemplo: nombre, textos, precios y testimonios de muestra
        </div>
      )}
    </>
  )
}
