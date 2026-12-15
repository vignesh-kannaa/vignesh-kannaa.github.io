import { useEffect, useState } from 'react'
import { currentRole, heroPhrases, stats } from '../data/profile'
import { CountUp, prefersReducedMotion, Reveal } from '../lib'
import { SocialLinks } from './Icons'

function useTyped(words: string[]) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (prefersReducedMotion()) return
    let wi = 0
    let ci = words[0].length
    let deleting = true
    let timer: number
    const tick = () => {
      const w = words[wi]
      ci += deleting ? -1 : 1
      setText(w.slice(0, ci))
      if (!deleting && ci === w.length) {
        deleting = true
        timer = window.setTimeout(tick, 1800)
        return
      }
      if (deleting && ci === 0) {
        deleting = false
        wi = (wi + 1) % words.length
      }
      timer = window.setTimeout(tick, deleting ? 35 : 70)
    }
    timer = window.setTimeout(tick, 2200)
    return () => window.clearTimeout(timer)
  }, [words])
  return text
}

export default function Hero() {
  const typed = useTyped(heroPhrases)
  return (
    <header className="hero" id="top">
      <div className="grid-bg" />
      <div className="glow" />
      <div className="wrap hero-inner">
        <span className="status">
          <span className="dot" />
          {currentRole}
        </span>
        <h1 className="name">Vignesh Kannaa</h1>
        <p className="role">
          <b>Software Engineer</b> who{' '}
          <span className="typed" aria-hidden="true">{typed}</span>
          <span className="sr-only">ships production-grade software and understands AI deeply</span>
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#work">See my work →</a>
          <a className="btn btn-ghost" href="#contact">Get in touch</a>
          <SocialLinks />
        </div>

        <div className="stats">
          {stats.map((s) => (
            <Reveal className="stat" key={s.label}>
              <div className="num">
                {'value' in s && s.value !== undefined ? <><CountUp to={s.value} /><em>{s.suffix}</em></> : <>{s.text}<em>{s.accent}</em></>}
              </div>
              <div className="lbl">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </header>
  )
}
