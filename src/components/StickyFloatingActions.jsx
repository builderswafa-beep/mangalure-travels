import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import './StickyFloatingActions.css'

export default function StickyFloatingActions() {
  const location = useLocation()
  const [showBackToTop, setShowBackToTop] = useState(false)

  // Listen to scroll to reveal back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true)
      } else {
        setShowBackToTop(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial check
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Don't render floating consumer support widget on admin dashboard
  if (location.pathname.startsWith('/admin')) {
    return null
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const whatsappHref =
    'https://wa.me/919480123456?text=Hello%20MangaloreTravells%2C%20I%20am%20interested%20in%20planning%20a%20tour%20with%20your%20team.'

  return (
    <aside className="sticky-floating-actions" aria-label="Quick contact and navigation">
      {/* ── Sticky Back to Top Button ────────────────────────────── */}
      <button
        type="button"
        className={`floating-btn floating-btn--back-top ${
          showBackToTop ? 'is-visible' : ''
        }`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        title="Back to Top"
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp size={20} strokeWidth={2.4} className="floating-btn__arrow" />
        <span className="floating-btn__tooltip">Back to Top</span>
      </button>

      {/* ── Sticky WhatsApp Support Button ───────────────────────── */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-btn--whatsapp"
        aria-label="Chat on WhatsApp with MangaloreTravells support"
        title="Chat on WhatsApp"
      >
        {/* Subtle breathing ripple wave */}
        <span className="floating-btn__pulse" aria-hidden="true" />

        {/* WhatsApp Official Vector SVG */}
        <svg
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="floating-btn__wa-icon"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>

        <span className="floating-btn__tooltip floating-btn__tooltip--whatsapp">
          WhatsApp Support
        </span>
      </a>
    </aside>
  )
}
