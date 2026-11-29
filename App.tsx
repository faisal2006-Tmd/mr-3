import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BRAND, SCENES } from './data'
import Vid, { reduced } from './components/Vid'
import Cursor from './components/Cursor'
import Magnetic from './components/Magnetic'
import Viewfinder from './components/Viewfinder'
import Portfolio from './components/Portfolio'
gsap.registerPlugin(ScrollTrigger)
const Camera3D = lazy(() => import('./components/Camera3D'))

function canGL() { try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false } }
const lowEnd = () => /Mobi|Android/i.test(navigator.userAgent) && (navigator.hardwareConcurrency || 4) <= 4

export default function App() {
  const [vf, setVf] = useState(false)
  const { scrollYProgress } = useScroll()
  const use3D = useMemo(() => canGL() && !lowEnd(), [])
  const spot = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const m = (e: MouseEvent) => spot.current && (spot.current.style.background = `radial-gradient(500px at ${e.clientX}px ${e.clientY}px,rgba(225,29,46,.10),transparent 70%)`)
    addEventListener('mousemove', m); return () => removeEventListener('mousemove', m)
  }, [])

  useEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.scene').forEach(s => {
        // lens-iris reveal into each scene
        gsap.fromTo(s, { clipPath: 'circle(10% at 50% 50%)' }, { clipPath: 'circle(80% at 50% 50%)', ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top 20%', scrub: true } })
        gsap.fromTo(s.querySelector('video, .fallback'), { scale: 1.25, filter: 'blur(8px)' }, { scale: 1, filter: 'blur(0px)', ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'center center', scrub: true } })
        gsap.from(s.querySelector('.copy'), { y: 60, opacity: 0, scrollTrigger: { trigger: s, start: 'top 40%', end: 'center center', scrub: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={root}>
      <Cursor /><div className="grain" aria-hidden />
      <div ref={spot} className="pointer-events-none fixed inset-0 z-40" aria-hidden />
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed left-0 top-0 z-50 h-0.5 w-full origin-left bg-rec" />

      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 mix-blend-difference md:px-16">
        <a href="#top" className="font-display text-2xl tracking-widest">{BRAND.name}</a>
        <nav className="hidden gap-8 text-sm md:flex">
          <a href="#wedding">Weddings</a><a href="#drone">Drone</a><a href="#portfolio">Portfolio</a><a href="#book">Book</a>
          <a href={BRAND.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </nav>
        <Magnetic href={BRAND.whatsapp} className="bg-rec px-4 py-2 text-sm">Book on WhatsApp</Magnetic>
      </header>

      <section id="top" className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,#2a0508,#000_65%)]" />
        <div className="absolute inset-0 md:left-1/4">
          {use3D ? <Suspense fallback={null}><Camera3D onOpen={() => setVf(true)} /></Suspense>
            : <button onClick={() => setVf(true)} className="m-auto flex h-full items-center justify-center font-display text-[18vw] text-white/10">REC</button>}
        </div>
        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-6 pb-20 md:px-16">
          <p className="mb-2 text-sm text-white/60">{BRAND.location}</p>
          <h1 className="font-display text-[22vw] leading-[0.8] md:text-[14vw]">{BRAND.name}</h1>
          <p className="mt-4 font-display text-3xl tracking-widest text-rec md:text-5xl">{BRAND.tagline}</p>
          <p className="pointer-events-auto mt-6 text-sm text-white/60">Tap the camera to look through the viewfinder.</p>
        </div>
      </section>

      {SCENES.map((s, i) => (
        <section key={s.id} id={s.id} className="scene relative h-screen overflow-hidden bg-black">
          <Vid src={s.src} slow className="absolute inset-0 h-full w-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
          {i % 2 === 0 && <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,120,60,.15)_50%,transparent_70%)] mix-blend-screen" aria-hidden />}
          <div className="copy absolute bottom-16 left-6 max-w-xl md:left-16">
            <h2 className="font-display text-7xl md:text-9xl">{s.title}</h2>
            <p className="mt-3 text-lg text-white/80">{s.copy}</p>
          </div>
        </section>
      ))}

      <Portfolio />

      <section id="book" className="px-6 py-32 text-center md:px-16">
        <h2 className="font-display text-6xl md:text-9xl">Let's shoot your story</h2>
        <p className="mx-auto mt-4 max-w-md text-white/70">Message us with your date and location. We reply on WhatsApp.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Magnetic href={BRAND.whatsapp} className="bg-rec px-8 py-4 text-lg">WhatsApp {BRAND.phone}</Magnetic>
          <Magnetic href={BRAND.instagram} className="border border-white/40 px-8 py-4 text-lg">Instagram {BRAND.handle}</Magnetic>
        </div>
        <p className="mt-20 text-sm text-white/40">{BRAND.name} · {BRAND.location}</p>
      </section>
      <AnimatePresence>{vf && <Viewfinder onClose={() => setVf(false)} />}</AnimatePresence>
    </div>
  )
}
