const NODES = [
  { x: 8, y: 18, r: 2.2, delay: 0 },
  { x: 22, y: 62, r: 1.6, delay: 1.1 },
  { x: 88, y: 12, r: 1.8, delay: 0.6 },
  { x: 92, y: 55, r: 2.4, delay: 1.8 },
  { x: 68, y: 85, r: 1.4, delay: 0.3 },
  { x: 12, y: 88, r: 1.8, delay: 2.1 },
  { x: 50, y: 6, r: 1.4, delay: 1.4 },
]

const LINKS = [
  [0, 1], [0, 2], [2, 3], [3, 4], [1, 5], [4, 5], [2, 6],
]

export default function HeroBackdrop() {
  return (
    <svg
      className="hero-backdrop"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: 0.55,
      }}
    >
      {LINKS.map(([a, b], i) => (
        <line
          key={i}
          x1={NODES[a].x} y1={NODES[a].y}
          x2={NODES[b].x} y2={NODES[b].y}
          stroke="var(--border-strong)"
          strokeWidth="0.15"
        />
      ))}
      {NODES.map((n, i) => (
        <circle
          key={i}
          cx={n.x} cy={n.y} r={n.r}
          fill={i % 3 === 0 ? 'var(--accent)' : 'var(--accent-2)'}
          className="hero-node"
          style={{ animationDelay: `${n.delay}s` }}
        />
      ))}
      <style>{`
        .hero-node {
          transform-box: fill-box;
          transform-origin: center;
          animation: drift 7s ease-in-out infinite;
        }
        @keyframes drift {
          0%, 100% { transform: translateY(0px); opacity: 0.85; }
          50% { transform: translateY(-6px); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-node { animation: none; }
        }
      `}</style>
    </svg>
  )
}
