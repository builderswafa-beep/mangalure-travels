import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, Bell, User } from 'lucide-react'
import { openPlanTripModal } from './PlanTripModal'
import './Navbar.css'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Packages', href: '/packages' },
  { label: 'Explore Mangalore', href: '/explore' },
  { label: 'Travel Journal', href: '/travel-journal' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isLinkActive = (href) => {
    if (href === '/') {
      return location.pathname === '/'
    }
    if (href === '/destinations') {
      return location.pathname.startsWith('/destinations')
    }
    if (href === '/explore') {
      return location.pathname === '/explore' || location.pathname.startsWith('/explore-mangalore')
    }
    if (href === '/travel-journal') {
      return location.pathname === '/travel-journal' || location.pathname === '/journal' || location.pathname === '/travel-guides'
    }
    if (href === '/contact') {
      return location.pathname === '/contact' || location.pathname === '/contact-us'
    }
    if (href.startsWith('/#')) {
      return false
    }
    const cleanPath = href.split('#')[0]
    return location.pathname === cleanPath || location.pathname.startsWith(`${cleanPath}/`)
  }

  const handleLinkClick = (e, href) => {
    setMobileOpen(false)
    if (href === '/') {
      e.preventDefault()
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        navigate('/')
      }
    } else if (href.startsWith('/#')) {
      e.preventDefault()
      if (location.pathname === '/') {
        const hash = href.replace('/#', '#')
        const target = document.querySelector(hash)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      } else {
        navigate(href)
      }
    } else if (href.includes('#')) {
      e.preventDefault()
      const [path, hash] = href.split('#')
      if (location.pathname === path) {
        const target = document.getElementById(hash)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      } else {
        navigate(href)
      }
    } else {
      e.preventDefault()
      navigate(href)
    }
  }

  const handlePlanTripClick = (e) => {
    e.preventDefault()
    setMobileOpen(false)
    openPlanTripModal()
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" aria-label="MangaloreTravells home">
          <span className="navbar__logo-mark">MT</span>
          <span className="navbar__logo-text">
            Mangalore<strong>Travells</strong>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="navbar__links" aria-label="Primary navigation">
          {navLinks.map(l => {
            const active = isLinkActive(l.href)
            return (
              <a
                key={l.label}
                href={l.href}
                className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
                onClick={(e) => handleLinkClick(e, l.href)}
                aria-current={active ? 'page' : undefined}
              >
                {l.label}
              </a>
            )
          })}
        </nav>

        {/* Desktop actions: utility icons & Plan a Trip CTA */}
        <div className="navbar__actions">
          <div className="navbar__utilities">
            <button
              type="button"
              className="navbar__util-btn navbar__util-btn--bell"
              onClick={() => navigate('/travel-journal')}
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell size={17} />
              <span className="navbar__util-badge">3</span>
            </button>

            <button
              type="button"
              className="navbar__util-btn"
              onClick={() => navigate('/admin')}
              aria-label="User and Admin Dashboard"
              title="User & Admin Dashboard"
            >
              <User size={17} />
            </button>
          </div>

          <a
            href="/packages#customize-package"
            className="navbar__cta"
            onClick={handlePlanTripClick}
          >
            <span>Plan a Trip</span>
            <span className="navbar__cta-arrow">→</span>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="navbar__mobile">
          {navLinks.map(l => {
            const active = isLinkActive(l.href)
            return (
              <a
                key={l.label}
                href={l.href}
                className={`navbar__mobile-link ${active ? 'navbar__mobile-link--active' : ''}`}
                onClick={(e) => handleLinkClick(e, l.href)}
                aria-current={active ? 'page' : undefined}
              >
                {l.label}
              </a>
            )
          })}
          <a
            href="/packages#customize-package"
            className="navbar__mobile-cta"
            onClick={handlePlanTripClick}
          >
            Plan a Trip
          </a>
        </div>
      )}
    </header>
  )
}
