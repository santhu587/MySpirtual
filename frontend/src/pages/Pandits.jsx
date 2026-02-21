import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { panditsApi } from '../services/api'
import PanditCard from '../components/PanditCard'

export default function Pandits() {
  const [pandits, setPandits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    panditsApi
      .list()
      .then((res) => setPandits(res.data.results || res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-32 rounded-2xl bg-sacred-maroon/10 animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <p className="text-sacred-maroon">Could not load pandits.</p>
        <p className="text-sm text-sacred-deep/60 mt-2">{error}</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <section className="mb-10">
        <h1 className="font-display text-3xl font-bold text-sacred-deep">Our Pandits</h1>
        <p className="mt-2 text-sacred-deep/70">
          Verified pandits available for your pooja bookings. Admin assigns a pandit after you book.
        </p>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pandits.map((p) => (
          <PanditCard key={p.id} pandit={p} />
        ))}
      </div>
      {pandits.length === 0 && (
        <div className="text-center py-16 rounded-2xl bg-sacred-cream/50 border border-sacred-maroon/10">
          <p className="text-sacred-deep/70">No verified pandits yet.</p>
          <p className="text-sm text-sacred-deep/60 mt-1">Approved pandits will appear here. Interested? <Link to="/pandit-onboarding" className="text-sacred-maroon font-medium hover:underline">Become a Pandit</Link>.</p>
        </div>
      )}
    </div>
  )
}
