import { useSearchParams, Link } from 'react-router-dom'

export default function BookingSuccess() {
  const [searchParams] = useSearchParams()
  const bookingId = searchParams.get('booking_id')
  let poojaName = 'Pooja'
  try {
    const p = searchParams.get('pooja')
    if (p) poojaName = decodeURIComponent(p)
  } catch (_) {}

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full text-center animate-fade-in">
        {/* Success icon with ring animation */}
        <div className="relative inline-flex mb-8">
          <div className="absolute inset-0 rounded-full bg-sacred-gold/30 animate-ping opacity-40" style={{ animationDuration: '2s' }} />
          <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/30">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h1 className="font-display text-3xl md:text-4xl font-bold text-sacred-deep animate-slide-up">
          Booked!
        </h1>
        <p className="mt-3 text-lg text-sacred-deep/80 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Your <span className="font-semibold text-sacred-maroon">{poojaName}</span> booking is confirmed.
        </p>
        {bookingId && (
          <p className="mt-2 text-sm text-sacred-deep/60 font-mono bg-sacred-cream/80 inline-block px-3 py-1.5 rounded-lg">
            Booking #{bookingId}
          </p>
        )}

        <div className="mt-8 p-6 rounded-2xl bg-white/80 border border-sacred-maroon/10 shadow-soft text-left animate-slide-up" style={{ animationDelay: '0.15s' }}>
          <p className="text-sm text-sacred-deep/80">
            A pandit will be assigned by our team. You can track status and details in <strong>My Bookings</strong>.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Link
            to="/my-bookings"
            className="btn-primary inline-flex items-center gap-2"
          >
            View My Bookings
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link to="/" className="btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
