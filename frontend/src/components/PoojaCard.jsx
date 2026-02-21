import { Link } from 'react-router-dom'

const CATEGORY_LABELS = {
  GRIHA_PRAVESH: 'Griha Pravesh',
  WEDDING: 'Wedding',
  FESTIVAL: 'Festival',
  ANCESTRAL: 'Ancestral',
  GENERAL: 'General',
  VASTU: 'Vastu',
  OTHER: 'Other',
}

const POOJA_IMAGES = {
  1: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=600',
  2: 'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=600',
  3: 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=600',
  4: 'https://images.unsplash.com/photo-1609487174658-038ba2b56d66?w=600',
  5: 'https://images.unsplash.com/photo-1626621341513-9c3a2b4b2b2b?w=600',
  6: 'https://images.unsplash.com/photo-1567591414240-e8b1a2e9a8b8?w=600',
  7: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600',
  8: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600',
  9: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600',
  10: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600',
}

function getPoojaImageUrl(pooja) {
  if (!pooja?.image) return POOJA_IMAGES[pooja?.id] || 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=600'
  const p = pooja.image
  if (p.startsWith('http') || p.startsWith('/')) return p
  return (p.startsWith('media/') ? '/' + p : '/media/' + p)
}

export default function PoojaCard({ pooja }) {
  const imageUrl = getPoojaImageUrl(pooja)
  const categoryLabel = CATEGORY_LABELS[pooja.category] || pooja.category

  return (
    <Link
      to={`/pooja/${pooja.id}`}
      className="group block rounded-2xl overflow-hidden bg-white shadow-soft card-hover border border-sacred-maroon/5"
    >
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
      <div className="p-5">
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
