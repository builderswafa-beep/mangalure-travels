import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { attachMagneticEffect, isReducedMotion } from '../utils/motion'
import beachSunsetImg from '../assets/discover-beach-sunset.jpg'
import templeHeritageImg from '../assets/discover-temple-heritage.jpg'
import coastalLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import './DiscoverMangaloreGateway.css'

gsap.registerPlugin(ScrollTrigger)

const gatewayPhotos = [
  {
    id: 'beach-sunset',
    title: 'Coastal Beaches & Sunsets',
    image: beachSunsetImg,
    alt: 'Golden sunset over pristine Mangalore beach with gentle waves and palm trees',
    link: '/explore',
  },
  {
    id: 'temple-heritage',
    title: 'Historic Temples & Heritage',
    image: templeHeritageImg,
    alt: 'Grand ornate South Indian temple gopuram in Mangalore glowing under morning sun',
    link: '/explore',
  },
  {
    id: 'coastal-lighthouse',
    title: 'Iconic Coastal Lighthouses',
    image: coastalLighthouseImg,
    alt: 'Iconic red and white striped Kaup coastal lighthouse on rocky cliffs above crashing waves',
    link: '/explore',
  },
]

export default function DiscoverMangaloreGateway() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const photoGridRef = useRef(null)
  const ctaBtnRef = useRef(null)

  useEffect(() => {
    let detachCta = () => {}
    if (ctaBtnRef.current) {
      detachCta = attachMagneticEffect(ctaBtnRef.current, { maxOffset: 3 })
    }

    if (isReducedMotion()) return () => detachCta()

    const ctx = gsap.context(() => {
      // 1. Content Reveal
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        )
      }

      // 2. Photo Grid Stagger Reveal
      if (photoGridRef.current) {
        gsap.fromTo(
          photoGridRef.current.children,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.09,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: photoGridRef.current,
              start: 'top 85%',
              once: true,
            },
            delay: 0.1,
          }
        )
      }
    }, sectionRef)

    return () => {
      detachCta()
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="discover-gateway-section"
      id="discover-mangalore"
      aria-label="Discover Mangalore Gateway"
    >
      <div className="discover-gateway-container">
        {/* ── Left Content Panel (approx 35% width) ── */}
        <div ref={contentRef} className="discover-gateway-content">
          <div className="discover-eyebrow">
            <MapPin size={13} strokeWidth={2.2} className="discover-eyebrow-icon" />
            <span>EXPLORE MANGALORE</span>
            <span className="discover-eyebrow-dash" aria-hidden="true" />
          </div>

          <h2 className="discover-heading">
            <span className="discover-heading-main">Discover Mangalore</span>
            <span className="discover-heading-sub">Coast, Culture and More</span>
          </h2>

          <p className="discover-description">
            Beaches, temples, local food, heritage and unique experiences that make Mangalore special.
          </p>

          <div className="discover-cta-wrap">
            <Link
              ref={ctaBtnRef}
              to="/explore"
              className="discover-cta-btn btn--magnetic"
              aria-label="Explore Mangalore Tourism Directory"
            >
              <span>Explore Mangalore</span>
              <ArrowRight size={14} strokeWidth={2.2} className="discover-cta-arrow" />
            </Link>
          </div>
        </div>

        {/* ── Right Photographic Grid (approx 65% width — 3 equal photos) ── */}
        <div ref={photoGridRef} className="discover-photo-grid">
          {gatewayPhotos.map((photo) => (
            <Link
              key={photo.id}
              to={photo.link}
              className="discover-photo-card"
              aria-label={`Explore ${photo.title}`}
            >
              <div className="discover-photo-frame">
                <img
                  src={photo.image}
                  alt={photo.alt}
                  className="discover-photo-img"
                  loading="lazy"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
