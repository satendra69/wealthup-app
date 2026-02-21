import Head from 'next/head'
import ScoreGauge from '../components/ScoreGauge'
import FinancialAge from '../components/FinancialAge'
import ScoreBreakdown from '../components/ScoreBreakdown'
import { RoadmapStepOne, RoadmapStepTwo, RoadmapStepThree } from '../components/RoadmapSteps'

export default function Dashboard() {
  return (
    <>
      <Head>
        <title>WealthUp Dashboard</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen py-6 px-4" style={{ background: '#dde5f4' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }} className="space-y-4">

          {/* ── Logo ── */}
          <div className="flex justify-center mb-2">
            <div className="flex items-center gap-2">
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                background: 'linear-gradient(135deg,#6C63FF,#5b52e8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path d="M2 11L5.5 7.5L8 10L13 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, fontSize: 18, color: '#374151', letterSpacing: '-0.3px' }}>
                wealth<span style={{ color: '#6C63FF' }}>up</span>
              </span>
            </div>
          </div>

          {/* ── Greeting Row ── */}
          <div className="flex items-start justify-between" style={{ animation: 'fadeSlideUp 0.4s ease forwards' }}>
            <div>
              <h1 style={{ fontFamily: 'Poppins,sans-serif', fontSize: 22, color: '#1f2937', lineHeight: 1.2 }}>
                Good Morning, <strong style={{ fontWeight: 800 }}>Ankit!</strong>
              </h1>
              <p style={{ fontSize: 14, color: '#6b7280', marginTop: 4 }}>
                At <strong style={{ color: '#1f2937' }}>28</strong>, your income is strong, but your wealth efficiency is lagging.
              </p>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: '#f0fdf4', border: '1.5px solid #86efac',
              borderRadius: 999, padding: '6px 14px', whiteSpace: 'nowrap', marginLeft: 16
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="5.5" stroke="#22C55E" strokeWidth="1.4"/>
                <path d="M4.5 7l2 2L9.5 5" stroke="#22C55E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#16a34a' }}>Verified Analysis</span>
            </div>
          </div>

          {/* ── Main Score Card ── */}
          <div style={{
            background: '#fff', borderRadius: 20,
            border: '1.5px solid #c5cfe8',
            boxShadow: '0 2px 24px rgba(108,99,255,0.07)',
            padding: 24,
            animation: 'fadeSlideUp 0.5s ease 0.1s forwards', opacity: 0
          }}>
            {/* Two-column: Gauge LEFT | Financial Age + Breakdown RIGHT */}
            <div style={{ display: 'flex', gap: 24 }}>

              {/* LEFT: Score Gauge */}
              <div style={{ flexShrink: 0, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
                <ScoreGauge score={43} />
              </div>

              {/* RIGHT: Financial Age (pink border) + Score Breakdown */}
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
                <FinancialAge />
                <ScoreBreakdown />
              </div>
            </div>
          </div>

          {/* ── Roadmap Card ── */}
          <div style={{
            background: '#fff', borderRadius: 20,
            border: '1.5px solid #c5cfe8',
            boxShadow: '0 2px 24px rgba(108,99,255,0.07)',
            padding: 24,
            animation: 'fadeSlideUp 0.5s ease 0.2s forwards', opacity: 0
          }}>
            <h2 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, fontSize: 17, color: '#1f2937', marginBottom: 20 }}>
              Your personalized roadmap to{' '}
              <span style={{ color: '#6C63FF' }}>70+ WealthUp score</span>
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              <RoadmapStepOne />
              <RoadmapStepTwo />
              <RoadmapStepThree />
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
