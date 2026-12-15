import { useEffect, useRef, useState, type ReactNode } from 'react'

declare global {
  interface Window {
    goatcounter?: { count: (opts: { path: string; title?: string; event?: boolean }) => void }
  }
}

/** Sends a custom event to GoatCounter (e.g. CV downloads). No-op if blocked. */
export function track(path: string, title?: string) {
  window.goatcounter?.count({ path, title: title ?? path, event: true })
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Fades children in the first time they scroll into view. */
export function Reveal({ children, className = '', hidden }: { children: ReactNode; className?: string; hidden?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true)
        io.disconnect()
      }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} hidden={hidden} className={`reveal ${shown ? 'in' : ''} ${className}`}>
      {children}
    </div>
  )
}

/** Renders **bold** segments in data strings. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : <span key={i}>{part}</span>,
      )}
    </>
  )
}

/** Counts up from 0 to `to` once visible. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(prefersReducedMotion() ? to : 0)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      let v = 0
      const step = () => {
        v = Math.min(to, v + Math.max(1, Math.ceil(to / 30)))
        setValue(v)
        if (v < to) requestAnimationFrame(step)
      }
      step()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{value}</span>
}
