import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Footer() {
  const { isAuthenticated } = useAuth()
  return (
    <footer className="bg-sacred-deep text-sacred-cream mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="font-display text-xl font-semibold text-sacred-gold">
              MySpiritual
            </Link>
            <p className="mt-3 text-sacred-cream/80 text-sm max-w-sm">
              Book verified pandits for poojas and rituals at home. Traditional ceremonies, modern convenience.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sacred-gold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-sacred-cream/80">
              <li><Link to="/" className="hover:text-sacred-cream transition">Poojas</Link></li>
              <li><Link to="/pandits" className="hover:text-sacred-cream transition">Our Pandits</Link></li>
              <li><Link to="/pandit-onboarding" className="hover:text-sacred-cream transition">Become a Pandit</Link></li>
              <li><Link to="/login" className="hover:text-sacred-cream transition">Login</Link></li>
              <li><Link to="/register" className="hover:text-sacred-cream transition">Register</Link></li>
              <li><Link to="/my-bookings" className="hover:text-sacred-cream transition">My Bookings</Link></li>
              {!isAuthenticated && <li><Link to="/admin" className="hover:text-sacred-cream transition">Admin</Link></li>}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sacred-gold mb-3">Contact</h4>
            <p className="text-sm text-sacred-cream/80">support@myspiritual.com</p>
            <p className="text-sm text-sacred-cream/80 mt-1">+91 98765 43210</p>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-sacred-cream/10 text-center text-sm text-sacred-cream/60">
          © {new Date().getFullYear()} MySpiritual. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
