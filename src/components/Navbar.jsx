import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Heart, Menu, X, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import Button from './Button'

const publicLinks = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Features', href: '/#features' },
  { label: 'Impact', href: '/#impact' },
  { label: 'Stories', href: '/#testimonials' },
]

const dashboardLinks = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Profile', href: '/profile' },
  { label: 'Rewards', href: '/redeem' },
  { label: 'Chat', href: '/chat' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, signOut } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()

  const isApp = location.pathname !== '/'
  const links = isApp ? dashboardLinks : publicLinks

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
      scrolled ? 'bg-[#0A0A0F]/85 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.3)]' : ''
    }`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center gap-8 py-5">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 text-white font-outfit font-extrabold text-xl tracking-tight no-underline">
          <div className="w-9 h-9 rounded-xl bg-[#E11D48]/15 border border-[#E11D48]/30 flex items-center justify-center flex-shrink-0">
            <Heart size={18} fill="#E11D48" className="text-[#E11D48]" />
          </div>
          Hayat
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 ml-auto list-none m-0 p-0">
          {links.map(link => (
            <li key={link.href}>
              <Link
                to={link.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 no-underline
                  ${location.pathname === link.href
                    ? 'text-white bg-white/8'
                    : 'text-gray-400 hover:text-white hover:bg-white/6'
                  }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <Button variant="ghost" onClick={handleSignOut} size="sm">
              <LogOut size={16} /> Sign Out
            </Button>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Log In</Button>
              <Button variant="primary" size="sm" onClick={() => navigate('/login')}>Join Now</Button>
            </>
          )}
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden ml-auto p-2 text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A0A0F]/95 backdrop-blur-xl border-t border-white/[0.06] px-6 py-4 flex flex-col gap-2">
          {links.map(link => (
            <Link
              key={link.href}
              to={link.href}
              className="text-gray-400 hover:text-white py-3 border-b border-white/5 text-base font-medium no-underline"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <Button variant="danger" fullWidth onClick={handleSignOut} className="mt-3">Sign Out</Button>
          ) : (
            <Button variant="primary" fullWidth onClick={() => { navigate('/login'); setMobileOpen(false) }} className="mt-3">
              Join Now
            </Button>
          )}
        </div>
      )}
    </nav>
  )
}
