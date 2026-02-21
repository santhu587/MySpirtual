import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function BookingForm({ pooja, onSubmit }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    booking_date: '',
    booking_time: '09:00',
    address: '',
    district: '',
    total_amount: pooja?.base_price ?? '',
  })
  useEffect(() => {
    if (pooja?.base_price != null) setForm((prev) => ({ ...prev, total_amount: pooja.base_price }))
  }, [pooja?.base_price])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSubmit) onSubmit(form)
    else navigate('/my-bookings')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-sacred-deep mb-1.5">Date</label>
        <input
          type="date"
          name="booking_date"
          value={form.booking_date}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-sacred-deep mb-1.5">Time</label>
        <input
          type="time"
          name="booking_time"
          value={form.booking_time}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-sacred-deep mb-1.5">Address</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          required
          rows={3}
          placeholder="Full address for the pooja"
          className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition resize-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-sacred-deep mb-1.5">District</label>
        <input
          type="text"
          name="district"
          value={form.district}
          onChange={handleChange}
          required
          placeholder="e.g. Bangalore Urban"
          className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-sacred-deep mb-1.5">Amount (₹) – from pooja</label>
        <input
          type="number"
          name="total_amount"
          value={form.total_amount}
          onChange={handleChange}
          required
          min="1"
          step="0.01"
          readOnly
          className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 bg-sacred-cream/50 cursor-not-allowed"
        />
      </div>
      <button type="submit" className="btn-primary w-full py-4 text-base">
        Confirm Booking
      </button>
    </form>
  )
}
