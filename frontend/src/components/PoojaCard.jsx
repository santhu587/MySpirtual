import { Link } from 'react-router-dom'
import { API_BASE_URL } from '../services/api'

const CATEGORY_LABELS = {
  GRIHA_PRAVESH: 'Griha Pravesh',
  WEDDING: 'Wedding',
  FESTIVAL: 'Festival',
  ANCESTRAL: 'Ancestral',
  GENERAL: 'General',
  VASTU: 'Vastu',
  OTHER: 'Other',
}

function getPoojaImageUrl(pooja) {
  if (!pooja?.image) return null
  const p = String(pooja.image)
  if (p.includes('unsplash')) return null
  if (p.startsWith('http')) return p
  const base = API_BASE_URL || ''
  const path = p.startsWith('media/') ? p : 'media/' + p
  return base ? `${base.replace(/\/$/, '')}/${path}` : '/' + path
}

export default function PoojaCard({ pooja }) {
  const imageUrl = getPoojaImageUrl(pooja)
  const categoryLabel = CATEGORY_LABELS[pooja.category] || pooja.category

  return (
    <Link
      to={`/pooja/${pooja.id}`}
      className="group block rounded-2xl overflow-hidden bg-white shadow-soft card-hover border border-sacred-maroon/5"
    >
      {imageUrl && (
        <div className="relative aspect-[4/3] overflow-hidden bg-sacred-cream">
          <img
            src={imageUrl}
            alt={pooja.name}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-lg bg-sacred-maroon/90 text-white text-xs font-medium">
              {categoryLabel}
            </span>
          </div>
        </div>
      )}
      <div className="p-5">
        {!imageUrl && (
          <span className="inline-block px-2.5 py-1 rounded-lg bg-sacred-maroon/90 text-white text-xs font-medium mb-3">
            {categoryLabel}
          </span>
        )}
        <h3 className="font-display font-semibold text-lg text-sacred-deep group-hover:text-sacred-maroon transition">
          {pooja.name}
        </h3>
        <p className="mt-2 text-sm text-sacred-deep/70 line-clamp-2">
          {pooja.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sacred-gold font-semibold">
            ₹{Number(pooja.base_price).toLocaleString()}
          </span>
          <span className="text-xs text-sacred-deep/60">{pooja.duration_minutes} min</span>
        </div>
      </div>
    </Link>
  )
}
