import { useEffect, useRef } from 'react'
import { Users, BookOpen, Star, Video, Calendar } from 'lucide-react'
import SectionLabel from './SectionLabel'
import { COURSES, TEACH_STATS } from '../data'

const STAT_ICONS = [Users, BookOpen, Star, Video]

export default function Teaching() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) =>
            setTimeout(() => el.classList.add('visible'), i * 90))
      })
    }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="teaching" ref={ref} className="py-24" style={{ background: 'var(--bg2)' }}>
      <div className="max-w-5xl mx-auto px-7">
        <SectionLabel number="05" label="Teaching" />

        {/* Intro */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-10">
          <h2 className="font-display font-extrabold tracking-tight text-4xl md:text-5xl leading-tight reveal">
            Sharing <span className="grad-text">Knowledge</span><br />at Scale
          </h2>
          <div>
            <p className="text-sm leading-relaxed mb-3 reveal" style={{ color: 'var(--txt2)' }}>
              Beyond client work, I invest in the developer community. Teaching sharpens my own thinking — explaining complex concepts forces clarity.
            </p>
            <p className="text-sm leading-relaxed reveal" style={{ color: 'var(--txt2)' }}>
              Udemy courses, live mentorship, and YouTube tutorials have helped 200+ developers build and ship their first real product.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {TEACH_STATS.map(({ value, label }, i) => {
            const Icon = STAT_ICONS[i]
            return (
              <div key={label} className="glass-card p-4 text-center reveal">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-2"
                  style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.15)' }}>
                  <Icon size={15} style={{ color: 'var(--accent2)' }} />
                </div>
                <div className="font-display font-extrabold text-2xl" style={{ color: 'var(--accent2)' }}>{value}</div>
                <div className="font-mono text-[9px] uppercase tracking-wider mt-1" style={{ color: 'var(--txt3)' }}>{label}</div>
              </div>
            )
          })}
        </div>

        {/* Courses */}
        <div className="grid md:grid-cols-3 gap-4 mb-5">
          {COURSES.map((c, i) => (
            <div key={c.title} className="glass-card p-5 flex flex-col reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              {/* Color bar */}
              <div className="h-0.5 -mx-5 mb-4 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${c.color}99, ${c.color}22)` }} />

              <span
                className="self-start px-2.5 py-1 text-[9px] font-mono border rounded-md mb-3"
                style={{ color: c.color, borderColor: `${c.color}44`, background: `${c.color}11` }}
              >
                {c.platform}
              </span>

              <div className="font-display font-bold text-sm leading-snug mb-2" style={{ color: 'var(--txt)' }}>{c.title}</div>
              <p className="text-xs leading-relaxed flex-1 mb-3" style={{ color: 'var(--txt2)' }}>{c.desc}</p>
              <div className="mb-3">{c.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}</div>

              <div className="flex justify-between items-center pt-3 font-mono text-[10px]"
                style={{ borderTop: '1px solid var(--border)', color: 'var(--txt3)' }}>
                <span>{c.students}</span>
                {c.rating && <span>⭐ {c.rating}</span>}
                <a href={c.url} style={{ color: 'var(--accent2)' }}>{c.duration} →</a>
              </div>
            </div>
          ))}
        </div>

        {/* Mentorship CTA */}
        <div
          className="glass-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 reveal"
          style={{ borderColor: 'var(--border2)' }}
        >
          <div>
            <div className="font-display font-bold text-xl mb-1" style={{ color: 'var(--txt)' }}>1-on-1 Mentorship</div>
            <p className="text-xs" style={{ color: 'var(--txt2)' }}>Code reviews, career guidance, and project mentorship for junior developers.</p>
          </div>
          <a href="#contact" className="btn-outline flex-shrink-0 text-xs py-2.5 px-6">
            <Calendar size={13} /> Book a Session
          </a>
        </div>
      </div>
    </section>
  )
}
