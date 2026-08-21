import { motion } from 'framer-motion'

const skills = [
  'Product Strategy', '0→1 Development', 'Agentic Workflows', 'RAG Pipelines',
  'Predictive Modeling', 'SQL / Python', 'A/B Testing', 'Cross-Functional Leadership',
]

export default function Approach() {
  return (
    <section className="divider" aria-label="Approach">
      <div className="wrap">
        <span className="eyebrow">Approach</span>
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6 }}
          style={{
            margin: '1.2rem 0 0',
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 500,
            fontSize: 'clamp(1.2rem, 2.6vw, 1.6rem)',
            lineHeight: 1.5,
            maxWidth: '34ch',
            borderLeft: '2px solid var(--accent)',
            paddingLeft: '1.3rem',
          }}
        >
          Most AI advice stops at the slide deck. I ship the first version myself.
        </motion.blockquote>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: '2.2rem' }}>
          {skills.map((s, i) => (
            <motion.span
              key={s}
              className="chip"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
