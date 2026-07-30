import { CheckCircle2, Upload, Cpu, FileCheck, Droplets, MapPin } from 'lucide-react'
import { cattleBreeds, buffaloBreeds } from '../data/breedData'

const objectives = [
  'Develop an AI-driven system that identifies cattle and buffalo breeds using images.',
  'Build a robust breed database covering major indigenous and crossbred breeds in India.',
  'Ensure recognition works under variable field conditions — lighting, background, movement.',
  'Provide milk production and quality estimates per detected breed for informed livestock management.',
]

const steps = [
  {
    icon: Upload,
    title: 'Upload Image',
    desc: 'Capture or upload a clear photograph of the animal. Supports JPG, JPEG, and PNG formats.',
  },
  {
    icon: Cpu,
    title: 'AI Processing',
    desc: 'Deep learning model (CNN/YOLOv8) analyzes muzzle patterns, coat markings, and body structure.',
  },
  {
    icon: FileCheck,
    title: 'Get Results',
    desc: 'Receive breed name, confidence score, and optional milk production & quality report.',
  },
]

const showcaseBreeds = [
  cattleBreeds[0],
  cattleBreeds[1],
  cattleBreeds[3],
  buffaloBreeds[0],
  buffaloBreeds[1],
  buffaloBreeds[2],
]

const breedBg = {
  Cattle:  'linear-gradient(135deg, #14532d 0%, #166534 100%)',
  Buffalo: 'linear-gradient(135deg, #1c1917 0%, #292524 100%)',
}

export default function AboutSection() {
  return (
    <section id="about" className="bg-white">

      {/* About intro */}
      <div className="px-10 md:px-16 py-16 border-b border-green-100">
        <div className="max-w-6xl mx-auto">
          <span
            className="inline-block text-sm font-semibold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
            style={{ backgroundColor: '#dcfce7', color: '#166534' }}
          >
            About the Project
          </span>
          <h2 className="text-4xl font-bold mb-5" style={{ color: '#14532d' }}>
            AI-Powered Breed Identification for Indian Livestock
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-3xl">
            PashuPehchan is an image-based deep learning system developed as a college IPD project to accurately
            classify cattle and buffalo breeds found across India. The system leverages CNN and YOLOv8 architectures
            trained on curated datasets of indigenous and crossbred animals. Beyond breed detection, it offers
            milk production and quality estimates to support farmers, veterinarians, and researchers in making
            informed livestock management decisions.
          </p>

          {/* Objectives */}
          <h3 className="text-xl font-semibold mb-5" style={{ color: '#14532d' }}>Key Objectives</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-3 p-4 rounded-xl" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#16a34a' }} />
                <span className="text-base text-gray-700 leading-snug">{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* How it works */}
      <div className="px-10 md:px-16 py-14 border-b border-green-100" style={{ backgroundColor: '#f0fdf4' }}>
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold mb-8" style={{ color: '#14532d' }}>How It Works</h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="relative flex flex-col items-start p-6 rounded-2xl bg-white shadow-sm" style={{ border: '1px solid #bbf7d0' }}>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#dcfce7' }}
                >
                  <Icon className="w-6 h-6" style={{ color: '#166534' }} />
                </div>
                <span className="text-sm font-bold uppercase tracking-wider mb-1" style={{ color: '#86efac' }}>Step {i + 1}</span>
                <h4 className="font-semibold text-lg mb-2" style={{ color: '#14532d' }}>{title}</h4>
                <p className="text-base text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Breed Showcase */}
      <div className="px-10 md:px-16 py-16 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
            <div>
              <span
                className="inline-block text-base font-semibold uppercase tracking-widest mb-3 px-4 py-1.5 rounded-full"
                style={{ backgroundColor: '#dcfce7', color: '#166534' }}
              >
                Supported Breeds
              </span>
              <h3 className="text-3xl font-bold" style={{ color: '#14532d' }}>
                Sample Breed Identification Outputs
              </h3>
              <p className="text-lg text-gray-500 mt-2">
                Representative breeds the model is trained to classify, with their key milk metrics.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {showcaseBreeds.map((breed) => (
              <div
                key={breed.id}
                className="rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                style={{ border: '1px solid #e5e7eb' }}
              >
                {/* Card top */}
                <div
                  className="h-36 flex flex-col items-center justify-center gap-1 relative"
                  style={{ background: breedBg[breed.type] }}
                >
                  <span className="text-5xl">{breed.emoji}</span>
                  <div className="absolute top-3 right-3">
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: breed.type === 'Cattle' ? 'rgba(74,222,128,0.2)' : 'rgba(251,191,36,0.2)',
                        color: breed.type === 'Cattle' ? '#4ade80' : '#fbbf24',
                        border: `1px solid ${breed.type === 'Cattle' ? 'rgba(74,222,128,0.4)' : 'rgba(251,191,36,0.4)'}`,
                      }}
                    >
                      {breed.type}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded"
                      style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#ffffff' }}
                    >
                      AI Confidence: 88–96%
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="bg-white p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-lg" style={{ color: '#14532d' }}>{breed.name}</h4>
                      <div className="flex items-center gap-1 text-lg text-gray-500 mt-1">
                        <MapPin className="w-3 h-3" />
                        {breed.origin}
                      </div>
                    </div>
                  </div>
                  <p className="text-lg text-gray-500 leading-snug mb-3 line-clamp-2">{breed.description}</p>

                  <div className="grid grid-cols-3 gap-2 pt-3" style={{ borderTop: '1px solid #f3f4f6' }}>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-0.5 mb-0.5">
                        <Droplets className="w-3 h-3" style={{ color: '#16a34a' }} />
                      </div>
                      <p className="font-bold text-lg" style={{ color: '#166534' }}>{breed.milk.toLocaleString()} L</p>
                      <p className="text-sm text-gray-400">per lactation</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-lg" style={{ color: '#166534' }}>{breed.fat}%</p>
                      <p className="text-sm text-gray-400">Fat</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-lg" style={{ color: '#166534' }}>{breed.snf}%</p>
                      <p className="text-sm text-gray-400">SNF</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
