import { useEffect, useRef, useState } from 'react'
export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export default function Vid({ src, className = '', slow = false, controls = false, autoPlay = true }:
  { src: string; className?: string; slow?: boolean; controls?: boolean; autoPlay?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [bad, setBad] = useState(false)
  useEffect(() => { if (ref.current && slow) ref.current.playbackRate = 0.6 }, [slow])
  if (bad) return <div className={`${className} bg-[radial-gradient(circle_at_30%_30%,#4a0a10,#000_70%)]`} aria-hidden />
  return <video ref={ref} src={src} className={className} muted loop playsInline controls={controls}
    autoPlay={autoPlay && !reduced()} preload="metadata" onError={() => setBad(true)} />
}
