import { useEffect, useRef, useState } from 'react'

const categories = [
  { label: 'Emergency Funds', score: 0,  max: 20, color: '#FF4444' },
  { label: 'Liquidity',       score: 11, max: 20, color: '#FF6B35' },
  { label: 'Investments',     score: 20, max: 20, color: '#22C55E' },
  { label: 'Health Insurance',score: 20, max: 20, color: '#22C55E' },
  { label: 'Life Insurance',  score: 7,  max: 20, color: '#F59E0B' },
  { label: 'Savings',         score: 6,  max: 20, color: '#FF6B35' },
]

function BarItem({ label, score, max, color, delay }) {
  const [w, setW] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setTimeout(() => setW((score / max) * 100), delay)
    }, { threshold: 0.2 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [score, max, delay])

  const valColor = score === 0 ? '#FF4444' : score === max ? '#22C55E' : color

  return (
    <div ref={ref}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, alignItems: 'center' }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: '#374151' }}>{label}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: valColor }}>
          {score} <span style={{ fontWeight: 400, color: '#9ca3af' }}>/ {max}</span>
        </span>
      </div>
      <div style={{ height: 8, borderRadius: 99, background: '#e8ecf5', overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 99,
          width: `${w}%`,
          background: score === 0 ? '#FF4444' : `linear-gradient(90deg, ${color}bb, ${color})`,
          transition: `width 1.1s cubic-bezier(0.34,1.1,0.64,1) ${delay}ms`
        }} />
      </div>
    </div>
  )
}

export default function ScoreBreakdown() {
  return (
    <div>
      <p style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: 14, color: '#1f2937', marginBottom: 14 }}>
        Your score breakdown
      </p>
      {/* 3-column grid matching image 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px 20px' }}>
        {categories.map((c, i) => (
          <BarItem key={c.label} {...c} delay={i * 80} />
        ))}
      </div>
    </div>
  )
}
