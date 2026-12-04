import { useState, useCallback, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import {
  X,
  Calendar,
  MapPin,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { packagesData } from '../data/packagesData'
import PackageCarousel from './PackageCarousel'
import './FeaturedPackagesSection.css'

export default function FeaturedPackagesSection() {
  const navigate = useNavigate()
  const [carouselApi, setCarouselApi] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)
  const [scrollSnaps, setScrollSnaps] = useState([])
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [isCarouselPaused, setIsCarouselPaused] = useState(false)

  // Wishlist state with local storage persistence
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('mt_wishlist_packages')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const sectionRef = useRef(null)
  const headerRef = useRef(null)

  const toggleWishlist = useCallback((id) => {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      try {
        localStorage.setItem('mt_wishlist_packages', JSON.stringify(next))
      } catch {}
      return next
    })
  }, [])

  // Handle slide change from Embla Carousel
  const handleSlideChange = useCallback((index, api) => {
    setCurrentIndex(index)
    if (api) {
      setCanScrollPrev(api.canScrollPrev())
      setCanScrollNext(api.canScrollNext())
      setScrollSnaps(api.scrollSnapList())
    }
  }, [])

  // Update scroll snaps when carousel API is initialized
  useEffect(() => {
    if (!carouselApi) return
    setScrollSnaps(carouselApi.scrollSnapList())
    setCanScrollPrev(carouselApi.canScrollPrev())
    setCanScrollNext(carouselApi.canScrollNext())
  }, [carouselApi])

  useEffect(() => {
    if (!carouselApi || isCarouselPaused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const intervalId = window.setInterval(() => {
      if (carouselApi.canScrollNext()) {
        carouselApi.scrollNext()
      } else {
        carouselApi.scrollTo(0)
      }
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [carouselApi, isCarouselPaused])

  // Navigation callbacks
  const scrollPrev = useCallback(() => {
    if (carouselApi) carouselApi.scrollPrev()
  }, [carouselApi])

  const scrollNext = useCallback(() => {
    if (carouselApi) carouselApi.scrollNext()
  }, [carouselApi])

  const scrollTo = useCallback((index) => {
    if (carouselApi) carouselApi.scrollTo(index)
  }, [carouselApi])

  // GSAP Entrance Animations
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Header entrance animation
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: sectionRef.current
              ? {
                  trigger: sectionRef.current,
                  start: 'top 82%',
                  once: true,
                }
              : undefined,
          }
        )
      }

      // Carousel cards staggered reveal
      gsap.fromTo(
        '.package-carousel__slide',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: sectionRef.current
            ? {
                trigger: '.packages-carousel-wrapper',
                start: 'top 85%',
                once: true,
              }
            : undefined,
          delay: 0.1,
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Package modal enquiry action
  const handleEnquirePackage = (pkg) => {
    setSelectedPackage(null)
    // Smooth scroll to customize package planner if available on page or navigate to packages
    const customizeEl = document.getElementById('customize-package')
    if (customizeEl) {
      customizeEl.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.location.href = '/packages#customize-package'
    }
  }

  return (
    <section
      className="packages-section"
      id="packages"
      ref={sectionRef}
      aria-label="Popular Tour Packages"
    >
      <div className="packages-container">
        {/* ── Section Header Row: Eyebrow + Heading (Left) & View All Link (Right) ── */}
        <div className="packages-header" ref={headerRef}>
          <div className="packages-header__left">
            <div className="packages-eyebrow">
              <span className="packages-eyebrow__dash" aria-hidden="true" />
              <span>OUR TOUR PACKAGES</span>
            </div>
            <h2 className="packages-heading">Popular Tour Packages</h2>
            <svg
              className="packages-heading__flourish"
              width="142"
              height="10"
              viewBox="0 0 142 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1 3.5C38 8.5 106 9.5 141 2C106 6.5 42 6.5 1 3.5Z"
                fill="url(#goldSwooshGrad)"
              />
              <defs>
                <linearGradient id="goldSwooshGrad" x1="1" y1="5" x2="141" y2="5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#D4AF55" stopOpacity="0.3" />
                  <stop offset="0.4" stopColor="#D4AF55" />
                  <stop offset="1" stopColor="#D4AF55" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="packages-header__right">
            <Link to="/packages" className="packages-view-all-link">
              <span>View All Packages</span>
              <ArrowRight size={15} className="packages-view-all-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* ── Horizontal Carousel Wrapper with Floating Side Arrows ── */}
        <div
          className="packages-carousel-wrapper"
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={(event) => {
            setIsCarouselPaused(event.currentTarget.contains(document.activeElement))
          }}
          onFocusCapture={() => setIsCarouselPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsCarouselPaused(event.currentTarget.matches(':hover'))
            }
          }}
        >
          {/* Previous Arrow Button */}
          <button
            type="button"
            className="packages-nav-btn packages-nav-btn--prev"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Previous tour packages"
          >
            <ChevronLeft size={20} strokeWidth={2.4} />
          </button>

          {/* Embla Carousel Component with exactly 4 visible cards on desktop */}
          <PackageCarousel
            packages={packagesData}
            onSelectPackage={(pkg) => navigate(`/packages/${pkg.slug}`)}
            setCarouselApi={setCarouselApi}
            onSlideChange={handleSlideChange}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
          />

          {/* Next Arrow Button */}
          <button
            type="button"
            className="packages-nav-btn packages-nav-btn--next"
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Next tour packages"
          >
            <ChevronRight size={20} strokeWidth={2.4} />
          </button>
        </div>

        {/* ── Minimal Carousel Progress Indicator (4 Segmented Bars as per Reference) ── */}
        <div
          className="packages-progress-bar"
          role="tablist"
          aria-label="Tour packages carousel pagination"
        >
          {[0, 1, 2, 3].map((segmentIndex) => {
            const totalSnaps = scrollSnaps.length || 1
            const activeSegment =
              totalSnaps > 1
                ? Math.min(3, Math.round((currentIndex / (totalSnaps - 1)) * 3))
                : 0
            const isActive = segmentIndex === activeSegment

            return (
              <button
                key={segmentIndex}
                type="button"
                className={`packages-progress-segment ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  if (scrollSnaps.length > 0) {
                    const targetSnap = Math.round(
                      (segmentIndex / 3) * (scrollSnaps.length - 1)
                    )
                    scrollTo(targetSnap)
                  }
                }}
                aria-label={`Jump to package slide group ${segmentIndex + 1}`}
                role="tab"
                aria-selected={isActive}
              />
            )
          })}
        </div>
      </div>

      {/* ── Package Detail Modal (Interactive Discovery) ──────────── */}
      {selectedPackage && (
        <div
          className="pkg-modal-backdrop"
          onClick={() => setSelectedPackage(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pkg-modal-title"
        >
          <div className="pkg-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="pkg-modal__close"
              onClick={() => setSelectedPackage(null)}
              aria-label="Close package details"
            >
              <X size={20} />
            </button>

            <div
              className="pkg-modal__cover"
              style={{ backgroundImage: `url(${selectedPackage.image})` }}
            >
              <div className="pkg-modal__cover-overlay" />
              <div className="pkg-modal__cover-info">
                <span className="pkg-modal__badge">{selectedPackage.badge}</span>
                <h3 id="pkg-modal-title" className="pkg-modal__title">
                  {selectedPackage.title}
                </h3>
                <div className="pkg-modal__meta-row">
                  <span>
                    <Calendar size={13} /> {selectedPackage.duration}
                  </span>
                  <span>
                    <MapPin size={13} /> {selectedPackage.destination}
                  </span>
                </div>
              </div>
            </div>

            <div className="pkg-modal__body">
              <p className="pkg-modal__desc">{selectedPackage.description}</p>

              <div className="pkg-modal__highlights">
                <h4 className="pkg-modal__h4">
                  <Sparkles size={14} /> Package Highlights
                </h4>
                <ul className="pkg-modal__list">
                  {selectedPackage.highlights.map((h, i) => (
                    <li key={i} className="pkg-modal__list-item">
                      <CheckCircle2 size={14} className="pkg-modal__check" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pkg-modal__actions">
                <button
                  className="pkg-modal__btn-primary"
                  onClick={() => handleEnquirePackage(selectedPackage)}
                >
                  Enquire About This Tour
                  <ArrowRight size={15} />
                </button>
                <button
                  className="pkg-modal__btn-secondary"
                  onClick={() => setSelectedPackage(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
