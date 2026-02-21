import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { bookingsApi } from '../services/api'

const STATUS_STYLES = {
  PENDING: 'bg-amber-100 text-amber-800',
  CONFIRMED: 'bg-emerald-100 text-emerald-800',
  COMPLETED: 'bg-slate-100 text-slate-700',
  CANCELLED: 'bg-red-100 text-red-800',
}

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    bookingsApi
      .list()
      .then((res) => setBookings(res.data.results || res.data || []))
      .catch((err) => {
        setError(err.response?.status === 401 ? 'Please log in to see your bookings.' : err.message)
        setBookings([])
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-2xl bg-sacred-maroon/10 animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-3xl font-bold text-sacred-deep mb-8">My Bookings</h1>

      {error && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 text-amber-800 mb-8">
          <p>{error}</p>
          <p className="text-sm mt-2 text-amber-700">Login and payment are not integrated yet. You can still browse and use the booking form.</p>
        </div>
      )}

      {bookings.length === 0 && !error && (
        <div className="rounded-2xl bg-white shadow-soft border border-sacred-maroon/5 p-12 text-center">
          <p className="text-sacred-deep/70">You have no bookings yet.</p>
          <Link to="/" className="btn-primary mt-4 inline-flex">Browse Poojas</Link>
        </div>
      )}

      <div className="space-y-4">
        {bookings.map((b) => (
          <div
            key={b.id}
            className="rounded-2xl bg-white shadow-soft border border-sacred-maroon/5 p-6 flex flex-wrap items-center justify-between gap-4 card-hover"
          >
            <div>
              <h3 className="font-display font-semibold text-sacred-deep">
                {b.pooja_detail?.name || `Booking #${b.id}`}
              </h3>
              <p className="text-sm text-sacred-deep/70 mt-1">
                {b.booking_date} · {b.booking_time} · ₹{Number(b.total_amount).toLocaleString()}
              </p>
              <p className="text-xs text-sacred-deep/60 mt-1">{b.address}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${STATUS_STYLES[b.status] || STATUS_STYLES.PENDING}`}>
                {b.status}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${b.payment_status === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                {b.payment_status}
              </span>
              <Link to={`/pooja/${b.pooja}`} className="btn-secondary text-sm py-2 px-4">
                View Pooja
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
