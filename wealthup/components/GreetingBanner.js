export default function GreetingBanner() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-5 flex items-center justify-between"
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        boxShadow: '0 8px 32px rgba(108,99,255,0.2)',
      }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #6C63FF, transparent)' }} />
      <div className="absolute -bottom-4 left-1/3 w-24 h-24 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #FF6B35, transparent)' }} />
      <div className="absolute top-0 left-0 w-full h-full"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(108,99,255,0.08) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">☀️</span>
          <h1 className="font-display text-xl font-700 text-white">
            Good Morning, <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #FF6B35, #FFD166)' }}>Ankit!</span>
          </h1>
        </div>
        <p className="text-sm text-blue-200 leading-relaxed">
          At <span className="font-700 text-white">28</span>, your income is strong, but your{' '}
          <span className="font-600 text-yellow-300">wealth efficiency is lagging</span>.
          <br className="hidden md:block" /> Let's fix that today.
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-2 shrink-0">
        <div className="flex items-center gap-1.5 bg-green-500/20 border border-green-500/30 rounded-full px-3 py-1.5 backdrop-blur-sm">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1a6 6 0 100 12A6 6 0 007 1z" fill="rgba(34,197,94,0.3)" stroke="#22C55E" strokeWidth="1.2"/>
            <path d="M4.5 7l2 2L9.5 5" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-xs font-600 text-green-400">Verified Analysis</span>
        </div>
      </div>
    </div>
  )
}
