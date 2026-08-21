import { motion } from 'framer-motion'

export default function BuildingNote() {
  return (
    <section aria-label="Currently building">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', fontSize: '0.95rem', color: 'var(--fg-muted)' }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-2)', flexShrink: 0 }}>&gt;</span>
          <span>
            Currently architecting and shipping a portfolio of AI-agent-driven products end to end — research, planning, and execution — using Claude as a build partner. Following along publicly, soon.
          </span>
        </motion.div>
      </div>
    </section>
  )
}
