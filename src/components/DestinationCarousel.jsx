import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ChevronLeft, ChevronRight, ArrowRight, MapPin, Calendar, Clock, Sparkles, X, CheckCircle2 } from 'lucide-react'
import { carouselDestinations } from '../data/carouselDestinations'
import { isReducedMotion, canHover } from '../utils/motion'
import './DestinationCarousel.css'

const AUTO_SLIDE_DURATION = 4500 // 4.5 seconds per destination
const TOTAL = carouselDestinations.length

export default function DestinationCarousel() {
  const navigate = useNavigate()
  const [activeIdx, setActiveIdx] = useState(0)
  const [bgSlotA, setBgSlotA] = useState(carouselDestinations[0].image)
  const [bgSlotB, setBgSlotB] = useState('')
  const [activeBgSlot, setActiveBgSlot] = useState('A')
  const [isPaused, setIsPaused] = useState(false)
  const [selectedModalDest, setSelectedModalDest] = useState(null)
  
  // Touch & drag gesture tracking
  const touchStartX = useRef(null)
  const touchEndX = useRef(null)
  const isDraggingRef = useRef(false)
  const autoPlayTimer = useRef(null)

  // Scroll entrance animation
  useEffect(() => {
    if (isReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dest-section__eyebrow, .dest-section__title, .dest-section__subtitle',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#destinations',
            start: 'top 82%',
            once: true,
          }
        }
      )

      gsap.fromTo(
        '.dest-carousel',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#destinations',
            start: 'top 78%',
            once: true,
          },
          delay: 0.15,
        }
      )
    })

    return () => ctx.revert()
  }, [])

  // 3D Tilt handlers for active card
  const handleActiveCardMouseMove = (e) => {
    if (isReducedMotion() || !canHover()) return
    const card = e.currentTarget
    const inner = card.querySelector('.dest-card__tilt-wrapper')
    if (!inner) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    const rotY = (x * 4).toFixed(2)
    const rotX = (-y * 4).toFixed(2)
    inner.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-5px)`
  }

  const handleActiveCardMouseLeave = (e) => {
    const card = e.currentTarget
    const inner = card.querySelector('.dest-card__tilt-wrapper')
    if (inner) {
      inner.style.transform = ''
    }
  }

  // Double-buffer background crossfade
  const updateBackground = useCallback((nextIdx) => {
    const nextImg = carouselDestinations[nextIdx].image
    if (activeBgSlot === 'A') {
      setBgSlotB(nextImg)
      setActiveBgSlot('B')
    } else {
      setBgSlotA(nextImg)
      setActiveBgSlot('A')
    }
  }, [activeBgSlot])

  // Move to next slide
  const nextSlide = useCallback(() => {
    setActiveIdx((prev) => {
      const next = (prev + 1) % TOTAL
      updateBackground(next)
      return next
    })
  }, [updateBackground])

  // Move to prev slide
  const prevSlide = useCallback(() => {
    setActiveIdx((prev) => {
      const next = (prev - 1 + TOTAL) % TOTAL
      updateBackground(next)
      return next
    })
  }, [updateBackground])

  // Direct select
  const selectSlide = useCallback((index) => {
    if (index === activeIdx) return
    setActiveIdx(index)
    updateBackground(index)
  }, [activeIdx, updateBackground])

  // Auto-play timer
  useEffect(() => {
    if (isPaused || selectedModalDest) return

    autoPlayTimer.current = setInterval(() => {
      nextSlide()
    }, AUTO_SLIDE_DURATION)

    return () => {
      if (autoPlayTimer.current) clearInterval(autoPlayTimer.current)
    }
  }, [isPaused, nextSlide, selectedModalDest])

  // Touch handlers with drag threshold detection
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX
    isDraggingRef.current = false
    setIsPaused(true)
  }

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX
    if (touchStartX.current && Math.abs(touchStartX.current - touchEndX.current) > 10) {
      isDraggingRef.current = true
    }
  }

  const handleTouchEnd = () => {
    setIsPaused(false)
    if (!touchStartX.current || !touchEndX.current) return
    const diff = touchStartX.current - touchEndX.current
    if (diff > 45) {
      nextSlide()
    } else if (diff < -45) {
      prevSlide()
    }
    touchStartX.current = null
    touchEndX.current = null
    setTimeout(() => {
      isDraggingRef.current = false
    }, 50)
  }

  // Circular offset calculation for 3D fanned carousel
  const getOffset = (index) => {
    let diff = index - activeIdx
    if (diff > TOTAL / 2) diff -= TOTAL
    if (diff < -TOTAL / 2) diff += TOTAL
    return diff
  }

  // Explore Destination navigation handler
  const handleExplore = (dest, e) => {
    if (e) e.stopPropagation()
    if (isDraggingRef.current) return
    const slug = (dest.slug || dest.id).toLowerCase()
    navigate(`/destinations/${slug}`)
  }

  // Card click handler: active navigates to detail, side card selects it
  const handleCardClick = (dest, idx) => {
    if (isDraggingRef.current) return
    if (idx === activeIdx) {
      const slug = (dest.slug || dest.id).toLowerCase()
      navigate(`/destinations/${slug}`)
    } else {
      selectSlide(idx)
    }
  }

  // Navigate to enquiry form from modal
  const handleEnquireFromModal = (destName) => {
    setSelectedModalDest(null)
    const enquiryEl = document.getElementById('enquiry')
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' })
      const selectEl = document.getElementById('eq-dest')
      if (selectEl) {
        const target = destName.toLowerCase().trim()
        for (let i = 0; i < selectEl.options.length; i++) {
          if (selectEl.options[i].value.toLowerCase().trim() === target) {
            selectEl.selectedIndex = i
            selectEl.dispatchEvent(new Event('change', { bubbles: true }))
            break
          }
        }
      }
    }
  }

  const activeDest = carouselDestinations[activeIdx]

  return (
    <section 
      className="dest-section" 
      id="destinations"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Explore extraordinary destinations"
    >
      {/* ── Dynamic blurred background (double buffer crossfade) ───────── */}
      <div 
        className={`dest-section__bg dest-section__bg--a ${activeBgSlot === 'A' ? 'is-active' : ''}`}
        style={{ backgroundImage: `url(${bgSlotA})` }}
        aria-hidden="true"
      />
      <div 
        className={`dest-section__bg dest-section__bg--b ${activeBgSlot === 'B' ? 'is-active' : ''}`}
        style={{ backgroundImage: `url(${bgSlotB || bgSlotA})` }}
        aria-hidden="true"
      />
      
      {/* Dark charcoal gradient overlays for cinema feel */}
      <div className="dest-section__scrim" aria-hidden="true" />

      {/* ── Section Header ────────────────────────────────────────────── */}
      <div className="dest-section__header">
        <div className="dest-section__header-top">
          <span className="dest-section__eyebrow">EXPLORE SOUTH INDIA</span>
          <Link to="/destinations" className="dest-section__view-all-link">
            <span>View All Destinations</span>
            <ArrowRight size={14} />
          </Link>
        </div>
        <h2 className="dest-section__title">Explore extraordinary places</h2>
        <p className="dest-section__subtitle">
          Discover unforgettable destinations across coastal Karnataka and beyond.
        </p>
      </div>

      {/* ── 3D Fanned Card Carousel Stage ─────────────────────────────── */}
      <div className="dest-carousel-stage">
        {/* Left Arrow */}
        <button 
          className="dest-nav-btn dest-nav-btn--prev"
          onClick={prevSlide}
          aria-label="Previous destination"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Overlapping 3D Cards Container */}
        <div className="dest-cards-track">
          {carouselDestinations.map((dest, idx) => {
            const offset = getOffset(idx)
            const isActive = offset === 0
            const isVisible = Math.abs(offset) <= 2
            
            return (
              <div
                key={dest.id}
                className={`dest-card ${isActive ? 'dest-card--active' : ''} ${!isVisible ? 'dest-card--hidden' : ''}`}
                data-offset={offset}
                onClick={() => handleCardClick(dest, idx)}
                onMouseMove={isActive ? handleActiveCardMouseMove : undefined}
                onMouseLeave={isActive ? handleActiveCardMouseLeave : undefined}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleCardClick(dest, idx)
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Destination: ${dest.name}, ${dest.location}`}
                aria-pressed={isActive}
              >
                {/* 3D Tilt Wrapper prevents conflicts with carousel orbital positioning */}
                <div className="dest-card__tilt-wrapper">
                  {/* Destination Image */}
                  <div 
                    className="dest-card__media" 
                    style={{ backgroundImage: `url(${dest.image})` }}
                  >
                    <div className="dest-card__overlay" />
                  </div>

                  {/* Top Tag Badge */}
                  <div className="dest-card__badge">
                    <span>{dest.tag}</span>
                  </div>

                  {/* Card Content (Typography on Card as in reference image) */}
                  <div className="dest-card__content">
                    <div className="dest-card__location">
                      <MapPin size={12} strokeWidth={2.5} />
                      <span>{dest.location}</span>
                    </div>

                    <h3 className="dest-card__name">
                      {dest.name}
                    </h3>

                    <div className="dest-card__rule" />

                    <p className="dest-card__desc">
                      {dest.description}
                    </p>

                    {/* Dual Action Buttons on Card */}
                    <div className="dest-card__cta-row">
                      <button 
                        type="button"
                        className="dest-card__cta btn--magnetic"
                        onClick={(e) => handleExplore(dest, e)}
                        aria-label={`Explore details for ${dest.name}`}
                      >
                        <span>Explore Destination</span>
                        <ArrowRight size={15} className="cta-arrow-icon" />
                      </button>
                      <Link
                        to={`/packages?destination=${encodeURIComponent(dest.name)}`}
                        className="dest-card__pkg-cta"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View packages for ${dest.name}`}
                      >
                        <span>View Packages</span>
                      </Link>
                    </div>
                  </div>

                  {/* Inactive Card Quick Title (Visible when card is on the side) */}
                  {!isActive && isVisible && (
                    <div className="dest-card__peek-title">
                      <span>{dest.name}</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Arrow */}
        <button 
          className="dest-nav-btn dest-nav-btn--next"
          onClick={nextSlide}
          aria-label="Next destination"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* ── Carousel Footer: Counter & Interactive Indicators ────────── */}
      <div className="dest-section__footer">
        {/* Destination Counter */}
        <div className="dest-counter" aria-live="polite">
          <span className="dest-counter__active">
            {String(activeIdx + 1).padStart(2, '0')}
          </span>
          <span className="dest-counter__slash">/</span>
          <span className="dest-counter__total">
            {String(TOTAL).padStart(2, '0')}
          </span>
        </div>

        {/* Pagination Dots with Active Pulse */}
        <div className="dest-indicators" role="tablist" aria-label="Destination slides">
          {carouselDestinations.map((d, i) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={i === activeIdx}
              aria-label={`Select ${d.name}`}
              className={`dest-indicator-dot ${i === activeIdx ? 'dest-indicator-dot--active' : ''}`}
              onClick={() => selectSlide(i)}
            >
              <span className="dest-indicator-dot__fill" />
            </button>
          ))}
        </div>

        {/* Current Destination Name Pill */}
        <div className="dest-current-pill">
          <span className="dest-current-pill__dot" />
          <span className="dest-current-pill__text">{activeDest.name}</span>
        </div>
      </div>

      {/* ── Destination Quick Explore Modal (Interactive Experience) ─── */}
      {selectedModalDest && (
        <div 
          className="dest-modal-backdrop"
          onClick={() => setSelectedModalDest(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-dest-title"
        >
          <div 
            className="dest-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="dest-modal__close"
              onClick={() => setSelectedModalDest(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div 
              className="dest-modal__cover"
              style={{ backgroundImage: `url(${selectedModalDest.image})` }}
            >
              <div className="dest-modal__cover-overlay" />
              <div className="dest-modal__cover-text">
                <span className="dest-modal__tag">{selectedModalDest.tag}</span>
                <h3 id="modal-dest-title" className="dest-modal__title">{selectedModalDest.name}</h3>
                <p className="dest-modal__loc">
                  <MapPin size={13} />
                  <span>{selectedModalDest.location}</span>
                </p>
              </div>
            </div>

            <div className="dest-modal__body">
              <p className="dest-modal__desc">{selectedModalDest.description}</p>

              <div className="dest-modal__meta-grid">
                <div className="dest-modal__meta-item">
                  <Clock size={16} className="dest-modal__icon" />
                  <div>
                    <span className="dest-modal__meta-label">Suggested Duration</span>
                    <strong className="dest-modal__meta-val">{selectedModalDest.duration}</strong>
                  </div>
                </div>
                <div className="dest-modal__meta-item">
                  <Calendar size={16} className="dest-modal__icon" />
                  <div>
                    <span className="dest-modal__meta-label">Best Season</span>
                    <strong className="dest-modal__meta-val">{selectedModalDest.bestTime}</strong>
                  </div>
                </div>
              </div>

              <div className="dest-modal__highlights">
                <span className="dest-modal__highlights-title">
                  <Sparkles size={14} /> Curated Experiences & Sights
                </span>
                <ul className="dest-modal__list">
                  {selectedModalDest.highlights.map((h, i) => (
                    <li key={i} className="dest-modal__list-item">
                      <CheckCircle2 size={14} className="dest-modal__check" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="dest-modal__actions">
                <button 
                  className="dest-modal__btn-primary"
                  onClick={() => handleEnquireFromModal(selectedModalDest.name)}
                >
                  Plan Trip To {selectedModalDest.name}
                  <ArrowRight size={16} />
                </button>
                <button 
                  className="dest-modal__btn-secondary"
                  onClick={() => setSelectedModalDest(null)}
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
