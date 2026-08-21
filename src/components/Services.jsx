import { motion } from 'framer-motion'

const services = [
  {
    code: 'AUTO',
    title: 'AI agent & workflow automation',
    desc: 'Working automations built in n8n, with AI decision-making where it earns its place — not bolted on for buzzwords. Connected to your real tools, documented so your team can maintain it.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="12" cy="18" r="2" />
        <path d="M7 6h10M6.5 7.8 11 16.3M17.5 7.8 13 16.3" />
      </svg>
    ),
  },
  {
    code: 'PRD',
    title: 'Product requirements docs',
    desc: 'PRDs structured the way a working PM writes them: problem statement, explicit scope (including what’s out), user stories with acceptance criteria, and metrics you can actually measure.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 2.5h9l4 4V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z" />
        <path d="M14.5 2.5V7h4M8.5 12h7M8.5 15.5h7M8.5 8.5h3" />
      </svg>
    ),
  },
  {
    code: 'ADVISE',
    title: 'AI implementation strategy',
    desc: 'For product and founding teams deciding where AI agents actually belong on the roadmap — the two or three places they’ll move a real metric, scoped and shipped, not another deck.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9.2" />
        <path d="m15.2 8.8-2.1 4.7-4.7 2.1 2.1-4.7 4.7-2.1Z" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="divider" aria-label="Services">
      <div className="wrap-wide">
        <span className="eyebrow">Engagements</span>
        <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.1rem)', margin: '0.9rem 0 2.4rem' }}>What I take on outside Trolla</h2>

        <div
          className="svc-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1px',
            background: 'var(--border)',
            border: '1px solid var(--border)',
          }}
        >
          {services.map((s, i) => (
            <motion.div
              key={s.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              style={{
                background: 'var(--bg-surface)',
                padding: '1.8rem 1.6rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.9rem',
                transition: 'box-shadow 0.25s ease',
              }}
            >
              <div style={{ color: 'var(--accent-2)' }}>{s.icon}</div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.08em',
                  color: 'var(--accent-2)',
                  border: '1px solid currentColor',
                  padding: '0.15em 0.5em',
                  width: 'fit-content',
                }}
              >
                {s.code}
              </span>
              <h3 style={{ fontSize: '1.18rem', fontWeight: 600 }}>{s.title}</h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
