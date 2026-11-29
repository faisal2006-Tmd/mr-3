import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
const pad = (n: number) => String(n).padStart(2, '0')
export default function Viewfinder({ onClose }: { onClose: () => void }) {
  const [s, setS] = useState(0)
  useEffect(() => { const i = setInterval(() => setS(x => x + 1), 1000); const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => { clearInterval(i); removeEventListener('keydown', k) } }, [onClose])
  return (
    <motion.div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm font-body text-white/90" initial={{ opacity: 0, scale: 1.2 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.2 }} onClick={onClose} role="dialog" aria-label="Camera viewfinder">
      <div className="absolute inset-[6%] border border-white/25">
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-25">{Array.from({ length: 9 }).map((_, i) => <div key={i} className="border border-white/30" />)}</div>
      </div>
      <div className="absolute left-[9%] top-[10%] flex items-center gap-3 text-xl tracking-widest"><span className="blink h-3.5 w-3.5 rounded-full bg-rec" />REC <span className="tabular-nums">00:{pad(Math.floor(s / 60))}:{pad(s % 60)}</span></div>
      <div className="absolute right-[9%] top-[10%] flex items-center gap-2 text-sm"><span className="relative h-3 w-6 border border-white/80"><i className="absolute inset-0.5 w-3/4 bg-white/80" /></span>78%</div>
      <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2" style={{ animation: 'track 5s ease-in-out infinite' }}>
        <div className="h-full w-full border-2 border-emerald-400/90" /><span className="absolute -bottom-6 left-0 text-xs text-emerald-300">AF-C · 3.2 m</span>
      </div>
      <div className="absolute bottom-[10%] left-[9%] right-[9%] flex justify-between text-sm tracking-wider"><span>ISO 800</span><span>24 FPS</span><span>f/2.8</span><span>1/50</span><span>5600K</span></div>
      <p className="absolute bottom-[3%] w-full text-center text-xs text-white/50">Tap anywhere or press Esc to exit</p>
    </motion.div>
  )
}
