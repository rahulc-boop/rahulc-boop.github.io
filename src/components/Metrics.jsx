import { motion } from 'framer-motion'
import CountUp from './CountUp.jsx'

const metrics = [
  { prefix: '₹2.5–', target: 2.8, decimals: 1, suffix: ' Cr', label: 'Monthly freight GMV, platform I rebuilt' },
  { prefix: '', target: 100, decimals: 0, suffix: 'K+', label: 'Active users, marketplace I helped scale' },
  { prefix: '', target: 40, decimals: 0, suffix: '%', label: 'YoY user growth driven' },
  { prefix: '~', target: 87, decimals: 0, suffix: '%', label: 'Faster verification, AI system I built' },
]

export default function Metrics() {
  return (
    <section className="divider" aria-label="Track record at a glance">
      <div className="wrap-wide">
        <div
          className="metrics-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 0,
            border: '1px solid var(--border)',
            marginBottom: '3rem',
          }}
        >
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                padding: '1.9rem 1.3rem',
                borderLeft: i === 0 ? 'none' : '1px solid var(--border)',
              }}
              className="metric-cell"
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)', fontWeight: 600, color: 'var(--fg)' }}>
                <CountUp prefix={m.prefix} target={m.target} decimals={m.decimals} suffix={m.suffix} />
              </div>
              <div style={{ marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--fg-muted)', lineHeight: 1.4 }}>{m.label}</div>
            </motion.div>
          ))}
        </div>

        <VerificationBar />
      </div>
      <style>{`
        @media (max-width: 720px) {
          .metrics-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .metric-cell:nth-child(3) { border-left: none !important; border-top: 1px solid var(--border); }
          .metric-cell:nth-child(4) { border-top: 1px solid var(--border); }
        }
      `}</style>
    </section>
  )
}

function VerificationBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.5 }}
      style={{
        border: '1px solid var(--border)',
        padding: 'clamp(1.4rem, 3vw, 2rem)',
        display: 'grid',
        gridTemplateColumns: '1fr 1.4fr',
        gap: '2rem',
        alignItems: 'center',
      }}
      className="verify-grid"
    >
      <div>
        <div className="eyebrow" style={{ marginBottom: '0.6rem' }}>Built at Trolla</div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem' }}>OCR document verification</h3>
        <p style={{ color: 'var(--fg-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
          Automated quality checks replaced manual review — the same build discipline I bring to client automation work.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <BarRow label="Before" widthPct={100} tone="muted" value="Baseline manual time" />
        <BarRow label="After" widthPct={13} tone="accent" value="~87% faster" />
      </div>
      <style>{`
        @media (max-width: 640px) {
          .verify-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.div>
  )
}

function BarRow({ label, widthPct, tone, value }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--fg-faint)', marginBottom: '0.35rem' }}>
        <span>{label}</span>
        <span style={{ color: tone === 'accent' ? 'var(--accent)' : 'var(--fg-faint)' }}>{value}</span>
      </div>
      <div style={{ height: '10px', background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${widthPct}%` }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1], delay: 0.2 }}
          style={{
            height: '100%',
            background: tone === 'accent' ? 'var(--accent)' : 'var(--fg-faint)',
          }}
        />
      </div>
    </div>
  )
}
