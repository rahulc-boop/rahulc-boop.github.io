import { motion } from 'framer-motion'

export default function Nav({ theme, onToggleTheme }) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(10px)',
        background: 'color-mix(in srgb, var(--bg) 78%, transparent)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <nav
        className="wrap-wide"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '4rem',
        }}
      >
        <a
          href="#top"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '1.05rem',
            textDecoration: 'none',
            letterSpacing: '-0.01em',
          }}
        >
          RC<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.8rem' }}>
          <div className="nav-links" style={{ display: 'flex', gap: '1.6rem', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
            <a href="#track-record" style={{ textDecoration: 'none', color: 'var(--fg-muted)' }}>Track Record</a>
            <a href="#services" style={{ textDecoration: 'none', color: 'var(--fg-muted)' }}>Engagements</a>
            <a href="#contact" style={{ textDecoration: 'none', color: 'var(--fg-muted)' }}>Contact</a>
          </div>

          <button
            aria-label="Toggle color theme"
            onClick={onToggleTheme}
            style={{
              width: '2.1rem',
              height: '2.1rem',
              borderRadius: '50%',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--fg)',
            }}
          >
            {theme === 'dark' ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </nav>
      <style>{`
        @media (max-width: 640px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </motion.header>
  )
}
