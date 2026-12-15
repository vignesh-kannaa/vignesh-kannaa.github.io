import { useState } from 'react'
import { categories, education, experience, links, navbot, photo, projects, skillGroups, type Category } from '../data/profile'
import { Reveal, Rich, track } from '../lib'
import { SocialLinks } from './Icons'

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <div className="eyebrow">// {eyebrow}</div>
      <h2>{title}</h2>
    </>
  )
}

export function About() {
  return (
    <section id="about">
      <Reveal className="wrap about">
        <div>
          <Heading eyebrow="about" title="Solid engineering. Real AI understanding." />
          <p>
            I'm a software engineer with <b>7+ years</b> building production systems in fintech and e-commerce,
            currently at <b>Goldman Sachs</b>. I care about clean design, reliable services and code other engineers
            enjoy working in.
          </p>
          <p>
            I also hold an <b>MSc in Artificial Intelligence</b> and have built LLM, NLP, computer-vision and
            mixed-reality projects end to end. That means I can do more than call a model API: I understand how AI
            works, where it fails, and how to turn it into dependable software.
          </p>
        </div>
        <div className="photo">
          <img src={photo} alt="Vignesh Kannaa" width={700} height={836} loading="lazy" />
        </div>
      </Reveal>
    </section>
  )
}

export function Featured() {
  return (
    <section id="work">
      <div className="wrap">
        <Heading eyebrow="featured work" title={navbot.title} />
        <Reveal className="case">
          <div>
            <span className="chip">{navbot.kicker}</span>
            <h3>{navbot.headline}</h3>
            <p>{navbot.summary}</p>
            <ul>
              {navbot.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="hero-cta case-cta">
              <a className="btn btn-primary" href={navbot.code} target="_blank" rel="noreferrer">View code ↗</a>
            </div>
          </div>
          <div>
            <div className="case-media">
              <img src={navbot.media} alt="LUNA, the NavBot virtual agent, guiding a user down a corridor" loading="lazy" width={800} height={450} />
            </div>
            <div className="pipeline" aria-label="NavBot architecture">
              {[
                ['1', 'User speaks', 'Azure speech-to-text'],
                ['2', 'GPT-3.5 on Azure', 'Unity pathfinding'],
                ['3', 'LUNA speaks & guides', 'HoloLens'],
              ].map(([n, a, b]) => (
                <div className="row" key={n}>
                  <span className="step">{n}</span>
                  <span className={`node ${n === '2' ? 'hl' : ''}`}>{a}</span>
                  <span className="arrow" />
                  <span className={`node ${n !== '3' ? 'hl' : ''}`}>{b}</span>
                </div>
              ))}
              <div className="chips">
                {navbot.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <Heading eyebrow="experience" title="Where I've worked" />
        <div className="timeline">
          {experience.map((j) => (
            <Reveal className="job" key={j.company}>
              <div className="job-head">
                <div className="job-title">
                  <img src={j.logo} alt="" width={44} height={44} loading="lazy" />
                  <div>
                    <h3>{j.role}</h3>
                    <div className="co">{j.company}</div>
                  </div>
                </div>
                <div className="when">{j.when}</div>
              </div>
              <ul>{j.highlights.map((h) => <li key={h}><Rich text={h} /></li>)}</ul>
              {j.more && (
                <details className="more">
                  <summary>Show {j.more.length} more</summary>
                  <ul>{j.more.map((h) => <li key={h}><Rich text={h} /></li>)}</ul>
                </details>
              )}
              <div className="chips">{j.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </Reveal>
          ))}
        </div>

        <h3 className="subhead">Education</h3>
        <div className="edu">
          {education.map((e) => (
            <Reveal className="edu-card" key={e.school}>
              <img src={e.logo} alt="" width={44} height={44} loading="lazy" />
              <div>
                <b>{e.degree}</b>
                <span>{e.school} · {e.place}</span>
              </div>
              <span className="when">{e.year}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  return (
    <section id="projects">
      <div className="wrap">
        <Heading eyebrow="side projects" title="Things I've built" />
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button key={c.id} className={filter === c.id ? 'on' : ''} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="projects">
          {projects.map((p) => (
            <Reveal className="proj" key={p.title} hidden={filter !== 'all' && p.cat !== filter}>
              <div className="thumb"><img src={p.image} alt={`${p.title} preview`} loading="lazy" /></div>
              <div className="body">
                <span className="cat">{p.label}</span>
                <h4>{p.title}</h4>
                <p>{p.summary}</p>
                <div className="chips">{p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                <div className="actions">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
                  <a href={p.code} target="_blank" rel="noreferrer">Code ↗</a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Heading eyebrow="toolkit" title="Skills, grouped by what I actually use" />
        <div className="skills">
          {skillGroups.map((g) => (
            <Reveal className={`skill-group ${g.primary ? 'primary' : ''}`} key={g.title}>
              <h4>{g.title}</h4>
              <small>{g.note}</small>
              <div className="chips">{g.items.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      track('email-copied', 'Email copied')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }
  return (
    <section id="contact">
      <div className="wrap">
        <Reveal className="contact">
          <div className="eyebrow">// contact</div>
          <h2>Let's build something great.</h2>
          <p>Open to software engineering and applied-AI roles. The fastest way to reach me is email.</p>
          <div className="email-pill">
            <a href={`mailto:${links.email}`}>{links.email}</a>
            <button onClick={copy}>{copied ? 'Copied ✓' : 'Copy'}</button>
          </div>
          <SocialLinks className="socials center" />
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} Vignesh Kannaa · <a href={links.source} target="_blank" rel="noreferrer">Built with React &amp; Vite</a>
    </footer>
  )
}
