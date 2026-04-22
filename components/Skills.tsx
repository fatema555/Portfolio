import { useEffect, useRef } from 'react'
import SectionLabel from './SectionLabel'
import { SKILL_GROUPS, AI_TOOLS } from '../data'

export default function Skills() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) =>
            setTimeout(() => el.classList.add('visible'), i * 90))
      })
    }, { threshold: 0.06 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref} className="py-24" style={{ background: 'var(--bg)' }}>
      <div className="max-w-5xl mx-auto px-7">
        <SectionLabel number="02" label="Skills" />

        <h2 className="font-display font-extrabold tracking-tight text-4xl md:text-5xl mb-3 reveal">
          Tech <span className="grad-text">Arsenal</span>
        </h2>
        <p className="text-sm mb-8 reveal" style={{ color: 'var(--txt2)', maxWidth: '480px' }}>
          A full-spectrum toolbox — from database design to AI integration, deployed and production-tested.
        </p>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
          {SKILL_GROUPS.map(({ category, color, skills }) => (
            <div key={category} className="glass-card p-5 reveal">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-7 rounded-sm" style={{ background: color }} />
                <h3 className="font-display text-sm font-bold" style={{ color: 'var(--txt)' }}>{category}</h3>
              </div>
              <div>{skills.map(s => <span key={s} className="skill-tag">{s}</span>)}</div>
            </div>
          ))}
        </div>

        {/* AI Spotlight */}
        <div
          className="p-7 rounded-2xl relative overflow-hidden reveal"
          style={{ border: '1px solid rgba(59,130,246,0.18)', background: 'linear-gradient(135deg, rgba(59,130,246,0.05), rgba(34,211,238,0.03))' }}
        >
          <div className="absolute top-0 right-0 w-52 h-52 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)' }} />
          <span className="block font-mono text-[9px] tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--cyan)' }}>
            ✦ AI-Enhanced Workflow
          </span>
          <h3 className="font-display font-bold text-2xl mb-3" style={{ color: 'var(--txt)' }}>
            Vibe Coding with <span className="grad-text">AI Tools</span>
          </h3>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--txt2)', maxWidth: '580px' }}>
            Using Cursor IDE, Claude, GPT-4o, v0.dev, and GitHub Copilot not as shortcuts,
            but as force multipliers — building 3–5× faster while maintaining architectural clarity.
          </p>
          <div>
            {AI_TOOLS.map(t => (
              <span
                key={t}
                className="skill-tag"
                style={{ borderColor: 'rgba(59,130,246,0.28)', background: 'rgba(59,130,246,0.08)', color: 'var(--accent3)' }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
