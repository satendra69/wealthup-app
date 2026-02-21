import { useEffect, useState } from 'react'

export default function ScoreGauge({ score = 43 }) {
  const [animated, setAnimated] = useState(false)
  const [display, setDisplay]   = useState(0)

  const radius = 85
  const cx = 105, cy = 105
  const arcLen = Math.PI * radius
  const pct = score / 100
  const fillOffset = arcLen - pct * arcLen

  useEffect(() => { const t = setTimeout(() => setAnimated(true), 200); return () => clearTimeout(t) }, [])
  useEffect(() => {
    if (!animated) return
    const dur = 1400; const start = performance.now()
    const tick = now => {
      const p = Math.min((now - start) / dur, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(e * score))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [animated, score])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 220 }}>
      {/* Tooltip */}
      <div className="tooltip-float" style={{
        background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12,
        padding: '8px 14px', fontSize: 12, color: '#374151', textAlign: 'center',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)', marginBottom: 8, position: 'relative'
      }}>
        You need <span style={{ fontWeight: 700, color: '#3b82f6' }}>+27 points</span> to reach a{' '}
        <span style={{ fontWeight: 600, color: '#22c55e' }}>good</span> score of <strong>70</strong>
        <div style={{
          position: 'absolute', bottom: -7, left: '50%', transform: 'translateX(-50%) rotate(45deg)',
          width: 12, height: 12, background: '#fff', borderRight: '1px solid #e5e7eb', borderBottom: '1px solid #e5e7eb'
        }} />
      </div>

      {/* SVG Gauge */}
      <div style={{ position: 'relative', width: 210, height: 118 }}>
        <svg width="210" height="118" viewBox="0 0 210 118">
          <defs>
            <linearGradient id="gFill" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF4444"/>
              <stop offset="70%" stopColor="#FF6B35"/>
              <stop offset="100%" stopColor="#FF8C42"/>
            </linearGradient>
          </defs>
          {/* Background track */}
          <path d={`M 12 106 A ${radius} ${radius} 0 0 1 198 106`}
            fill="none" stroke="#e8ecf5" strokeWidth="14" strokeLinecap="round"/>
          {/* Tick marks */}
          {[0,25,50,75,100].map(tick => {
            const a = (tick / 100 * 180 - 180) * Math.PI / 180
            const x1 = cx + (radius - 6) * Math.cos(a)
            const y1 = cy + (radius - 6) * Math.sin(a)
            const x2 = cx + radius * Math.cos(a)
            const y2 = cy + radius * Math.sin(a)
            return <line key={tick} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c5cfe8" strokeWidth="2" strokeLinecap="round"/>
          })}
          {/* Filled arc */}
          <path d={`M 12 106 A ${radius} ${radius} 0 0 1 198 106`}
            fill="none" stroke="url(#gFill)" strokeWidth="14" strokeLinecap="round"
            style={{
              strokeDasharray: arcLen,
              strokeDashoffset: animated ? fillOffset : arcLen,
              transition: 'stroke-dashoffset 1.6s cubic-bezier(0.34,1.1,0.64,1)',
              filter: 'drop-shadow(0 0 5px rgba(255,107,53,0.4))'
            }}
          />
        </svg>
        {/* Score number */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end',
          paddingBottom: 8
        }}>
          <span className="score-num" style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 800, fontSize: 52, color: '#FF6B35', lineHeight: 1 }}>
            {display}
          </span>
        </div>
      </div>

      <p style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: 14, color: '#374151', marginTop: 4 }}>Current WealthUp Score</p>
      <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>Better than 46% of peers</p>
    </div>
  )
}
