import { useEffect, useRef } from 'react'
import { Github, ExternalLink, Sparkles } from 'lucide-react'
import SectionLabel from './SectionLabel'
import { PROJECTS, BadgeType } from '../data'

const BADGE_STYLES: Record<BadgeType, string> = {
  'AI-Powered': 'rgba(167,139,250,0.08) / #C4B5FD / rgba(167,139,250,0.22)',
  'Production':  'rgba(34,197,94,0.08)  / #86EFAC / rgba(34,197,94,0.22)',
  'Live Product':'rgba(59,130,246,0.1)  / #93C5FD / rgba(59,130,246,0.25)',
  'Open Source': 'rgba(34,211,238,0.08) / #67E8F9 / rgba(34,211,238,0.22)',
  'Portfolio':   'rgba(148,163,184,0.06)/ #CBD5E1 / rgba(148,163,184,0.2)',
  'Client':      'rgba(251,146,60,0.08) / #FDC3A0 / rgba(251,146,60,0.2)',
}

function getBadgeStyle(badge: BadgeType) {
  const parts = BADGE_STYLES[badge].split(' / ')
  return { background: parts[0], color: parts[1], borderColor: parts[2] }
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) =>
            setTimeout(() => el.classList.add('visible'), i * 90))
      })
    }, { threshold: 0.04 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const featured = PROJECTS.filter(p => p.featured)
  const others   = PROJECTS.filter(p => !p.featured)

  return (
    <section id="projects" ref={ref} className="py-24" style={{ background: 'var(--bg2)' }}>
      <div className="max-w-5xl mx-auto px-7">
        <SectionLabel number="03" label="Projects" />

        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <h2 className="font-display font-extrabold tracking-tight text-4xl md:text-5xl reveal">
            Featured <span className="grad-text">Work</span>
          </h2>
          <a
            href="https://github.com"
            target="_blank" rel="noreferrer"
            className="font-mono text-[10px] uppercase tracking-wider reveal"
            style={{ color: 'var(--accent2)', borderBottom: '1px solid var(--border2)', paddingBottom: '2px' }}
          >
            View All on GitHub →
          </a>
        </div>

        {/* Featured */}
        <div className="grid lg:grid-cols-3 gap-4 mb-4">
          {featured.map((p, i) => (
            <div key={p.id} className="glass-card p-5 flex flex-col reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              {/* Top bar */}
              <div className="h-0.5 -mx-5 mb-4 rounded-t-2xl"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--cyan))' }} />

              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="font-mono text-[9px] tracking-widest" style={{ color: 'var(--txt3)' }}>{p.id}</div>
                  <div className="font-display font-bold text-base" style={{ color: 'var(--txt)' }}>{p.title}</div>
                  <div className="font-mono text-[10px]" style={{ color: 'var(--txt3)' }}>{p.subtitle}</div>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-mono border rounded-md flex-shrink-0" style={getBadgeStyle(p.badge)}>
                  {p.badge}
                </span>
              </div>

              <p className="text-xs leading-relaxed flex-1 mb-3" style={{ color: 'var(--txt2)' }}>{p.desc}</p>

              <div className="mb-3">
                {p.highlights.map(h => (
                  <span key={h} className="inline-flex items-center gap-1 text-[9px] font-mono mr-3" style={{ color: 'var(--accent3)' }}>
                    <Sparkles size={8} /> {h}
                  </span>
                ))}
              </div>

              <div className="mb-4">
                {p.stack.map(s => <span key={s} className="skill-tag">{s}</span>)}
              </div>

              <div className="flex gap-4 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                <a href={p.github} target="_blank" rel="noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[10px] transition-colors duration-200"
                  style={{ color: 'var(--txt3)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent2)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt3)')}>
                  <Github size={11} /> Code
                </a>
                <a href={p.live} target="_blank" rel="noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[10px] transition-colors duration-200"
                  style={{ color: 'var(--txt3)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent2)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt3)')}>
                  <ExternalLink size={11} /> Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Others */}
        <div className="grid md:grid-cols-3 gap-3">
          {others.map((p, i) => (
            <div key={p.id} className="glass-card p-4 reveal" style={{ transitionDelay: `${(i + 3) * 80}ms` }}>
              <div className="flex justify-between items-start mb-2">
                <div className="font-display font-bold text-sm" style={{ color: 'var(--txt)' }}>{p.title}</div>
                <span className="px-2 py-0.5 text-[9px] font-mono border rounded-md flex-shrink-0" style={getBadgeStyle(p.badge)}>
                  {p.badge}
                </span>
              </div>
              <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--txt2)' }}>
                {p.desc.slice(0, 100)}…
              </p>
              <div className="mb-3">
                {p.stack.slice(0, 3).map(s => <span key={s} className="skill-tag">{s}</span>)}
              </div>
              <div className="flex gap-4">
                <a href={p.github} className="flex items-center gap-1 font-mono text-[10px]" style={{ color: 'var(--txt3)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent2)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt3)')}>
                  <Github size={11} /> Code
                </a>
                <a href={p.live} className="flex items-center gap-1 font-mono text-[10px]" style={{ color: 'var(--txt3)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent2)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt3)')}>
                  <ExternalLink size={11} /> Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
