import { Heart } from 'lucide-react'
import { PERSON } from '../data'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '28px 0', background: 'var(--bg2)' }}>
      <div className="max-w-5xl mx-auto px-7 flex flex-wrap items-center justify-between gap-4">
        <div className="shimmer-text font-display font-extrabold text-lg">
          {PERSON.initials}
          <span className="font-body text-sm ml-1" style={{ color: 'var(--txt3)', WebkitTextFillColor: 'var(--txt3)' }}>
            .dev
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px]" style={{ color: 'var(--txt3)' }}>
          Built with <Heart size={11} style={{ color: 'var(--accent)' }} /> Next.js · Tailwind · TypeScript
        </div>
        <div className="font-mono text-[10px]" style={{ color: 'var(--txt3)' }}>
          © {new Date().getFullYear()} {PERSON.firstName} {PERSON.lastName}
        </div>
      </div>
    </footer>
  )
}
