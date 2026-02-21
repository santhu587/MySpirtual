import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setUserMenu(false)
    setOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 bg-sacred-cream/95 backdrop-blur-md border-b border-sacred-maroon/10">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="font-display text-xl font-semibold text-sacred-maroon tracking-tight transition hover:text-sacred-gold"
          >
            MySpiritual
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-sacred-deep/80 hover:text-sacred-maroon font-medium transition"
            >
              Poojas
            </Link>
            <Link
              to="/pandits"
              className="text-sacred-deep/80 hover:text-sacred-maroon font-medium transition"
            >
              Our Pandits
            </Link>
            <Link
              to="/pandit-onboarding"
              className="text-sacred-deep/80 hover:text-sacred-maroon font-medium transition"
            >
              Become a Pandit
            </Link>
            <Link
              to="/my-bookings"
              className="text-sacred-deep/80 hover:text-sacred-maroon font-medium transition"
            >
              My Bookings
            </Link>
            {!isAuthenticated && (
              <Link
                to="/admin"
                className="text-sacred-deep/80 hover:text-sacred-maroon font-medium transition"
              >
                Admin
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenu(!userMenu)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-sacred-maroon/20 hover:bg-sacred-maroon/5 text-sacred-deep text-sm"
                >
                  <span className="hidden sm:inline">{user?.email || user?.username || 'Account'}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {userMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenu(false)} aria-hidden="true" />
                    <div className="absolute right-0 mt-1 py-1 w-48 rounded-xl bg-white shadow-card border border-sacred-maroon/10 z-20">
                      <Link to="/my-bookings" className="block px-4 py-2 text-sm text-sacred-deep hover:bg-sacred-cream" onClick={() => setUserMenu(false)}>My Bookings</Link>
                      <button type="button" onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-sacred-maroon hover:bg-sacred-cream">Logout</button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-secondary text-sm py-2 px-4 hidden sm:inline-flex">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-4 hidden sm:inline-flex">Register</Link>
              </>
            )}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-sacred-deep hover:bg-sacred-maroon/10"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden py-4 border-t border-sacred-maroon/10 animate-fade-in">
            <div className="flex flex-col gap-2">
              <Link to="/" className="py-2 text-sacred-deep/80 hover:text-sacred-maroon" onClick={() => setOpen(false)}>Poojas</Link>
              <Link to="/pandits" className="py-2 text-sacred-deep/80 hover:text-sacred-maroon" onClick={() => setOpen(false)}>Our Pandits</Link>
              <Link to="/pandit-onboarding" className="py-2 text-sacred-deep/80 hover:text-sacred-maroon" onClick={() => setOpen(false)}>Become a Pandit</Link>
              <Link to="/my-bookings" className="py-2 text-sacred-deep/80 hover:text-sacred-maroon" onClick={() => setOpen(false)}>My Bookings</Link>
              {!isAuthenticated && (
                <Link to="/admin" className="py-2 text-sacred-deep/80 hover:text-sacred-maroon" onClick={() => setOpen(false)}>Admin</Link>
              )}
              {!isAuthenticated && (
                <>
                  <Link to="/login" className="py-2 text-sacred-deep/80 hover:text-sacred-maroon" onClick={() => setOpen(false)}>Login</Link>
                  <Link to="/register" className="py-2 text-sacred-maroon font-medium" onClick={() => setOpen(false)}>Register</Link>
                </>
              )}
              {isAuthenticated && (
                <button type="button" onClick={() => { setOpen(false); handleLogout(); }} className="py-2 text-left text-sacred-maroon">Logout</button>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
