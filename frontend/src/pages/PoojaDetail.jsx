import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { poojasApi, API_BASE_URL } from '../services/api'

const CATEGORY_LABELS = {
  GRIHA_PRAVESH: 'Griha Pravesh',
  WEDDING: 'Wedding',
  FESTIVAL: 'Festival',
  ANCESTRAL: 'Ancestral',
  GENERAL: 'General',
  VASTU: 'Vastu',
  OTHER: 'Other',
}

export default function PoojaDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [pooja, setPooja] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    poojasApi
      .get(id)
      .then((res) => setPooja(res.data))
      .catch(() => setPooja(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="animate-pulse rounded-2xl bg-sacred-maroon/10 h-80 mb-8" />
        <div className="space-y-4">
          <div className="h-8 bg-sacred-maroon/10 rounded w-2/3" />
          <div className="h-4 bg-sacred-maroon/10 rounded w-full" />
          <div className="h-4 bg-sacred-maroon/10 rounded w-full" />
        </div>
      </div>
    )
  }

  if (!pooja) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-sacred-maroon">Pooja not found.</p>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">Back to Home</button>
      </div>
    )
  }

  const imageUrl = (() => {
    if (!pooja.image) return null
    const p = String(pooja.image)
    if (p.includes('unsplash')) return null
    if (p.startsWith('http')) return p
    const base = API_BASE_URL || ''
    const path = p.startsWith('media/') ? p : 'media/' + p
    return base ? `${base.replace(/\/$/, '')}/${path}` : '/' + path
  })()
  const categoryLabel = CATEGORY_LABELS[pooja.category] || pooja.category

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-2xl overflow-hidden shadow-card bg-white border border-sacred-maroon/5 animate-fade-in">
        <div className={imageUrl ? 'grid md:grid-cols-2 gap-0' : ''}>
          {imageUrl && (
            <div className="relative aspect-[4/3] md:aspect-square md:min-h-[400px] bg-sacred-cream overflow-hidden">
              <img
                src={imageUrl}
                alt={pooja.name}
                className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
              />
              <span className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-sacred-maroon text-white text-sm font-medium">
                {categoryLabel}
              </span>
            </div>
          )}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            {!imageUrl && (
              <span className="inline-block px-3 py-1.5 rounded-xl bg-sacred-maroon text-white text-sm font-medium mb-4">
                {categoryLabel}
              </span>
            )}
            <h1 className="font-display text-3xl md:text-4xl font-bold text-sacred-deep">
              {pooja.name}
            </h1>
            <div className="mt-4 flex items-center gap-4 text-sacred-deep/70">
              <span className="text-sacred-gold font-semibold text-lg">₹{Number(pooja.base_price).toLocaleString()}</span>
              <span>{pooja.duration_minutes} min</span>
              {pooja.requires_samagri && (
                <span className="text-xs bg-sacred-maroon/10 text-sacred-maroon px-2 py-1 rounded">Samagri required</span>
              )}
            </div>
            <p className="mt-6 text-sacred-deep/80 leading-relaxed">
              {pooja.description}
            </p>
            <button
              onClick={() => navigate(`/book/${pooja.id}`)}
              className="btn-primary mt-8 w-full md:w-auto px-8 py-4"
            >
              Book This Pooja
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
