import { Leaf, ShieldCheck, Zap, Database, Menu } from 'lucide-react'

const stats = [
  { icon: ShieldCheck, label: 'Model Accuracy', value: '94%+' },
  { icon: Database,    label: 'Breed Classes',  value: '12 Breeds' },
  { icon: Zap,         label: 'Processing',     value: 'Real-time' },
]

export default function Header({ onToggleSidebar }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      id="home"
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #14532d 0%, #166534 50%, #15803d 100%)' }}
    >
      {/* Decorative circles */}
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-10"
        style={{ backgroundColor: '#4ade80' }}
      />
      <div
        className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full opacity-10"
        style={{ backgroundColor: '#4ade80' }}
      />

      {/* Mobile hamburger */}
      <button
        onClick={onToggleSidebar}
        className="absolute top-5 left-4 md:hidden p-2 rounded-md hover:bg-green-700 transition-colors"
      >
        <Menu className="w-5 h-5 text-white" />
      </button>

      <div className="relative px-10 md:px-16 py-16 md:py-20 max-w-6xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-semibold tracking-wide"
          style={{ backgroundColor: 'rgba(74,222,128,0.15)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.3)' }}>
          <Leaf className="w-3.5 h-3.5" />
          AI-Based Livestock Breed Identification — IPD Project 2025–26
        </div>

        {/* Heading */}
        <h1 className="text-white text-5xl md:text-6xl font-extrabold leading-tight mb-5 tracking-tight">
          PashuPehchan
        </h1>
        <h2 className="font-semibold text-2xl md:text-3xl mb-6" style={{ color: '#86efac' }}>
          AI-Based Cattle &amp; Buffalo Breed Identifier
        </h2>
        <p className="text-lg md:text-xl leading-relaxed max-w-2xl mb-10" style={{ color: '#d1fae5' }}>
          An intelligent deep-learning system that identifies cattle and buffalo breeds from photographs
          and provides detailed milk production and quality estimates — built for farmers, veterinarians,
          and researchers across India.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap gap-4">
          {stats.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-3 px-6 py-4 rounded-xl"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'rgba(74,222,128,0.2)' }}>
                <Icon className="w-4 h-4" style={{ color: '#4ade80' }} />
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-none">{value}</p>
                <p className="text-sm mt-1" style={{ color: '#86efac' }}>{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3 mt-8">
          <button
            onClick={() => scrollTo('detection')}
            className="px-7 py-3.5 rounded-lg font-semibold text-base transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
            style={{ backgroundColor: '#16a34a', color: '#ffffff' }}
          >
            Try Breed Detection
          </button>
          <button
            onClick={() => scrollTo('about')}
            className="px-7 py-3.5 rounded-lg font-semibold text-base transition-all hover:opacity-90"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.25)' }}
          >
            Learn More
          </button>
        </div>
      </div>
    </header>
  )
}
