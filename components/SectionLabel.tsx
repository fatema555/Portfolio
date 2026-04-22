interface Props { number: string; label: string }

export default function SectionLabel({ number, label }: Props) {
  return (
    <div className="flex items-center gap-3 mb-14 reveal">
      <span className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: 'var(--accent2)' }}>
        {number}
      </span>
      <div className="h-px w-11" style={{ background: 'linear-gradient(90deg, var(--accent), transparent)' }} />
      <span className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: 'var(--accent2)' }}>
        {label}
      </span>
    </div>
  )
}
