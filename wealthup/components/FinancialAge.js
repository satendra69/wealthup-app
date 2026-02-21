import { useEffect, useState } from 'react'

export default function FinancialAge() {
  const [show, setShow] = useState(false)
  useEffect(() => { const t = setTimeout(() => setShow(true), 500); return () => clearTimeout(t) }, [])

  return (
    <div style={{
      border: '2px solid #e879f9',
      borderRadius: 16,
      padding: '14px 18px',
      background: '#fff',
    }}>
      <p style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', textAlign: 'center', marginBottom: 12 }}>
        Financial independence age
      </p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        {/* Current */}
        <div style={{ flex: 1, textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: '#9ca3af', marginBottom: 4 }}>Current Trajectory</p>
          <div style={{
            fontSize: 48, fontFamily: 'Poppins,sans-serif', fontWeight: 800, color: '#9ca3af',
            opacity: show ? 1 : 0, transition: 'opacity 0.6s ease 0.2s', lineHeight: 1
          }}>65</div>
          <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 6, lineHeight: 1.4 }}>
            Based on current savings<br/>you have
          </p>
        </div>

        {/* Green badge */}
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{
            background: '#22c55e', color: '#fff',
            borderRadius: 999, padding: '5px 10px',
            fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap'
          }}>
            27 years sooner!
          </div>
        </div>

        {/* Potential */}
        <div style={{ flex: 1, textAlign: 'center' }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: '#a855f7', marginBottom: 4 }}>Your Potential</p>
          <div style={{
            fontSize: 48, fontFamily: 'Poppins,sans-serif', fontWeight: 800, color: '#6C63FF',
            opacity: show ? 1 : 0, transition: 'opacity 0.6s ease 0.5s', lineHeight: 1
          }}>38</div>
          <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 6, lineHeight: 1.4 }}>
            By following our<br/>personalised roadmap
          </p>
        </div>
      </div>
    </div>
  )
}
