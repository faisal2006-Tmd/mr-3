import { useEffect, useRef } from 'react'
export default function Cursor() {
  const r = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0
    const m = (e: MouseEvent) => { x = e.clientX; y = e.clientY }
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; r.current && (r.current.style.transform = `translate(${cx}px,${cy}px)`); raf = requestAnimationFrame(loop) }
    addEventListener('mousemove', m); loop(); return () => { removeEventListener('mousemove', m); cancelAnimationFrame(raf) }
  }, [])
  return <div ref={r} className="pointer-events-none fixed left-0 top-0 z-[70] hidden [@media(pointer:fine)]:block" aria-hidden>
    <div className="-ml-5 -mt-5 h-10 w-10 border border-white/70 [clip-path:polygon(0_0,30%_0,30%_6%,6%_6%,6%_30%,0_30%,0_0,100%_0,100%_30%,94%_30%,94%_6%,70%_6%,70%_0,100%_100%,70%_100%,70%_94%,94%_94%,94%_70%,100%_70%,0_100%,0_70%,6%_70%,6%_94%,30%_94%,30%_100%)]" />
    <i className="absolute -left-0.5 -top-0.5 h-1 w-1 rounded-full bg-rec" /></div>
}
