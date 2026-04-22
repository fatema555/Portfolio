import { useEffect, useRef, useState } from 'react'
import { Mail, Copy, Check, Send, Github, Linkedin, Twitter, MessageCircle, Search, BookOpen } from 'lucide-react'
import SectionLabel from './SectionLabel'
import { PERSON, CONTACT_OFFERS } from '../data'

const OFFER_ICONS = [MessageCircle, Search, BookOpen]

export default function Contact() {
  const ref   = useRef<HTMLElement>(null)
  const [copied,  setCopied]  = useState(false)
  const [sending, setSending] = useState(false)
  const [sent,    setSent]    = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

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

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSON.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    setSending(true)
    await new Promise(r => setTimeout(r, 1700))
    setSending(false); setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 3500)
  }

  return (
    <section id="contact" ref={ref} className="py-24" style={{ background: 'var(--bg)' }}>
      <div className="max-w-5xl mx-auto px-7">
        <SectionLabel number="06" label="Contact" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <h2 className="font-display font-extrabold tracking-tight text-4xl md:text-5xl leading-tight mb-4 reveal">
              Let's Build<br /><span className="grad-text">Something</span><br />Together
            </h2>
            <p className="text-sm leading-relaxed mb-6 reveal" style={{ color: 'var(--txt2)' }}>
              Whether you need a full-stack engineer, want AI integration, or need mentorship — I'm here. Let's talk.
            </p>

            {/* Email card */}
            <div className="glass-card p-4 flex items-center justify-between gap-3 mb-4 reveal">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}>
                  <Mail size={15} style={{ color: 'var(--accent2)' }} />
                </div>
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-wider" style={{ color: 'var(--txt3)' }}>Email</div>
                  <div className="text-sm font-medium" style={{ color: 'var(--txt)' }}>{PERSON.email}</div>
                </div>
              </div>
              <button
                onClick={copyEmail}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[9px] transition-all duration-200"
                style={{ border: '1px solid var(--border2)', color: copied ? '#86EFAC' : 'var(--accent2)', background: 'transparent', borderColor: copied ? 'rgba(34,197,94,0.4)' : 'var(--border2)' }}
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {/* Offer items */}
            <div className="space-y-2 mb-6">
              {CONTACT_OFFERS.map(({ title, sub }, i) => {
                const Icon = OFFER_ICONS[i]
                return (
                  <div key={title} className="flex items-center gap-3 p-3 rounded-xl reveal"
                    style={{ border: '1px solid var(--border)', transition: 'all 0.3s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border2)'; (e.currentTarget as HTMLElement).style.background = 'var(--glow)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.background = 'transparent' }}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.12)' }}>
                      <Icon size={12} style={{ color: 'var(--accent2)' }} />
                    </div>
                    <div>
                      <span className="text-xs font-medium" style={{ color: 'var(--txt)' }}>{title}</span>
                      <span className="text-xs ml-2" style={{ color: 'var(--txt3)' }}>{sub}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Socials */}
            <div className="flex gap-2 reveal">
              {[
                { icon: Github,   href: PERSON.github,   label: 'GitHub'   },
                { icon: Linkedin, href: PERSON.linkedin,  label: 'LinkedIn' },
                { icon: Twitter,  href: PERSON.twitter,   label: 'Twitter'  },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                  style={{ border: '1px solid var(--border)', color: 'var(--txt3)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--accent2)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.background = 'var(--glow)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--txt3)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.background = 'transparent' }}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="glass-card p-7 reveal">
            <h3 className="font-display font-bold text-lg mb-5" style={{ color: 'var(--txt)' }}>Send a Message</h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[9px] uppercase tracking-wider mb-1.5" style={{ color: 'var(--txt3)' }}>Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" className="form-input" />
              </div>
              <div>
                <label className="block font-mono text-[9px] uppercase tracking-wider mb-1.5" style={{ color: 'var(--txt3)' }}>Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" className="form-input" />
              </div>
            </div>

            <label className="block font-mono text-[9px] uppercase tracking-wider mb-1.5" style={{ color: 'var(--txt3)' }}>Subject</label>
            <select name="subject" value={form.subject} onChange={handleChange} className="form-input">
              <option value="">Select a topic</option>
              <option>Freelance Project</option>
              <option>AI Integration</option>
              <option>Mentorship</option>
              <option>Course Inquiry</option>
              <option>Other</option>
            </select>

            <label className="block font-mono text-[9px] uppercase tracking-wider mb-1.5" style={{ color: 'var(--txt3)' }}>Message</label>
            <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell me about your project…" className="form-input resize-none" />

            <button
              onClick={handleSubmit}
              disabled={sending || sent}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-mono text-[10px] uppercase tracking-wider text-white transition-all duration-300"
              style={{
                background: sent ? 'linear-gradient(135deg, #16a34a, #15803d)' : 'linear-gradient(135deg, var(--accent), #1D4ED8)',
                opacity: sending ? 0.6 : 1,
                cursor: sending || sent ? 'not-allowed' : 'pointer',
              }}
            >
              {sent ? (
                <><Check size={14} /> Message Sent!</>
              ) : sending ? (
                <><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending…</>
              ) : (
                <><Send size={14} /> Send Message</>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
