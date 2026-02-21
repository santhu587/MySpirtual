import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { bookingsApi, panditsApi, poojasApi } from '../services/api'

const STATUS_BADGE = (s) =>
  s === 'CONFIRMED' || s === 'COMPLETED' ? 'bg-emerald-100 text-emerald-800' : s === 'CANCELLED' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'

export default function Admin() {
  const [bookings, setBookings] = useState([])
  const [pandits, setPandits] = useState([])
  const [poojas, setPoojas] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('bookings')
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const [bRes, pRes, poojaRes] = await Promise.allSettled([
          bookingsApi.list(),
          panditsApi.list(),
          poojasApi.list(),
        ])
        setBookings(bRes.status === 'fulfilled' ? (bRes.value.data.results || bRes.value.data || []) : [])
        setPandits(pRes.status === 'fulfilled' ? (pRes.value.data.results || pRes.value.data || []) : [])
        setPoojas(poojaRes.status === 'fulfilled' ? (poojaRes.value.data.results || poojaRes.value.data || []) : [])
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="h-10 w-48 bg-sacred-maroon/10 rounded animate-pulse mb-8" />
        <div className="h-96 bg-sacred-maroon/5 rounded-2xl animate-pulse" />
      </div>
    )
  }

  const tabs = [
    { id: 'bookings', label: 'Bookings', count: bookings.length },
    { id: 'pandits', label: 'Pandits', count: pandits.length },
    { id: 'poojas', label: 'Poojas', count: poojas.length },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-2xl bg-gradient-to-br from-sacred-maroon/10 to-sacred-gold/10 border border-sacred-maroon/10 p-6 md:p-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-sacred-deep">Admin Dashboard</h1>
            <p className="mt-1 text-sacred-deep/70">Manage bookings, pandits, and poojas. Assign pandits and update status from Django Admin.</p>
          </div>
          <a
            href={import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/admin/` : 'http://localhost:8000/admin/'}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm shrink-0"
          >
            Open Django Admin →
          </a>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-white/80 border border-sacred-maroon/10 p-4">
            <p className="text-sm text-sacred-deep/70">Total Orders</p>
            <p className="text-2xl font-bold text-sacred-deep mt-1">{bookings.length}</p>
          </div>
          <div className="rounded-xl bg-white/80 border border-sacred-maroon/10 p-4">
            <p className="text-sm text-sacred-deep/70">Pandits</p>
            <p className="text-2xl font-bold text-sacred-deep mt-1">{pandits.length}</p>
          </div>
          <div className="rounded-xl bg-white/80 border border-sacred-maroon/10 p-4">
            <p className="text-sm text-sacred-deep/70">Poojas</p>
            <p className="text-2xl font-bold text-sacred-deep mt-1">{poojas.length}</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-amber-800 mb-6">
          Some data could not be loaded (e.g. login required). Use Django Admin for full control.
        </div>
      )}

      <div className="flex gap-2 border-b border-sacred-maroon/10 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-t-xl font-medium transition ${
              activeTab === tab.id
                ? 'bg-sacred-maroon text-white'
                : 'text-sacred-deep/70 hover:bg-sacred-maroon/10 hover:text-sacred-deep'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-card border border-sacred-maroon/5 overflow-hidden animate-fade-in">
        {activeTab === 'bookings' && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-sacred-maroon/5 border-b border-sacred-maroon/10">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-sacred-deep">ID</th>
                  <th className="text-left py-4 px-6 font-semibold text-sacred-deep">User</th>
                  <th className="text-left py-4 px-6 font-semibold text-sacred-deep">Pooja</th>
                  <th className="text-left py-4 px-6 font-semibold text-sacred-deep">Date / Time</th>
                  <th className="text-left py-4 px-6 font-semibold text-sacred-deep">Address</th>
                  <th className="text-left py-4 px-6 font-semibold text-sacred-deep">Amount</th>
                  <th className="text-left py-4 px-6 font-semibold text-sacred-deep">Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-sacred-deep">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sacred-maroon/5">
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-sacred-deep/60">
                      No bookings. Assign pandits and update status from Django Admin.
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-sacred-cream/50 transition">
                      <td className="py-4 px-6 font-mono text-sm">{b.id}</td>
                      <td className="py-4 px-6 text-sm">{b.user_display || b.user || '-'}</td>
                      <td className="py-4 px-6">{b.pooja_detail?.name || '-'}</td>
                      <td className="py-4 px-6 text-sm">{b.booking_date} {b.booking_time}</td>
                      <td className="py-4 px-6 text-sm max-w-[200px] truncate" title={b.address}>{b.address || '-'}</td>
                      <td className="py-4 px-6">₹{Number(b.total_amount).toLocaleString()}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_BADGE(b.status)}`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${b.payment_status === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {b.payment_status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'pandits' && (
          <div className="p-6">
            <p className="text-xs text-sacred-deep/60 mb-4">Verified pandits shown here. To see all registrations and approve new pandits, use <strong>Django Admin</strong>.</p>
            {pandits.length === 0 ? (
              <p className="text-center text-sacred-deep/60 py-8">No verified pandits yet. New registrations appear in Django Admin for approval.</p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pandits.map((p) => (
                  <div key={p.id} className="rounded-xl border border-sacred-maroon/10 p-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-sacred-gold/20 flex items-center justify-center font-display font-semibold text-sacred-maroon">
                      {p.full_name?.charAt(0) || 'P'}
                    </div>
                    <div>
                      <p className="font-medium text-sacred-deep">{p.full_name}</p>
                      <p className="text-sm text-sacred-deep/70">{p.district || p.sampradaya || '—'}</p>
                      <p className="text-xs text-sacred-gold">{p.experience_years} yrs exp</p>
                      {p.is_verified && <span className="text-xs text-emerald-600">Verified</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'poojas' && (
          <div className="p-6">
            {poojas.length === 0 ? (
              <p className="text-center text-sacred-deep/60 py-8">No poojas. Run seed_poojas.</p>
            ) : (
              <ul className="divide-y divide-sacred-maroon/5">
                {poojas.map((p) => (
                  <li key={p.id} className="py-3 flex items-center justify-between">
                    <div>
                      <span className="font-medium text-sacred-deep">{p.name}</span>
                      <span className="ml-2 text-sm text-sacred-deep/60">₹{Number(p.base_price).toLocaleString()}</span>
                    </div>
                    <Link to={`/pooja/${p.id}`} className="text-sacred-maroon text-sm hover:underline">View</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
