export default function FundCard({ name, returns, initial, color }) {
  return (
    <div className="fund-pill flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-100 shadow-sm">
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-700 shrink-0"
        style={{ background: color }}
      >
        {initial}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-600 text-gray-700 truncate" style={{ maxWidth: 90 }}>{name}</p>
        <p className="text-xs font-700" style={{ color: '#22C55E' }}>{returns}%</p>
      </div>
    </div>
  )
}
