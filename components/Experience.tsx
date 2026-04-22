import { useEffect, useRef } from 'react'
import { Calendar, MapPin } from 'lucide-react'
import SectionLabel from './SectionLabel'
import { EXPERIENCES } from '../data'

const TYPE_STYLE: Record<string, { bg: string; color: string; border: string }> = {
  'Freelance': { bg: 'rgba(59,130,246,0.08)',  color: '#93C5FD', border: 'rgba(59,130,246,0.22)' },
  'Contract':  { bg: 'rgba(52,211,153,0.08)',  color: '#86EFAC', border: 'rgba(52,211,153,0.22)' },
  'Full-time': { bg: 'rgba(251,191,36,0.08)',  color: '#FDE68A', border: 'rgba(251,191,36,0.22)' },
}

export default function Experience() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) =>
            setTimeout(() => el.classList.add('visible'), i * 120))
      })
    }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="experience" ref={ref} className="py-24" style={{ background: 'var(--bg)' }}>
      <div className="max-w-5xl mx-auto px-7">
        <SectionLabel number="04" label="Experience" />
        <h2 className="font-display font-extrabold tracking-tight text-4xl md:text-5xl mb-10 reveal">
          Career <span className="grad-text">Timeline</span>
        </h2>

        {/* Timeline */}
        <div className="relative pl-10">
          {/* Vertical line */}
          <div className="absolute left-3 top-2 bottom-2 w-px"
            style={{ background: 'linear-gradient(to bottom, var(--accent), rgba(59,130,246,0.08))' }} />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, i) => {
              const ts = TYPE_STYLE[exp.type] ?? TYPE_STYLE['Freelance']
              return (
                <div key={exp.company} className="relative reveal" style={{ transitionDelay: `${i * 110}ms` }}>
                  {/* Dot */}
                  <div
                    className="absolute -left-[29px] top-6 w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ border: `2px solid ${exp.color}`, background: 'var(--bg)' }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: exp.color }} />
                  </div>

                  <div className="glass-card p-6">
                    {/* Header */}
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-3">
                      <div>
                        <div className="font-display font-bold text-lg" style={{ color: 'var(--txt)' }}>{exp.role}</div>
                        <div className="text-sm font-medium" style={{ color: exp.color }}>{exp.company}</div>
                      </div>
                      <span
                        className="px-2.5 py-1 text-[9px] font-mono rounded-lg border"
                        style={{ background: ts.bg, color: ts.color, borderColor: ts.border }}
                      >
                        {exp.type}
                      </span>
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-4 mb-3">
                      <span className="flex items-center gap-1.5 font-mono text-[10px]" style={{ color: 'var(--txt3)' }}>
                        <Calendar size={10} /> {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5 font-mono text-[10px]" style={{ color: 'var(--txt3)' }}>
                        <MapPin size={10} /> {exp.location}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--txt2)' }}>{exp.description}</p>

                    <ul className="space-y-1.5 mb-4">
                      {exp.achievements.map(a => (
                        <li key={a} className="flex items-start gap-2 text-xs" style={{ color: 'var(--txt2)' }}>
                          <span className="flex-shrink-0 w-1 h-1 rounded-full mt-1.5" style={{ background: 'var(--accent2)' }} />
                          {a}
                        </li>
                      ))}
                    </ul>

                    <div>{exp.stack.map(s => <span key={s} className="skill-tag">{s}</span>)}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
