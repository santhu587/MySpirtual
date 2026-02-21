import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authApi } from '../services/api'

export default function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({
    username: '',
    phone: '',
    password: '',
    password_confirm: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.password_confirm) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      await authApi.register({
        username: form.username,
        phone: form.phone,
        password: form.password,
        password_confirm: form.password_confirm,
      })
      const { data } = await authApi.login({ username: form.username, password: form.password })
      const access = data.access
      const refresh = data.refresh
      if (access) localStorage.setItem('accessToken', access)
      if (refresh) localStorage.setItem('refreshToken', refresh)
      const meRes = await authApi.me()
      login(meRes.data, access)
      navigate('/', { replace: true })
    } catch (err) {
      const d = err.response?.data
      if (typeof d === 'object') {
        const msg = d.detail || d.username?.[0] || d.phone?.[0] || d.password?.[0] || JSON.stringify(d)
        setError(msg)
      } else {
        setError('Registration failed.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-card border border-sacred-maroon/5 p-6 md:p-8">
        <h1 className="font-display text-2xl font-bold text-sacred-deep">Register</h1>
        <p className="mt-1 text-sacred-deep/70 text-sm">Username, mobile number and password.</p>
        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-800 text-sm">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-sacred-deep mb-1.5">Username *</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              autoComplete="username"
              className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-sacred-deep mb-1.5">Mobile number *</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="e.g. 9876543210"
              className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-sacred-deep mb-1.5">Password *</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-sacred-deep mb-1.5">Confirm password *</label>
            <input
              type="password"
              name="password_confirm"
              value={form.password_confirm}
              onChange={handleChange}
              required
              autoComplete="new-password"
              className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3 disabled:opacity-60">
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-sacred-deep/70">
          Already have an account? <Link to="/login" className="text-sacred-maroon font-medium hover:underline">Login</Link>
        </p>
      </div>
    </div>
  )
}
