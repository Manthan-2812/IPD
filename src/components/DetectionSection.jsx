import { useState, useRef, useCallback } from 'react'
import {
  Upload, X, ScanLine, CheckCircle2, AlertCircle, Download,
  Droplets, BarChart3, Loader2, MapPin, Layers, ChevronRight,
  Calculator, ChevronDown
} from 'lucide-react'
import { mockDetectionPool, cattleBreeds, buffaloBreeds, indianStates } from '../data/breedData'
import { downloadBreedSummary, downloadMilkSummary } from '../utils/downloadUtils'

const allBreedsByType = {
  Cattle: cattleBreeds,
  Buffalo: buffaloBreeds,
}

const feedingOptions = ['Good (High quality, balanced)', 'Average (Standard mixed)', 'Poor (Low quality / scarce)']
const feedingFactor = { 'Good (High quality, balanced)': 1.15, 'Average (Standard mixed)': 1.0, 'Poor (Low quality / scarce)': 0.82 }
const ageFactor = (age) => {
  if (age < 2) return 0.7
  if (age <= 5) return 1.0
  if (age <= 8) return 0.95
  return 0.85
}
const lactFactor = (n) => {
  if (n === 1) return 0.85
  if (n <= 4) return 1.0
  if (n <= 6) return 0.95
  return 0.88
}

function computeMilkData(breed, form) {
  const ff = feedingFactor[form.feeding] || 1.0
  const af = ageFactor(Number(form.age) || 4)
  const lf = lactFactor(Number(form.lactation) || 2)
  const factor = ff * af * lf
  return {
    ...breed,
    milk: Math.round(breed.milk * factor),
    dailyMilk: (breed.dailyMilk * factor).toFixed(1),
    lactationDays: breed.lactationDays,
  }
}

// ─── Milk Output Card ─────────────────────────────────────────────────────────
function MilkOutputCard({ milkData, breed, source, onClear }) {
  const milkOutputRef = useRef(null)
  const water = (100 - milkData.fat - milkData.snf).toFixed(1)

  const metrics = [
    { label: 'Avg. Daily Yield',    value: `${milkData.dailyMilk} L/day`,       highlight: true },
    { label: 'Per Lactation',       value: `${milkData.milk.toLocaleString()} L` },
    { label: 'Lactation Period',    value: `~${milkData.lactationDays} days` },
    { label: 'Feed Requirement',    value: `${milkData.feedReq} kg/day` },
  ]
  const quality = [
    { label: 'Fat',     value: `${milkData.fat}%`,     color: '#16a34a' },
    { label: 'SNF',     value: `${milkData.snf}%`,     color: '#0284c7' },
    { label: 'Protein', value: `${milkData.protein}%`, color: '#7c3aed' },
    { label: 'Lactose', value: `${milkData.lactose}%`, color: '#d97706' },
    { label: 'Water',   value: `${water}%`,            color: '#64748b' },
  ]

  return (
    <div
      ref={milkOutputRef}
      className="mt-8 rounded-2xl overflow-hidden shadow-sm"
      style={{ border: '1px solid #bbf7d0' }}
    >
      {/* Header */}
      <div
        className="px-6 py-4 flex items-center justify-between flex-wrap gap-3"
        style={{ backgroundColor: '#14532d' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: 'rgba(74,222,128,0.2)' }}>
            <Droplets className="w-5 h-5" style={{ color: '#4ade80' }} />
          </div>
          <div>
            <h3 className="text-white font-bold text-xl">Milk Production &amp; Quality Analysis</h3>
            <p className="text-sm mt-1" style={{ color: '#86efac' }}>
              {breed.name} {breed.type} · Source: {source}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => downloadMilkSummary(breed, milkData, source)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
            style={{ backgroundColor: 'rgba(74,222,128,0.15)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.3)' }}
          >
            <Download className="w-3.5 h-3.5" />
            Download Summary
          </button>
          <button
            onClick={onClear}
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
            style={{ color: '#86efac' }}
            title="Clear output"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-6 bg-white">
        {/* Production stats */}
        <h4 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: '#166534' }}>
          Production Estimates
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {metrics.map(({ label, value, highlight }) => (
            <div
              key={label}
              className="p-4 rounded-xl text-center"
              style={{ backgroundColor: highlight ? '#f0fdf4' : '#f9fafb', border: `1px solid ${highlight ? '#bbf7d0' : '#e5e7eb'}` }}
            >
              <p className="font-bold text-xl" style={{ color: highlight ? '#166534' : '#111827' }}>{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Quality composition */}
        <h4 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: '#166534' }}>
          Milk Quality Composition
        </h4>
        <div className="flex flex-wrap gap-3 mb-6">
          {quality.map(({ label, value, color }) => (
            <div
              key={label}
              className="flex items-center gap-3 px-4 py-3 rounded-xl flex-1 min-w-28"
              style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
              <div>
                <p className="font-bold text-base" style={{ color }}>{value}</p>
                <p className="text-sm text-gray-400">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recommendations */}
        <h4 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: '#166534' }}>
          Recommendations
        </h4>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            `Provide ${milkData.feedReq} kg/day of balanced green fodder, dry fodder, and concentrate.`,
            `Ensure ~${milkData.lactationDays} days lactation period for optimal production.`,
            'Maintain clean water availability (35–50 L/day) and proper shelter.',
            'Schedule regular veterinary check-ups and vaccination as per breed guidelines.',
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-2.5 p-3 rounded-lg" style={{ backgroundColor: '#f0fdf4', border: '1px solid #dcfce7' }}>
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#16a34a' }} />
              <p className="text-sm text-gray-600 leading-snug">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function DetectionSection() {
  // Input 1 — Image detection
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [breedResult, setBreedResult] = useState(null)
  const fileInputRef = useRef(null)

  // Input 2 — Manual form
  const [form, setForm] = useState({
    animalType: 'Cattle',
    breed: '',
    age: '',
    lactation: '',
    state: '',
    weight: '',
    feeding: feedingOptions[1],
  })
  const [formError, setFormError] = useState('')

  // Shared milk output
  const [milkOutput, setMilkOutput] = useState(null)
  const milkOutputRef = useRef(null)

  // ── Image upload handlers ──
  const handleFile = (file) => {
    if (!file) return
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    if (!allowed.includes(file.type)) {
      alert('Only JPG, JPEG, PNG, or WEBP images are accepted.')
      return
    }
    setImage(file)
    setPreview(URL.createObjectURL(file))
    setBreedResult(null)
    setMilkOutput(null)
  }

  const onFileChange = (e) => handleFile(e.target.files[0])
  const onDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    handleFile(e.dataTransfer.files[0])
  }, [])
  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true) }
  const onDragLeave = () => setIsDragging(false)

  const clearImage = () => {
    setImage(null)
    setPreview(null)
    setBreedResult(null)
    setMilkOutput(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const analyzeBreed = () => {
    if (!image) return
    setIsAnalyzing(true)
    setBreedResult(null)
    setMilkOutput(null)
    setTimeout(() => {
      const pick = mockDetectionPool[Math.floor(Math.random() * mockDetectionPool.length)]
      setBreedResult(pick)
      setIsAnalyzing(false)
    }, 2200)
  }

  const fetchMilkFromBreed = () => {
    if (!breedResult) return
    const data = computeMilkData(breedResult.breed, { feeding: feedingOptions[1], age: 4, lactation: 2 })
    setMilkOutput({ data, breed: breedResult.breed, source: 'AI Detection' })
    setTimeout(() => milkOutputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
  }

  // ── Manual form handlers ──
  const formBreeds = allBreedsByType[form.animalType] || []

  const handleFormChange = (field, value) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value }
      if (field === 'animalType') updated.breed = ''
      return updated
    })
    setFormError('')
  }

  const submitForm = () => {
    if (!form.breed) { setFormError('Please select a breed.'); return }
    if (!form.age || Number(form.age) < 1 || Number(form.age) > 20) { setFormError('Enter a valid age (1–20 years).'); return }
    if (!form.lactation || Number(form.lactation) < 1) { setFormError('Enter a valid lactation number.'); return }
    const breed = [...cattleBreeds, ...buffaloBreeds].find((b) => b.name === form.breed)
    if (!breed) { setFormError('Breed not found.'); return }
    const data = computeMilkData(breed, form)
    setMilkOutput({ data, breed, source: 'Manual Input' })
    setTimeout(() => milkOutputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
  }

  const clearMilkOutput = () => setMilkOutput(null)

  return (
    <section id="detection" className="px-10 md:px-16 py-16" style={{ backgroundColor: '#f9fafb', borderTop: '1px solid #e5e7eb' }}>
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <div className="mb-10">
          <span
            className="inline-block text-sm font-semibold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
            style={{ backgroundColor: '#dcfce7', color: '#166534' }}
          >
            Detection &amp; Analysis
          </span>
          <h2 className="text-4xl font-bold" style={{ color: '#14532d' }}>Breed Detection &amp; Milk Analysis</h2>
          <p className="text-gray-500 mt-3 text-lg max-w-2xl">
            Upload an animal image for AI-based breed identification, or enter parameters manually to estimate milk production and quality.
          </p>
        </div>

        {/* ── INPUT 1: Image upload ─────────────────────────────────────── */}
        <div
          id="detection-input1"
          className="bg-white rounded-2xl p-6 shadow-sm mb-0"
          style={{ border: '1px solid #e5e7eb' }}
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: '#166534' }}>1</div>
            <h3 className="font-semibold text-xl" style={{ color: '#14532d' }}>Image-Based Breed Detection</h3>
          </div>

          {/* Drop zone */}
          {!preview ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              className="relative rounded-xl cursor-pointer transition-all duration-200 flex flex-col items-center justify-center py-14 px-6 text-center"
              style={{
                border: `2px dashed ${isDragging ? '#16a34a' : '#bbf7d0'}`,
                backgroundColor: isDragging ? '#f0fdf4' : '#fafafa',
              }}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: '#dcfce7' }}>
                <Upload className="w-7 h-7" style={{ color: '#166634' }} />
              </div>
              <p className="font-semibold text-base" style={{ color: '#166534' }}>
                {isDragging ? 'Drop image here' : 'Click to upload or drag & drop'}
              </p>
              <p className="text-sm text-gray-400 mt-2">Supported formats: JPG, JPEG, PNG, WEBP</p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                className="hidden"
                onChange={onFileChange}
              />
            </div>
          ) : (
            <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #e5e7eb' }}>
              <div className="relative">
                <img
                  src={preview}
                  alt="Uploaded animal"
                  className="w-full max-h-72 object-contain bg-gray-50"
                />
                <button
                  onClick={clearImage}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors"
                  style={{ backgroundColor: 'rgba(0,0,0,0.55)', color: '#fff' }}
                  title="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="px-4 py-3 flex items-center gap-2" style={{ backgroundColor: '#f0fdf4' }}>
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: '#16a34a' }} />
                <span className="text-xs text-gray-600 truncate">{image?.name}</span>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-3 mt-4">
            {preview && (
              <button
                onClick={clearImage}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                style={{ backgroundColor: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb' }}
              >
                <X className="w-4 h-4" />
                Clear
              </button>
            )}
            <button
              onClick={analyzeBreed}
              disabled={!image || isAnalyzing}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: image && !isAnalyzing ? '#166534' : '#9ca3af', color: '#ffffff' }}
            >
              {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <ScanLine className="w-4 h-4" />}
              {isAnalyzing ? 'Analyzing…' : 'Analyze Breed'}
            </button>
          </div>

          {/* ── Result card ── */}
          {isAnalyzing && (
            <div className="mt-5 rounded-xl p-5 flex items-center gap-4" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <Loader2 className="w-6 h-6 animate-spin flex-shrink-0" style={{ color: '#16a34a' }} />
              <div>
                <p className="font-medium text-base" style={{ color: '#166534' }}>Processing image…</p>
                <p className="text-sm text-gray-500 mt-1">Extracting visual features and running breed classification model</p>
              </div>
            </div>
          )}

          {breedResult && !isAnalyzing && (
            <div className="mt-5 rounded-xl overflow-hidden shadow-sm" style={{ border: '1px solid #bbf7d0' }}>
              <div className="px-5 py-4 flex items-center gap-3 flex-wrap" style={{ backgroundColor: '#14532d' }}>
                <span className="text-3xl">{breedResult.breed.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold text-2xl leading-tight">{breedResult.breed.name}</p>
                  <p className="text-base" style={{ color: '#86efac' }}>{breedResult.breed.type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-base font-bold"
                    style={{ backgroundColor: 'rgba(74,222,128,0.2)', color: '#4ade80' }}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {breedResult.confidence}% confidence
                  </div>
                </div>
              </div>
              <div className="bg-white p-5">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Layers className="w-4 h-4 flex-shrink-0" style={{ color: '#16a34a' }} />
                    <span className="text-gray-500 text-base">Animal:</span>
                    <span className="font-medium text-gray-800 text-base">{breedResult.breed.type}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: '#16a34a' }} />
                    <span className="text-gray-500 text-base">Origin:</span>
                    <span className="font-medium text-gray-800 text-base">{breedResult.breed.origin}</span>
                  </div>
                </div>
                <p className="text-base text-gray-600 mb-5 leading-relaxed">{breedResult.breed.description}</p>
                <div className="flex flex-wrap gap-3 pt-4" style={{ borderTop: '1px solid #f3f4f6' }}>
                  <button
                    onClick={fetchMilkFromBreed}
                    className="flex items-center gap-2 px-5 py-3 rounded-lg text-base font-semibold transition-all hover:opacity-90"
                    style={{ backgroundColor: '#166534', color: '#ffffff' }}
                  >
                    <Droplets className="w-4 h-4" />
                    Check Milk Production &amp; Quality
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => downloadBreedSummary(breedResult.breed, breedResult.confidence)}
                    className="flex items-center gap-2 px-5 py-3 rounded-lg text-base font-medium transition-colors"
                    style={{ backgroundColor: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' }}
                  >
                    <Download className="w-4 h-4" />
                    Download Breed Summary
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Divider ────────────────────────────────────────────────────── */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px" style={{ backgroundColor: '#d1fae5' }} />
          <span
            className="text-sm font-semibold px-4 py-1.5 rounded-full"
            style={{ backgroundColor: '#dcfce7', color: '#166534', border: '1px solid #bbf7d0' }}
          >
            OR
          </span>
          <div className="flex-1 h-px" style={{ backgroundColor: '#d1fae5' }} />
        </div>

        {/* ── INPUT 2: Manual form ────────────────────────────────────────── */}
        <div
          id="analysis"
          className="bg-white rounded-2xl p-6 shadow-sm"
          style={{ border: '1px solid #e5e7eb' }}
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: '#166534' }}>2</div>
            <h3 className="font-semibold text-xl" style={{ color: '#14532d' }}>Manual Milk Production Parameters</h3>
          </div>
          <p className="text-base text-gray-500 mb-6">
            Enter animal details manually to estimate milk production and quality without uploading an image.
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            {/* Animal type */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>Animal Type *</label>
              <div className="flex gap-3">
                {['Cattle', 'Buffalo'].map((type) => (
                  <button
                    key={type}
                    onClick={() => handleFormChange('animalType', type)}
                    className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all border"
                    style={{
                      backgroundColor: form.animalType === type ? '#166534' : '#ffffff',
                      color: form.animalType === type ? '#ffffff' : '#374151',
                      borderColor: form.animalType === type ? '#166534' : '#e5e7eb',
                    }}
                  >
                    {type === 'Cattle' ? '🐄' : '🐃'} {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Breed */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>Breed *</label>
              <div className="relative">
                <select
                  value={form.breed}
                  onChange={(e) => handleFormChange('breed', e.target.value)}
                  className="w-full appearance-none border rounded-lg px-4 py-3 text-base pr-10 focus:outline-none focus:ring-2 bg-white"
                  style={{ borderColor: '#e5e7eb', color: form.breed ? '#111827' : '#9ca3af' }}
                >
                  <option value="">Select breed…</option>
                  {formBreeds.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>Age (years) *</label>
              <input
                type="number"
                min={1} max={20}
                value={form.age}
                onChange={(e) => handleFormChange('age', e.target.value)}
                placeholder="e.g. 4"
                className="w-full border rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2"
                style={{ borderColor: '#e5e7eb' }}
              />
            </div>

            {/* Lactation */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>Lactation Number *</label>
              <input
                type="number"
                min={1} max={12}
                value={form.lactation}
                onChange={(e) => handleFormChange('lactation', e.target.value)}
                placeholder="e.g. 2"
                className="w-full border rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2"
                style={{ borderColor: '#e5e7eb' }}
              />
            </div>

            {/* Body weight */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>Body Weight (kg)</label>
              <input
                type="number"
                min={100} max={900}
                value={form.weight}
                onChange={(e) => handleFormChange('weight', e.target.value)}
                placeholder="e.g. 350"
                className="w-full border rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2"
                style={{ borderColor: '#e5e7eb' }}
              />
            </div>

            {/* State */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>State / Region</label>
              <div className="relative">
                <select
                  value={form.state}
                  onChange={(e) => handleFormChange('state', e.target.value)}
                  className="w-full appearance-none border rounded-lg px-4 py-3 text-base pr-10 focus:outline-none focus:ring-2 bg-white"
                  style={{ borderColor: '#e5e7eb', color: form.state ? '#111827' : '#9ca3af' }}
                >
                  <option value="">Select state…</option>
                  {indianStates.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Feeding */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>Feeding Quality</label>
              <div className="flex flex-wrap gap-2">
                {feedingOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleFormChange('feeding', opt)}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium transition-all border"
                    style={{
                      backgroundColor: form.feeding === opt ? '#166534' : '#ffffff',
                      color: form.feeding === opt ? '#ffffff' : '#374151',
                      borderColor: form.feeding === opt ? '#166534' : '#e5e7eb',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Error */}
          {formError && (
            <div className="mt-4 flex items-center gap-2 px-4 py-3 rounded-lg text-sm"
              style={{ backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}>
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {formError}
            </div>
          )}

          <button
            onClick={submitForm}
            className="mt-6 flex items-center gap-2 px-7 py-3.5 rounded-lg text-base font-semibold transition-all hover:opacity-90"
            style={{ backgroundColor: '#166534', color: '#ffffff' }}
          >
            <Calculator className="w-4 h-4" />
            Calculate Milk Production &amp; Quality
            <BarChart3 className="w-4 h-4" />
          </button>
        </div>

        {/* ── Milk Output ─────────────────────────────────────────────────── */}
        <div ref={milkOutputRef}>
          {milkOutput && (
            <MilkOutputCard
              milkData={milkOutput.data}
              breed={milkOutput.breed}
              source={milkOutput.source}
              onClear={clearMilkOutput}
            />
          )}
        </div>
      </div>
    </section>
  )
}
