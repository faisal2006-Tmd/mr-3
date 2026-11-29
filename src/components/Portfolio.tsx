import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CATEGORIES, PROJECTS, Cat } from '../data'
import Vid from './Vid'
export default function Portfolio() {
  const [cat, setCat] = useState<Cat>('Weddings'), [open, setOpen] = useState<string | null>(null)
  const list = PROJECTS.filter(p => p.cat === cat)
  return (
    <section id="portfolio" className="relative px-6 py-28 md:px-16">
      <h2 className="font-display text-6xl md:text-8xl">Timeline</h2>
      <div className="mt-8 flex flex-wrap gap-2 border-b border-white/15 pb-4" role="tablist">
        {CATEGORIES.map(c => <button key={c} role="tab" aria-selected={c === cat} onClick={() => setCat(c)} className={`px-4 py-2 text-sm transition ${c === cat ? 'bg-rec text-white' : 'text-white/60 hover:text-white'}`}>{c}</button>)}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {list.length === 0 && <p className="text-white/50">Clips for this category are coming soon.</p>}
        {list.map(p => (
          <button key={p.title} onClick={() => setOpen(p.src)} className="group relative aspect-video overflow-hidden bg-neutral-900 text-left"
            onMouseEnter={e => e.currentTarget.querySelector('video')?.play().catch(() => {})} onMouseLeave={e => e.currentTarget.querySelector('video')?.pause()}>
            <Vid src={p.src} autoPlay={false} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent p-5 font-display text-3xl">{p.title}</span>
          </button>))}
      </div>
      <AnimatePresence>{open && (
        <motion.div className="fixed inset-0 z-50 bg-black" initial={{ clipPath: 'circle(0% at 50% 50%)' }} animate={{ clipPath: 'circle(100% at 50% 50%)' }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <Vid src={open} controls className="h-full w-full object-contain" />
          <button onClick={() => setOpen(null)} className="absolute right-6 top-6 bg-black/60 px-4 py-2 text-sm">Close</button>
        </motion.div>)}</AnimatePresence>
    </section>)
}
