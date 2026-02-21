import { useState, useEffect } from 'react'
import { poojasApi } from '../services/api'
import PoojaCard from '../components/PoojaCard'

export default function Home() {
  const [poojas, setPoojas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    poojasApi
      .list()
      .then((res) => setPoojas(res.data.results || res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-2xl overflow-hidden bg-white shadow-soft animate-pulse">
              <div className="aspect-[4/3] bg-sacred-maroon/10" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-sacred-maroon/10 rounded w-3/4" />
                <div className="h-4 bg-sacred-maroon/10 rounded w-full" />
                <div className="h-4 bg-sacred-maroon/10 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <p className="text-sacred-maroon">Could not load poojas. Make sure the backend is running.</p>
        <p className="text-sm text-sacred-deep/60 mt-2">{error}</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="relative py-20 md:py-28 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sacred-maroon/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-sacred-gold/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-sacred-maroon/5 rounded-full blur-3xl pointer-events-none" />
        <h1 className="relative font-display text-4xl md:text-5xl lg:text-6xl font-bold text-sacred-deep animate-slide-up">
          Book Poojas & Rituals
        </h1>
        <p className="relative mt-5 text-lg text-sacred-deep/70 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Choose a ceremony below. Verified pandits will be assigned after booking.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3 text-sm text-sacred-deep/60">
          <span className="px-3 py-1.5 rounded-full bg-white/80 shadow-soft border border-sacred-maroon/5">Griha Pravesh</span>
          <span className="px-3 py-1.5 rounded-full bg-white/80 shadow-soft border border-sacred-maroon/5">Wedding</span>
          <span className="px-3 py-1.5 rounded-full bg-white/80 shadow-soft border border-sacred-maroon/5">Festival</span>
          <span className="px-3 py-1.5 rounded-full bg-white/80 shadow-soft border border-sacred-maroon/5">Ancestral</span>
        </div>
      </section>

      <section className="pb-20">
        <h2 className="font-display text-2xl font-semibold text-sacred-deep mb-8">All Poojas & Rituals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {poojas.map((pooja, i) => (
            <div key={pooja.id} className="animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
              <PoojaCard pooja={pooja} />
            </div>
          ))}
        </div>
        {poojas.length === 0 && (
          <p className="text-center text-sacred-deep/60 py-12">No poojas yet. Run backend seed: <code className="bg-sacred-maroon/10 px-2 py-1 rounded">python manage.py seed_poojas</code></p>
        )}
      </section>
    </div>
  )
}
