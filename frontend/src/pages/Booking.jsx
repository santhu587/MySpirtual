import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { poojasApi, bookingsApi } from '../services/api'
import BookingForm from '../components/BookingForm'

export default function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [pooja, setPooja] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    poojasApi
      .get(id)
      .then((res) => setPooja(res.data))
      .catch(() => setPooja(null))
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async (formData) => {
    if (!pooja) return
    setError('')
    setSubmitting(true)
    try {
      const bookingPayload = {
        pooja: pooja.id,
        booking_date: formData.booking_date,
        booking_time: formData.booking_time,
        address: formData.address,
        district: formData.district,
        total_amount: formData.total_amount || pooja.base_price,
      }
      const { data: booking } = await bookingsApi.create(bookingPayload)
      const bookingId = booking?.id
      if (!bookingId) {
        setError('Something went wrong. Please try again.')
        setSubmitting(false)
        return
      }
      navigate(`/booking/success?booking_id=${bookingId}&pooja=${encodeURIComponent(pooja.name)}`, { replace: true })
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.detail || err.message || 'Booking failed.')
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="animate-pulse h-64 bg-sacred-maroon/10 rounded-2xl" />
      </div>
    )
  }

  if (!pooja) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="text-sacred-maroon">Pooja not found.</p>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">Back to Home</button>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-sacred-deep">Book: {pooja.name}</h1>
        <p className="mt-2 text-sacred-deep/70">₹{Number(pooja.base_price).toLocaleString()} · {pooja.duration_minutes} min</p>
      </div>
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-800 text-sm">{error}</div>
      )}
      {submitting && (
        <div className="mb-6 p-4 rounded-xl bg-sacred-maroon/10 text-sacred-maroon text-sm flex items-center gap-2">
          <svg className="animate-spin h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
          Confirming your booking...
        </div>
      )}
      <div className="bg-white rounded-2xl shadow-soft border border-sacred-maroon/5 p-6 md:p-8 animate-slide-up">
        <BookingForm pooja={pooja} onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
