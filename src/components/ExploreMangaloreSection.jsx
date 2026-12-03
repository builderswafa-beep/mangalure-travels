import { useState, useRef, useEffect } from 'react'
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'
import gsap from 'gsap'
import { tourismCategories } from '../data/mangaloreTourismData'
import { attachMagneticEffect, isReducedMotion } from '../utils/motion'
import TourismCategoryCard from './TourismCategoryCard'
import ExploreByInterest from './ExploreByInterest'
import TravelInformationBar from './TravelInformationBar'
import './ExploreMangaloreSection.css'

export default function ExploreMangaloreSection({ onNavigate, onOpenBookingModal }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const gridRef = useRef(null)
  const ctaPrimaryRef = useRef(null)
  const ctaSecondaryRef = useRef(null)

  // Visible categories: 6 initially, or all 20 when expanded
  const visibleCategories = isExpanded
    ? tourismCategories
    : tourismCategories.filter((cat) => cat.isFeaturedInitially)

  // GSAP scroll entrance animation & Magnetic CTAs
  useEffect(() => {
    let detachCta1 = () => {}
    let detachCta2 = () => {}

    if (ctaPrimaryRef.current) {
      detachCta1 = attachMagneticEffect(ctaPrimaryRef.current, { maxOffset: 4 })
    }
    if (ctaSecondaryRef.current) {
      detachCta2 = attachMagneticEffect(ctaSecondaryRef.current, { maxOffset: 4 })
    }

    if (isReducedMotion()) return () => { detachCta1(); detachCta2() }

    const ctx = gsap.context(() => {
      // Lighthouse background photographic reveal
      gsap.fromTo(
        '.mangalore-bg-lighthouse',
        { opacity: 0, scale: 1.05 },
        {
          opacity: 0.85,
          scale: 1,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          }
        }
      )

      // Animate heading elements
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current.children,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              once: true,
            }
          }
        )
      }

      // Animate category cards
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 82%',
              once: true,
            }
          }
        )
      }
    }, sectionRef)

    return () => {
      detachCta1()
      detachCta2()
      ctx.revert()
    }
  }, [])

  const handleToggleExpand = () => {
    setIsExpanded((prev) => !prev)
  }

  const handlePlanTrip = (e) => {
    e.preventDefault()
    if (onOpenBookingModal) {
      onOpenBookingModal()
    } else {
      // Smooth scroll to packages or enquiry panel
      const target = document.getElementById('packages') || document.getElementById('services')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <section
      id="explore-mangalore"
      className="explore-mangalore-section"
      ref={sectionRef}
      aria-label="Explore Mangalore Tourism Directory"
    >
      {/* ── Upper-Right Masked Coastal Lighthouse Backdrop ─────── */}
      <div className="mangalore-bg-wrap" aria-hidden="true">
        <div className="mangalore-bg-lighthouse" />
        <div className="mangalore-bg-gradient" />
      </div>

      <div className="explore-mangalore-container">
        {/* ── Section Heading ────────────────────────────────────── */}
        <header className="mangalore-heading-wrap" ref={headingRef}>
          <div className="mangalore-eyebrow">
            <span className="mangalore-eyebrow__dash" />
            <span>EXPLORE MANGALORE</span>
          </div>

          <h2 className="mangalore-h2">
            Discover Mangalore
            <span className="mangalore-h2__sub">The Coastal Charm of Karnataka</span>
          </h2>

          <p className="mangalore-desc">
            Beaches, temples, heritage, food, adventure and more — explore everything that makes
            Mangalore a unique and exciting travel destination.
          </p>
        </header>

        {/* ── Main Two-Part Layout: 78% Category Grid + 22% Sidebar ── */}
        <div className="mangalore-content-layout">
          {/* Main Photographic Category Grid Area (78%) */}
          <div className="mangalore-grid-area">
            <div
              className={`mangalore-cat-grid ${isExpanded ? 'mangalore-cat-grid--expanded' : ''}`}
              ref={gridRef}
              id="tourism-category-grid"
            >
              {visibleCategories.map((category) => (
                <TourismCategoryCard
                  key={category.id}
                  category={category}
                  onNavigate={onNavigate}
                />
              ))}
            </div>

            {/* Expand / Show More Categories Button */}
            <div className="mangalore-expand-wrap">
              <button
                type="button"
                onClick={handleToggleExpand}
                className="mangalore-expand-btn"
                aria-expanded={isExpanded}
                aria-controls="tourism-category-grid"
              >
                <span>
                  {isExpanded ? 'Show Less Categories' : 'Show More Categories (14 More)'}
                </span>
                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
          </div>

          {/* Explore by Interest Sidebar (22%) */}
          <div className="mangalore-sidebar-area">
            <ExploreByInterest
              onNavigate={onNavigate}
              onToggleShowAll={handleToggleExpand}
            />
          </div>
        </div>

        {/* ── Practical Travel Information Bar ───────────────────── */}
        <TravelInformationBar onNavigate={onNavigate} />

        {/* ── Bottom Section Call-to-Actions ─────────────────────── */}
        <div className="mangalore-bottom-ctas">
          <button
            ref={ctaPrimaryRef}
            type="button"
            onClick={() => onNavigate && onNavigate('/explore-mangalore')}
            className="mangalore-btn mangalore-btn--primary btn--magnetic"
            aria-label="Explore All of Mangalore Comprehensive Directory"
          >
            <span>Explore All of Mangalore</span>
            <ArrowRight size={16} className="mangalore-btn__arrow cta-arrow-icon" />
          </button>

          <button
            ref={ctaSecondaryRef}
            type="button"
            onClick={handlePlanTrip}
            className="mangalore-btn mangalore-btn--secondary btn--magnetic"
            aria-label="Plan and customize your Mangalore trip"
          >
            <span>Plan Your Mangalore Trip</span>
            <ArrowRight size={16} className="mangalore-btn__arrow cta-arrow-icon" />
          </button>
        </div>
      </div>
    </section>
  )
}
