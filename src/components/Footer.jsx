export default function Footer() {
  return (
    <footer id="contact" className="divider" style={{ padding: 'clamp(2.5rem, 6vw, 3.5rem) 0 3rem' }}>
      <div className="wrap footer-row" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.15rem', color: 'var(--fg-muted)' }}>
          Let's build the version that ships.
        </span>
        <div className="footer-links" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', textAlign: 'right' }}>
          <a href="mailto:rahuledu10@gmail.com" style={{ textDecoration: 'none', borderBottom: '1px solid var(--border-strong)' }}>rahuledu10@gmail.com</a>
          <a href="https://www.linkedin.com/in/rahul-chatterjee-707ba58" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', borderBottom: '1px solid var(--border-strong)' }}>linkedin.com/in/rahul-chatterjee</a>
          <a href="/Rahul_Chatterjee_Resume.pdf" download style={{ textDecoration: 'none', borderBottom: '1px solid var(--border-strong)' }}>Download résumé (PDF)</a>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: '1.5rem', fontSize: '0.78rem', color: 'var(--fg-faint)' }}>Bangalore, India</div>
      <style>{`
        @media (max-width: 640px) {
          .footer-row { flex-direction: column; align-items: flex-start; }
          .footer-links { text-align: left; }
        }
      `}</style>
    </footer>
  )
}
