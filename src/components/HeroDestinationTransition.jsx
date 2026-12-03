import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, Landmark, Waves, Mountain, CalendarDays } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { isReducedMotion } from '../utils/motion'
import './HeroDestinationTransition.css'

gsap.registerPlugin(ScrollTrigger)

const transitionHighlights = [
  {
    id: 'temples',
    title: 'Sacred Temples',
    desc: 'Rich spiritual heritage',
    icon: Landmark,
    href: '/explore-mangalore/temples',
    ariaLabel: 'Explore sacred temples and spiritual heritage',
  },
  {
    id: 'beaches',
    title: 'Pristine Beaches',
    desc: 'Scenic coastal escapes',
    icon: Waves,
    href: '/explore-mangalore/beaches',
    ariaLabel: 'Explore pristine coastal beaches and scenic escapes',
  },
  {
    id: 'experiences',
    title: 'Local Experiences',
    desc: 'Culture, food & traditions',
    icon: Mountain,
    href: '/explore',
    ariaLabel: 'Explore local experiences, culture, food and traditions',
  },
  {
    id: 'plan',
    title: 'Plan Your Visit',
    desc: 'Packages & travel support',
    icon: CalendarDays,
    href: '/packages#customize-package',
    ariaLabel: 'Plan your visit with customized packages and travel support',
  },
]

export default function HeroDestinationTransition() {
  const containerRef = useRef(null)
  const cardRef = useRef(null)
  const compassRef = useRef(null)
  const [compassRotated, setCompassRotated] = useState(false)

  // Subtle GSAP entrance animation
  useEffect(() => {
    if (isReducedMotion()) return

    const ctx = gsap.context(() => {
      // 1. Entrance of compass row
      gsap.fromTo(
        '.hero-trans__compass-row',
        { y: -8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      )

      // 2. Entrance of card & staggered highlight items
      gsap.fromTo(
        cardRef.current,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
          delay: 0.08,
        }
      )

      gsap.fromTo(
        '.hero-trans__item',
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.07,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            once: true,
          },
          delay: 0.16,
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className="hero-trans-section"
      aria-label="Travel Highlights Transition"
    >
      <div className="hero-trans-wrapper">
        {/* ── Centered Compass Badge with Fading Connecting Lines ── */}
        <div className="hero-trans__compass-row" aria-hidden="true">
          <div className="hero-trans__line hero-trans__line--left" />
          
          <div
            ref={compassRef}
            className={`hero-trans__compass-badge ${compassRotated ? 'is-rotated' : ''}`}
            onMouseEnter={() => setCompassRotated(true)}
            onMouseLeave={() => setCompassRotated(false)}
            title="Explore coastal Karnataka"
          >
            <Compass
              size={20}
              strokeWidth={1.8}
              className="hero-trans__compass-icon"
            />
          </div>

          <div className="hero-trans__line hero-trans__line--right" />
        </div>

        {/* ── Centered Warm Ivory Highlight Card ── */}
        <nav
          ref={cardRef}
          className="hero-trans__card"
          aria-label="Homepage Quick Highlights"
        >
          {transitionHighlights.map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={item.id} className="hero-trans__item-col">
                <Link
                  to={item.href}
                  className="hero-trans__item"
                  aria-label={item.ariaLabel}
                >
                  <div className="hero-trans__icon-box">
                    <Icon
                      size={24}
                      strokeWidth={1.75}
                      className="hero-trans__icon"
                    />
                  </div>

                  <div className="hero-trans__text-group">
                    <span className="hero-trans__title">{item.title}</span>
                    <span className="hero-trans__desc">{item.desc}</span>
                  </div>
                </Link>

                {idx < transitionHighlights.length - 1 && (
                  <div className="hero-trans__divider" aria-hidden="true" />
                )}
              </div>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
