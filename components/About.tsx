import { useEffect, useRef } from 'react'
import { Code2, Zap, Lightbulb, Users, Download } from 'lucide-react'
import SectionLabel from './SectionLabel'
import { ABOUT, PERSON } from '../data'

const TRAITS = [
  { icon: Code2,      title: 'MERN Stack Expert',     desc: 'MongoDB, Express, React, Node.js — full-stack apps from zero to production.' },
  { icon: Lightbulb,  title: 'AI-First Development',  desc: 'LLMs, prompt engineering, and vibe coding with Cursor, Claude, GPT-4o, v0.' },
  { icon: Zap,        title: 'Freelance Engineer',     desc: '3 years delivering high-quality software for clients globally.' },
  { icon: Users,      title: 'Tech Instructor',        desc: 'Teaching on Udemy, YouTube, and live cohorts — theory meets real-world shipping.' },
]

export default function About() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) =>
            setTimeout(() => el.classList.add('visible'), i * 110))
      })
    }, { threshold: 0.08 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} className="py-24" style={{ background: 'var(--bg2)' }}>
      <div className="max-w-5xl mx-auto px-7">
        <SectionLabel number="01" label="About" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <div>
            <h2 className="font-display font-extrabold tracking-tight leading-tight text-4xl md:text-5xl mb-5 reveal">
              Building at the<br />
              <span className="grad-text">intersection of</span><br />
              code &amp; AI
            </h2>
            <p className="text-sm leading-relaxed mb-4 reveal" style={{ color: 'var(--txt2)' }}>{ABOUT.bio1}</p>
            <p className="text-sm leading-relaxed mb-5 reveal" style={{ color: 'var(--txt2)' }}>
              I embrace <span style={{ color: 'var(--accent3)', fontWeight: 500 }}>vibe coding</span> — using Cursor, Claude, and v0 as force multipliers.{' '}
              {ABOUT.bio2.split('I embrace vibe coding')[1]}
            </p>
            <div className="mb-5 reveal">
              {ABOUT.stackTags.map(t => <span key={t} className="skill-tag">{t}</span>)}
            </div>
            <div className="reveal">
              <a href={PERSON.resumeUrl} download className="dl-link inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider"
                style={{ color: 'var(--accent2)', borderBottom: '1px solid var(--border2)', paddingBottom: '2px' }}>
                <Download size={11} /> Download Resume
              </a>
            </div>
          </div>

          {/* Trait cards */}
          <div className="space-y-3">
            {TRAITS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card p-4 flex gap-4 items-start reveal">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}>
                  <Icon size={16} style={{ color: 'var(--accent2)' }} />
                </div>
                <div>
                  <div className="font-display text-sm font-bold mb-1" style={{ color: 'var(--txt)' }}>{title}</div>
                  <div className="text-xs leading-relaxed" style={{ color: 'var(--txt2)' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
