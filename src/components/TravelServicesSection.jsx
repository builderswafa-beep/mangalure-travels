import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react'
import { servicesData } from '../data/servicesData'
import { attachProximityEffect, isReducedMotion } from '../utils/motion'
import ServiceSectionBackground from './ServiceSectionBackground'
import ServiceSectionHeading from './ServiceSectionHeading'
import ServiceGrid from './ServiceGrid'
import ExploreServicesButton from './ExploreServicesButton'
import './TravelServicesSection.css'

gsap.registerPlugin(ScrollTrigger)

export default function TravelServicesSection() {
  const [selectedService, setSelectedService] = useState(null)
  const sectionRef = useRef(null)
  const bgPhotoRef = useRef(null)

  // GSAP Entrance, Background Parallax & Cursor Proximity
  useEffect(() => {
    const reducedMotion = isReducedMotion()

    // 1. Proximity effect on minimal SVG line icons
    let detachProximity = () => {}
    if (!reducedMotion && sectionRef.current) {
      detachProximity = attachProximityEffect(
        sectionRef.current,
        '.service-card__icon',
        { radius: 75, maxMove: 4 }
      )
    }

    const ctx = gsap.context(() => {
      // 2. Background Parallax & Scroll Zoom (1.02 -> 1.06)
      if (bgPhotoRef.current && sectionRef.current && !reducedMotion) {
        gsap.fromTo(
          bgPhotoRef.current,
          { scale: 1.02, y: -20 },
          {
            scale: 1.06,
            y: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        )
      }

      // 3. Header reveal
      if (!reducedMotion) {
        gsap.fromTo(
          '.services-eyebrow, .services-heading, .services-description',
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: sectionRef.current
              ? {
                  trigger: sectionRef.current,
                  start: 'top 80%',
                  once: true,
                }
              : undefined,
          }
        )

        // 4. Staggered 8 Cards Entrance
        gsap.fromTo(
          '.service-card',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.05,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: sectionRef.current
              ? {
                  trigger: sectionRef.current,
                  start: 'top 80%',
                  once: true,
                }
              : undefined,
            delay: 0.1,
          }
        )

        // 5. Bottom CTA Entrance
        gsap.fromTo(
          '.services-bottom-cta-wrap',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: sectionRef.current
              ? {
                  trigger: '.services-bottom-cta-wrap',
                  start: 'top 92%',
                  once: true,
                }
              : undefined,
            delay: 0.2,
          }
        )
      }
    }, sectionRef)

    return () => {
      detachProximity()
      ctx.revert()
    }
  }, [])

  // Action from detail modal to booking enquiry
  const handleEnquireService = (service) => {
    setSelectedService(null)
    const enquiryEl = document.getElementById('enquiry')
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' })
      const selectEl = document.getElementById('eq-dest')
      if (selectEl) {
        selectEl.value = 'Custom'
        selectEl.dispatchEvent(new Event('change', { bubbles: true }))
      }
    } else {
      window.location.href = '/packages#customize-package'
    }
  }

  return (
    <section 
      className="travel-services-section" 
      id="services" 
      ref={sectionRef}
      aria-label="Complete Travel Solutions from Mangalore"
    >
      {/* ── Cinematic Coastal Background with Parallax & Gradient Overlays ── */}
      <ServiceSectionBackground ref={bgPhotoRef} />

      <div className="travel-services-container">
        {/* ── Section Header (Editorial Cormorant Garamond Serif + Gold Italic) ── */}
        <ServiceSectionHeading />

        {/* ── 8 Core Service Cards Grid (4 per row on desktop, 2 rows) ── */}
        <ServiceGrid
          services={servicesData}
          onSelectService={(service) => setSelectedService(service)}
        />

        {/* ── Centered Bottom CTA (Explore All Services → /packages) ── */}
        <ExploreServicesButton />
      </div>

      {/* ── Interactive Service Detail Modal ──────────────────────── */}
      {selectedService && (
        <div
          className="service-modal-backdrop"
          onClick={() => setSelectedService(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div className="service-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="service-modal__close"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
            >
              <X size={20} />
            </button>

            <div
              className="service-modal__cover"
              style={{ backgroundImage: `url(${selectedService.image})` }}
            >
              <div className="service-modal__cover-overlay" />
              <div className="service-modal__cover-info">
                <span className="service-modal__id">SERVICE #{selectedService.id}</span>
                <h3 id="service-modal-title" className="service-modal__title">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <div className="service-modal__body">
              <p className="service-modal__desc">
                {selectedService.fullDescription}
              </p>

              <div className="service-modal__highlights">
                <h4 className="service-modal__h4">
                  <Sparkles size={14} /> Service Features & Inclusions
                </h4>
                <ul className="service-modal__list">
                  {selectedService.highlights.map((h, i) => (
                    <li key={i} className="service-modal__list-item">
                      <CheckCircle2 size={14} className="service-modal__check" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-modal__actions">
                <button
                  className="service-modal__btn-primary"
                  onClick={() => handleEnquireService(selectedService)}
                >
                  Enquire About {selectedService.title}
                  <ArrowRight size={15} />
                </button>
                <button
                  className="service-modal__btn-secondary"
                  onClick={() => setSelectedService(null)}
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
