import { useRef, ReactNode } from 'react'
export default function Magnetic({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const r = useRef<HTMLAnchorElement>(null)
  const move = (e: React.MouseEvent) => { const b = r.current!.getBoundingClientRect(); r.current!.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.3}px,${(e.clientY - b.top - b.height / 2) * 0.4}px)` }
  return <a ref={r} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" onMouseMove={move} onMouseLeave={() => (r.current!.style.transform = '')} className={`inline-block transition-transform duration-200 ${className}`}>{children}</a>
}
