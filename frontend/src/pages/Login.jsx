import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authApi } from '../services/api'

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'
  const { login } = useAuth()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await authApi.login(form)
      const access = data.access
      const refresh = data.refresh
      if (access) localStorage.setItem('accessToken', access)
      if (refresh) localStorage.setItem('refreshToken', refresh)
      const meRes = await authApi.me()
      login(meRes.data, access)
      navigate(redirect, { replace: true })
    } catch (err) {
      setError(err.response?.data?.detail || err.response?.data?.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-card border border-sacred-maroon/5 p-6 md:p-8">
        <h1 className="font-display text-2xl font-bold text-sacred-deep">Login</h1>
        <p className="mt-1 text-sacred-deep/70 text-sm">Sign in to book poojas and manage your bookings.</p>
        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-800 text-sm">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-sacred-deep mb-1.5">Username</label>
            <input
              type="text"
              value={form.username}
              onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))}
              required
              autoComplete="username"
              className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-sacred-deep mb-1.5">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              required
              autoComplete="current-password"
              className="w-full px-4 py-3 rounded-xl border border-sacred-maroon/20 focus:border-sacred-maroon focus:ring-2 focus:ring-sacred-maroon/20 outline-none transition"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3 disabled:opacity-60">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-sacred-deep/70">
          Don&apos;t have an account? <Link to="/register" className="text-sacred-maroon font-medium hover:underline">Register</Link>
        </p>
      </div>
    </div>
  )
}
