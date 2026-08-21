import { motion } from 'framer-motion'
import profile from '../assets/profile.jpg'
import HeroBackdrop from './HeroBackdrop.jsx'

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } },
}

export default function Hero() {
  return (
    <header
      id="top"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 'clamp(3rem, 8vw, 5rem)',
        paddingBottom: 'clamp(3rem, 8vw, 5rem)',
      }}
    >
      <HeroBackdrop />
      <div
        className="wrap-wide hero-grid"
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '3rem',
          alignItems: 'center',
        }}
      >
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
          <motion.span className="eyebrow" variants={item}>Product Leader — AI Systems, Shipped</motion.span>

          <motion.h1
            variants={item}
            style={{
              fontSize: 'clamp(2.4rem, 5vw + 0.5rem, 3.9rem)',
              lineHeight: 1.06,
              margin: '1.1rem 0 1.3rem',
              letterSpacing: '-0.01em',
            }}
          >
            Rahul Chatterjee builds the <em style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--accent-strong)' }}>AI agent</em> your roadmap keeps talking about.
          </motion.h1>

          <motion.p
            variants={item}
            style={{ fontSize: '1.1rem', color: 'var(--fg-muted)', maxWidth: '46ch', lineHeight: 1.65 }}
          >
            8+ years in product management — currently AVP of Product at a B2B freight platform, leading its AI-first transformation. I bring the product judgment to pick the right problem, and the technical fluency to build and ship the first version myself.
          </motion.p>

          <motion.div variants={item} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '2rem' }}>
            <a className="btn accent" href="mailto:rahuledu10@gmail.com">Start a project →</a>
            <a className="btn ghost" href="https://www.linkedin.com/in/rahul-chatterjee-707ba58" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn ghost" href="/Rahul_Chatterjee_Resume.pdf" download>Download Résumé</a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: 0.2 }}
          style={{ position: 'relative', justifySelf: 'center' }}
        >
          <div className="photo-ring" style={{ position: 'relative', width: 'min(300px, 60vw)', height: 'min(300px, 60vw)' }}>
            <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: '-10%', width: '120%', height: '120%' }} aria-hidden="true">
              <circle cx="50" cy="50" r="47" fill="none" stroke="var(--accent)" strokeWidth="0.6" strokeDasharray="1 4" strokeLinecap="round" className="spin-slow" />
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: '6%',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid var(--border-strong)',
                boxShadow: '0 30px 60px -20px var(--shadow)',
              }}
            >
              <img
                src={profile}
                alt="Portrait of Rahul Chatterjee"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '2%',
                right: '2%',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
                borderRadius: '3px',
                padding: '0.4em 0.7em',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--accent-2)',
                boxShadow: '0 10px 25px -10px var(--shadow)',
              }}
            >
              AVP · Product
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .spin-slow { animation: spin 40s linear infinite; transform-origin: 50% 50%; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .spin-slow { animation: none; } }
        @media (max-width: 820px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: left; }
        }
      `}</style>
    </header>
  )
}
