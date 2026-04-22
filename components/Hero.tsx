import { useEffect, useState } from 'react'
import { Github, Linkedin, Twitter, Play, MessageCircle, ArrowDown } from 'lucide-react'
import { PERSON, STATS, ROLES } from '../data'

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [roleIdx,   setRoleIdx]   = useState(0)
  const [charIdx,   setCharIdx]   = useState(0)
  const [deleting,  setDeleting]  = useState(false)

  // Typewriter
  useEffect(() => {
    const current = ROLES[roleIdx]
    let t: ReturnType<typeof setTimeout>
    if (!deleting && charIdx <= current.length) {
      t = setTimeout(() => { setDisplayed(current.slice(0, charIdx)); setCharIdx(c => c + 1) }, 68)
    } else if (!deleting && charIdx > current.length) {
      t = setTimeout(() => setDeleting(true), 1900)
    } else if (deleting && charIdx > 0) {
      t = setTimeout(() => { setDisplayed(current.slice(0, charIdx - 1)); setCharIdx(c => c - 1) }, 38)
    } else {
      setDeleting(false)
      setRoleIdx(i => (i + 1) % ROLES.length)
    }
    return () => clearTimeout(t)
  }, [charIdx, deleting, roleIdx])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20"
      style={{ background: 'var(--bg)' }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.5,
        }}
      />
      {/* Glow blobs */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full pointer-events-none animate-float"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-0 w-[380px] h-[380px] rounded-full pointer-events-none animate-float [animation-delay:4s]"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)' }} />

      <div className="max-w-5xl mx-auto px-7 w-full grid lg:grid-cols-2 gap-16 items-center">

        {/* ── LEFT COLUMN ── */}
        <div>
          {/* Available badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ border: '1px solid rgba(59,130,246,0.25)', background: 'rgba(59,130,246,0.05)' }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-[pulseDot_2s_ease_infinite]" />
            <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--txt2)' }}>
              {PERSON.available ? 'Available for Projects' : 'Currently Unavailable'}
            </span>
          </div>

          {/* Hello label */}
          <p className="font-mono text-xs tracking-[0.28em] uppercase mb-2"
            style={{ color: 'var(--accent2)', animationDelay: '0.2s' }}>
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="font-display font-extrabold tracking-tight leading-none mb-4"
            style={{ fontSize: 'clamp(44px, 7vw, 68px)' }}>
            <span style={{ color: 'var(--txt)' }}>{PERSON.firstName}</span>
            <br />
            <span className="grad-text">{PERSON.lastName}</span>
          </h1>

          {/* Typewriter */}
          <div className="font-mono mb-5" style={{ fontSize: '17px', color: 'var(--txt2)' }}>
            <span style={{ color: 'var(--accent2)' }}>&gt;&nbsp;</span>
            <span style={{ color: 'var(--txt)' }}>{displayed}</span>
            <span className="inline-block w-0.5 h-4 ml-0.5 animate-[blink_1s_step-end_infinite]"
              style={{ background: 'var(--accent2)', verticalAlign: 'middle' }} />
          </div>

          {/* Description */}
          <p className="mb-7 leading-relaxed text-sm" style={{ color: 'var(--txt2)', maxWidth: '460px' }}>
            {PERSON.description}
          </p>

          {/* Stats */}
          <div className="flex gap-9 mb-8">
            {STATS.map(s => (
              <div key={s.label}>
                <div className="font-display font-extrabold text-3xl" style={{ color: 'var(--accent2)' }}>
                  {s.value}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider mt-1" style={{ color: 'var(--txt3)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-6">
            <a href="#projects" className="btn-primary">
              <Play size={13} />
              View Work
            </a>
            <a href="#contact" className="btn-outline">
              <MessageCircle size={13} />
              Let's Talk
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-2">
            {[
              { icon: Github,   href: PERSON.github,   label: 'GitHub'   },
              { icon: Linkedin, href: PERSON.linkedin,  label: 'LinkedIn' },
              { icon: Twitter,  href: PERSON.twitter,   label: 'Twitter'  },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ border: '1px solid var(--border)', color: 'var(--txt3)' }}
                onMouseEnter={e => {
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--accent2)'
                  ;(e.currentTarget as HTMLElement).style.background = 'var(--glow)'
                }}
                onMouseLeave={e => {
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--txt3)'
                  ;(e.currentTarget as HTMLElement).style.background = 'transparent'
                }}
              >
                <Icon size={15} />
              </a>
            ))}
            <span className="font-mono text-xs ml-2" style={{ color: 'var(--txt3)' }}>
              {PERSON.handle}
            </span>
          </div>
        </div>

        {/* ── RIGHT COLUMN — Code card ── */}
        <div className="hidden lg:flex justify-end">
          <div className="relative">
            {/* Rotating rings */}
            <div className="absolute -inset-8 rounded-full border border-dashed animate-spin-slow pointer-events-none"
              style={{ borderColor: 'var(--border2)' }} />
            <div className="absolute -inset-14 rounded-full border border-dashed animate-spin-slow-rev pointer-events-none"
              style={{ borderColor: 'var(--border)', opacity: 0.5 }} />

            {/* Card */}
            <div
              className="relative w-[295px] rounded-2xl p-5 pb-14 font-mono text-xs leading-loose animate-float"
              style={{
                background: 'var(--bg2)',
                border: '1px solid var(--border2)',
                boxShadow: '0 32px 80px rgba(0,0,0,0.25)',
              }}
            >
              {/* Top gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--cyan), var(--accent2))' }} />

              {/* macOS dots */}
              <div className="flex gap-1.5 mb-3">
                {['#FF5F57','#FEBC2E','#28C840'].map(c => (
                  <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                ))}
              </div>

              {/* Code */}
              <span style={{ color: '#475569' }}>// engineer.config.ts</span><br />
              <span style={{ color: '#60A5FA' }}>const </span>
              <span style={{ color: '#34D399' }}>profile</span>
              <span style={{ color: 'var(--txt)' }}> = {'{'}</span><br />
              <span style={{ color: 'var(--txt)' }}>&nbsp;&nbsp;</span>
              <span style={{ color: '#FCD34D' }}>name</span>
              <span style={{ color: 'var(--txt)' }}>: </span>
              <span style={{ color: '#FDE68A' }}>"{PERSON.firstName} {PERSON.lastName}"</span>,<br />
              <span style={{ color: '#FCD34D' }}>&nbsp;&nbsp;stack</span>
              <span style={{ color: 'var(--txt)' }}>: [</span><br />
              <span style={{ color: '#FDE68A' }}>&nbsp;&nbsp;&nbsp;&nbsp;"MongoDB"</span>, <span style={{ color: '#FDE68A' }}>"Express"</span>,<br />
              <span style={{ color: '#FDE68A' }}>&nbsp;&nbsp;&nbsp;&nbsp;"React"</span>, <span style={{ color: '#FDE68A' }}>"Node.js"</span><br />
              <span style={{ color: 'var(--txt)' }}>&nbsp;&nbsp;],</span><br />
              <span style={{ color: '#FCD34D' }}>&nbsp;&nbsp;ai_tools</span>
              <span style={{ color: 'var(--txt)' }}>: [</span><br />
              <span style={{ color: '#FDE68A' }}>&nbsp;&nbsp;&nbsp;&nbsp;"Claude"</span>, <span style={{ color: '#FDE68A' }}>"GPT-4o"</span>,<br />
              <span style={{ color: '#FDE68A' }}>&nbsp;&nbsp;&nbsp;&nbsp;"Cursor"</span>, <span style={{ color: '#FDE68A' }}>"v0.dev"</span><br />
              <span style={{ color: 'var(--txt)' }}>&nbsp;&nbsp;],</span><br />
              <span style={{ color: '#FCD34D' }}>&nbsp;&nbsp;years</span>
              <span style={{ color: 'var(--txt)' }}>: </span>
              <span style={{ color: '#C4B5FD' }}>3</span>,<br />
              <span style={{ color: '#FCD34D' }}>&nbsp;&nbsp;available</span>
              <span style={{ color: 'var(--txt)' }}>: </span>
              <span style={{ color: '#34D399' }}>true</span><br />
              <span style={{ color: 'var(--txt)' }}>{'}'}</span>

              {/* Online badge */}
              <div
                className="absolute bottom-3 left-3 right-3 flex items-center gap-2 px-3 py-2 rounded-lg"
                style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-[pulseDot_2s_ease_infinite]" />
                <span className="text-[10px]" style={{ color: 'var(--accent3)' }}>
                  Open to new projects
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-bounce">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em]" style={{ color: 'var(--txt3)' }}>scroll</span>
        <ArrowDown size={14} style={{ color: 'var(--txt3)' }} />
      </div>
    </section>
  )
}
