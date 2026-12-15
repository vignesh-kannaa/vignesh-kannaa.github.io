import { useEffect, useState } from 'react'
import { links } from '../data/profile'
import { track } from '../lib'
import { MoonIcon, SunIcon } from './Icons'

const sections = [
  ['about', 'About'],
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
] as const

type Theme = 'light' | 'dark'

export default function Nav() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1c1a28' : '#f6f4fb')
  }, [theme])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    localStorage.setItem('theme', next)
    setTheme(next)
  }

  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="logo" aria-label="Back to top">
          VK<span>.</span>
        </a>
        <div className="nav-right">
          <div className={`links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
                {label}
              </a>
            ))}
            <a className="btn btn-primary btn-sm" href={links.cv} target="_blank" rel="noreferrer" onClick={() => track('cv-download', 'CV opened (nav)')}>
              Résumé ↓
            </a>
          </div>
          <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button className="icon-btn menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </nav>
  )
}
