export default function PanditCard({ pandit }) {
  const imageUrl = pandit.profile_image || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(pandit.full_name) + '&background=c9a227&color=fff&size=200'

  return (
    <div className="rounded-2xl overflow-hidden bg-white shadow-soft border border-sacred-maroon/5 p-4 card-hover">
      <div className="flex gap-4">
        <div className="w-16 h-16 rounded-xl overflow-hidden bg-sacred-cream flex-shrink-0">
          <img
            src={imageUrl}
            alt={pandit.full_name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-display font-semibold text-sacred-deep">{pandit.full_name}</h4>
          <p className="text-sm text-sacred-deep/70 mt-0.5">{pandit.district || pandit.sampradaya || '—'}</p>
          <p className="text-xs text-sacred-gold mt-1">{pandit.experience_years} years experience</p>
          {pandit.is_verified && (
            <span className="inline-block mt-2 px-2 py-0.5 rounded bg-green-100 text-green-800 text-xs">
              Verified
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
