import { motion } from 'framer-motion'

const roles = [
  {
    role: 'AVP, Product',
    company: 'Trolla',
    dates: 'Aug 2025 — Present',
    current: true,
    badge: '87%',
    badgeLabel: 'faster verification',
    bullets: [
      'Directed the ground-up rebuild of a legacy freight TMS, now processing ₹2.5–2.8 Cr in monthly GMV.',
      'Built an OCR-based document verification system with automated quality checks, cutting verification time ~87%.',
      'Built and lead a 6-person cross-functional team spanning engineering, data, and design; designed the company’s first data-driven operating rhythm.',
    ],
  },
  {
    role: 'Product Manager',
    company: 'Vahak',
    dates: 'Jun 2021 — Nov 2024',
    badge: '40%',
    badgeLabel: 'YoY growth',
    bullets: [
      'Owned product strategy for India’s largest B2B freight marketplace, 100K+ active users.',
      'Partnered with a data scientist to build a freight-rate prediction model and an automated matching algorithm.',
      'Drove GTM for AI-powered features, contributing to 40% YoY user growth; led a WCAG 2.1 redesign that cut churn 12% and lifted satisfaction 85%.',
    ],
  },
  {
    role: 'Product Manager, Contract',
    company: 'AweUX',
    dates: 'Dec 2024 — May 2025',
    badge: '400+',
    badgeLabel: 'leads / 60 days',
    bullets: [
      'Ran experimentation and conversion strategy for a B2B SaaS lead-gen platform — 400+ qualified leads in 60 days at 12% conversion.',
    ],
  },
]

export default function TrackRecord() {
  return (
    <section id="track-record" className="divider" aria-label="Track record">
      <div className="wrap">
        <span className="eyebrow">Track Record</span>
        <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.1rem)', margin: '0.9rem 0 3rem' }}>Where the numbers above came from</h2>

        <div style={{ position: 'relative', paddingLeft: '2.1rem' }}>
          <PipelineLine count={roles.length} />
          {roles.map((r, i) => (
            <Node key={r.company} data={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PipelineLine({ count }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: '5px',
        top: '0.5rem',
        bottom: '2.4rem',
        width: '2px',
        overflow: 'hidden',
      }}
    >
      <div
        className="flow-line"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(var(--accent-2) 50%, transparent 50%)',
          backgroundSize: '2px 16px',
          backgroundRepeat: 'repeat-y',
        }}
      />
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .flow-line { animation: flow 1s linear infinite; }
        }
        @keyframes flow { to { background-position: 0 16px; } }
      `}</style>
    </div>
  )
}

function Node({ data, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-15%' }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      style={{ position: 'relative', paddingBottom: '2.8rem' }}
    >
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-2.1rem',
          top: '0.35rem',
          width: '11px',
          height: '11px',
          borderRadius: '50%',
          background: data.current ? 'var(--accent)' : 'var(--fg-faint)',
          border: '2px solid var(--bg)',
          boxShadow: data.current
            ? '0 0 0 1px var(--accent), 0 0 0 6px color-mix(in srgb, var(--accent) 18%, transparent)'
            : '0 0 0 1px var(--border-strong)',
        }}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0 0.6em', marginBottom: '0.4rem' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.2rem' }}>{data.role}</span>
        <span style={{ color: 'var(--accent-strong)', fontWeight: 500 }}>— {data.company}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--fg-faint)', marginLeft: 'auto', whiteSpace: 'nowrap' }}>{data.dates}</span>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--fg-muted)', flex: '1 1 380px' }}>
          {data.bullets.map((b, i) => (
            <li key={i} style={{ marginBottom: '0.4rem', maxWidth: '60ch' }}>{b}</li>
          ))}
        </ul>

        <div
          style={{
            flexShrink: 0,
            border: '1px solid var(--border-strong)',
            padding: '0.7em 1em',
            minWidth: '108px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.35rem', fontWeight: 600, color: data.current ? 'var(--accent)' : 'var(--accent-2)' }}>{data.badge}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--fg-faint)', marginTop: '0.2rem' }}>{data.badgeLabel}</div>
        </div>
      </div>
    </motion.div>
  )
}
