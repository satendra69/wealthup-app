export default function Header() {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-brand-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-primary flex items-center justify-center shadow-action">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 14L7 9L10 12L14 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="14" cy="6" r="2" fill="white" />
            </svg>
          </div>
          <span className="font-display font-700 text-xl tracking-tight text-gray-800">
            wealth<span className="text-primary font-800">up</span>
          </span>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {['Dashboard', 'Portfolio', 'Goals', 'Insights'].map((item, i) => (
            <a
              key={item}
              href="#"
              className={`text-sm font-500 transition-colors ${
                i === 0
                  ? 'text-primary border-b-2 border-primary pb-0.5'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* User */}
        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-xl hover:bg-brand-50 transition-colors">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-500">
              <path d="M9 2C7.5 2 6 3.5 6 5v1c0 1.5 1.5 3 3 3s3-1.5 3-3V5c0-1.5-1.5-3-3-3z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M2 16c0-3 3-5 7-5s7 2 7 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <button className="relative p-2 rounded-xl hover:bg-brand-50 transition-colors">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-500">
              <path d="M9 2a5 5 0 00-5 5v1.5L2.5 11h13L14 8.5V7a5 5 0 00-5-5z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M7 13a2 2 0 004 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border border-white"></span>
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent flex items-center justify-center text-white text-xs font-700 shadow-action cursor-pointer">
            A
          </div>
        </div>
      </div>
    </header>
  )
}
