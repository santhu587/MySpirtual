import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { panditsApi } from '../services/api'

const SAMPRADAYA_OPTIONS = [
  { value: '', label: 'Select Sampradaya' },
  { value: 'Vaishnava', label: 'Vaishnava' },
  { value: 'Shaiva', label: 'Shaiva' },
  { value: 'Shakta', label: 'Shakta' },
  { value: 'Smarta', label: 'Smarta' },
  { value: 'Gaudiya', label: 'Gaudiya' },
  { value: 'Madhva', label: 'Madhva' },
  { value: 'Sri Vaishnava', label: 'Sri Vaishnava' },
  { value: 'Other', label: 'Other' },
]

export default function PanditOnboarding() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [form, setForm] = useState({
    full_name: '',
    experience_years: '',
    sampradaya: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage({ type: '', text: '' })
    try {
      const exp = form.experience_years === '' ? 0 : parseInt(form.experience_years, 10)
      const payload = {
        full_name: form.full_name.trim(),
        experience_years: Number.isNaN(exp) ? 0 : Math.max(0, exp),
        sampradaya: (form.sampradaya || '').trim(),
      }
      if (!payload.full_name) {
        setMessage({ type: 'error', text: 'Please enter your name.' })
        setSubmitting(false)
        return
      }
      if (!payload.sampradaya) {
        setMessage({ type: 'error', text: 'Please select a sampradaya.' })
        setSubmitting(false)
        return
      }
      const res = await panditsApi.create(payload)
      const data = res?.data
      const idMsg = data?.id ? ` (Application #${data.id})` : ''
      const text = data?.message || `Application submitted.${idMsg} Check Django Admin → Pandits to see your application (unverified). After approval you will appear in Our Pandits.`
      setMessage({ type: 'success', text })
      setForm({ full_name: '', experience_years: '', sampradaya: '' })
    } catch (err) {
      const data = err.response?.data
      let text = 'Submission failed. Please try again.'
      if (data) {
        if (typeof data.detail === 'string') text = data.detail
        else if (typeof data === 'object' && !Array.isArray(data)) {
          const parts = Object.entries(data).map(([k, v]) => (Array.isArray(v) ? v.join(' ') : String(v)))
          if (parts.length) text = parts.join(' ')
        }
      } else if (err.message) text = err.message
      setMessage({ type: 'error', text })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-sacred-deep">Become a Pandit</h1>
        <p className="mt-2 text-sacred-deep/70">
          Submit your details. Admin will verify and approve; once approved you will appear in <strong>Our Pandits</strong>.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-card border border-sacred-maroon/5 p-6 md:p-8 animate-slide-up">
        {message.text && (
          <div
            className={`mb-6 p-4 rounded-xl ${message.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-sacred-deep mb-1.5">Full Name *</label>
            <input
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              required
              placeholder="Your full name"
              className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-sacred-deep mb-1.5">Years of Experience *</label>
            <input
              type="number"
              name="experience_years"
              value={form.experience_years}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
              className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-sacred-deep mb-1.5">Sampradaya *</label>
            <select
              name="sampradaya"
              value={form.sampradaya}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition bg-white"
            >
              {SAMPRADAYA_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-60">
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
            <button type="button" onClick={() => navigate('/')} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
