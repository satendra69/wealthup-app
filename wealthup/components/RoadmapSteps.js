import { useState } from 'react'

const AMOUNTS = [500, 1000, 5000, 6000]

/* ── STEP 1: Active ── */
export function RoadmapStepOne() {
  const [selected, setSelected] = useState(500)
  const [custom, setCustom] = useState('')

  return (
    <div style={{
      background: '#fff', borderRadius: 16, padding: 18,
      border: '1.5px solid #e5e7eb',
      boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
      position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column'
    }}>
      {/* Top gradient line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3, borderRadius: '16px 16px 0 0',
        background: 'linear-gradient(90deg, #FF6B35, #6C63FF)'
      }} />

      {/* Step badge */}
      <span style={{
        display: 'inline-flex', alignItems: 'center',
        fontSize: 11, fontWeight: 700, color: '#ef4444',
        background: '#fef2f2', borderRadius: 999, padding: '3px 10px',
        marginBottom: 10, width: 'fit-content'
      }}>
        Step 1: Critical
      </span>

      {/* Title */}
      <h3 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, fontSize: 14, color: '#1f2937', marginBottom: 6, lineHeight: 1.4 }}>
        Build your safety net (Emergency fund)
      </h3>

      {/* Description - FULL TEXT */}
      <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.6, marginBottom: 14 }}>
        Ankit, avoid a potential 2-year setback. Build your emergency fund to be risk-free within the next 6 months.
      </p>

      {/* Amount */}
      <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 8 }}>I can commit to saving</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {AMOUNTS.map(amt => (
          <button key={amt}
            onClick={() => { setSelected(amt); setCustom('') }}
            style={{
              padding: '6px 12px', borderRadius: 10, fontSize: 12, fontWeight: 600,
              border: selected === amt && !custom ? '1.5px solid #1f2937' : '1.5px solid #e5e7eb',
              background: selected === amt && !custom ? '#1f2937' : '#fff',
              color: selected === amt && !custom ? '#fff' : '#374151',
              cursor: 'pointer', transition: 'all 0.15s ease'
            }}>
            ₹{amt >= 1000 ? (amt / 1000) + 'k' : amt}
          </button>
        ))}
        <input
          type="text" placeholder="₹ Enter amount" value={custom}
          onChange={e => { setCustom(e.target.value); setSelected(null) }}
          style={{
            padding: '6px 10px', borderRadius: 10, fontSize: 12,
            border: custom ? '1.5px solid #6C63FF' : '1.5px solid #e5e7eb',
            outline: 'none', width: 110, color: '#374151'
          }}
        />
        <span style={{ fontSize: 12, color: '#9ca3af', alignSelf: 'center' }}>monthly</span>
      </div>

      {/* Funds */}
      <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 8 }}>Recommended Funds (Top performers)</p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, alignItems: 'center' }}>
        <FundPill name="HDFC Mid-Cap Fund" returns="24.6 (3Y)%" initial="H" color="#E01B24" />
        <FundPill name="Bandhan Small Ca..." returns="22.3(1Y)%" initial="B" color="#1B6EE0" />
        <div style={{
          width: 28, height: 28, borderRadius: 10, background: '#f9fafb',
          border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center',
          justifyContent: 'center', cursor: 'pointer', flexShrink: 0
        }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M3.5 2L6.5 5L3.5 8" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      {/* CTA */}
      <button style={{
        width: '100%', padding: '11px 0', borderRadius: 12,
        background: 'linear-gradient(135deg,#1a1a2e,#2d2d4e)',
        color: '#fff', fontSize: 13, fontWeight: 700,
        border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        transition: 'opacity 0.15s ease'
      }}>
        Start Investing Today
        <span style={{
          background: '#22c55e', color: '#fff', fontSize: 11, fontWeight: 700,
          borderRadius: 999, padding: '2px 8px'
        }}>+20 pts</span>
      </button>

      <p style={{ fontSize: 11, color: '#9ca3af', textAlign: 'center', marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
        <span>⚡</span> Express setup: Complete in under 3 minutes
      </p>
    </div>
  )
}

function FundPill({ name, returns, initial, color }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 7,
      background: '#f9fafb', borderRadius: 10, padding: '6px 10px',
      border: '1px solid #e5e7eb', cursor: 'pointer',
      transition: 'all 0.15s ease', flex: 1
    }}>
      <div style={{
        width: 26, height: 26, borderRadius: 8, background: color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontSize: 11, fontWeight: 700, flexShrink: 0
      }}>{initial}</div>
      <div style={{ minWidth: 0 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: '#374151', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 80 }}>{name}</p>
        <p style={{ fontSize: 11, fontWeight: 700, color: '#22c55e' }}>{returns}</p>
      </div>
    </div>
  )
}

/* ── STEP 2: Locked ── */
export function RoadmapStepTwo() {
  return (
    <div style={{
      background: '#fff', borderRadius: 16, padding: 18,
      border: '1.5px solid #e5e7eb',
      boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
      position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', minHeight: 340
    }}>
      <span style={{
        fontSize: 11, fontWeight: 600, color: '#9ca3af',
        background: '#f9fafb', borderRadius: 999,
        padding: '3px 10px', marginBottom: 10, width: 'fit-content'
      }}>Step 2</span>

      <h3 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, fontSize: 14, color: '#374151', marginBottom: 8, lineHeight: 1.4 }}>
        Optimize investments
      </h3>
      <p style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.6 }}>
        Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile.
      </p>

      {/* Lock overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(255,255,255,0.97) 55%, rgba(255,255,255,0.05) 100%)',
        borderRadius: 16,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'flex-end',
        paddingBottom: 18, paddingLeft: 18, paddingRight: 18
      }}>
        <button disabled style={{
          width: '100%', padding: '11px 0', borderRadius: 12,
          background: '#cbd5e1', color: '#94a3b8', fontSize: 13, fontWeight: 700,
          border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
        }}>
          Begin Investing
          <span style={{ background: '#e2e8f0', color: '#94a3b8', fontSize: 11, fontWeight: 700, borderRadius: 999, padding: '2px 8px' }}>+12 pts</span>
        </button>
        <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
          🔒 Complete step 1 (critical) to unlock
        </p>
      </div>
    </div>
  )
}

/* ── STEP 3: Locked ── */
export function RoadmapStepThree() {
  return (
    <div style={{
      background: '#fff', borderRadius: 16, padding: 18,
      border: '1.5px solid #e5e7eb',
      boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
      position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', minHeight: 340
    }}>
      <span style={{
        fontSize: 11, fontWeight: 600, color: '#9ca3af',
        background: '#f9fafb', borderRadius: 999,
        padding: '3px 10px', marginBottom: 10, width: 'fit-content'
      }}>Step 3</span>

      <h3 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, fontSize: 14, color: '#374151', marginBottom: 8, lineHeight: 1.4 }}>
        Maximize growth
      </h3>
      <p style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.6 }}>
        Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles.
      </p>

      {/* Lock overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(255,255,255,0.97) 55%, rgba(255,255,255,0.05) 100%)',
        borderRadius: 16,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'flex-end',
        paddingBottom: 18, paddingLeft: 18, paddingRight: 18
      }}>
        <button disabled style={{
          width: '100%', padding: '11px 0', borderRadius: 12,
          background: '#cbd5e1', color: '#94a3b8', fontSize: 13, fontWeight: 700,
          border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
        }}>
          Analyse your Mutual Funds
          <span style={{ background: '#e2e8f0', color: '#94a3b8', fontSize: 11, fontWeight: 700, borderRadius: 999, padding: '2px 8px' }}>+8 pts</span>
        </button>
        <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
          🔒 Complete step 1 (critical) to unlock
        </p>
      </div>
    </div>
  )
}
