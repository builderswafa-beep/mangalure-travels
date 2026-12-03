import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { MapPin, ChevronRight, Play, ArrowRight } from 'lucide-react'
import { destinations } from '../data/destinations'
import { attachMagneticEffect, canHover, isReducedMotion } from '../utils/motion'
import Navbar from './Navbar'
import EnquiryPanel from './EnquiryPanel'
import './Hero.css'

const SLIDE_DURATION = 4800   // ms per slide
const TRANSITION_MS  = 1100   // ms for bg crossfade

export default function Hero() {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [displayIdx, setDisplayIdx] = useState(0)   // what the left panel text shows

  // Refs for GSAP — keep values without stale closures
  const isAnimating  = useRef(false)
  const currentRef   = useRef(0)
  const pausedRef    = useRef(false)
  const timerRef     = useRef(null)
  const progAnimRef  = useRef(null)

  // Background double-buffer refs & parallax container
  const heroRef    = useRef(null)
  const bgSlotA    = useRef(null)
  const bgSlotB    = useRef(null)
  const activeSlot = useRef('A')

  // Text & CTA refs
  const locationRef = useRef(null)
  const titleRef    = useRef(null)
  const taglineRef  = useRef(null)
  const descRef     = useRef(null)
  const ctasRef     = useRef(null)
  const progRef     = useRef(null)
  const primaryCtaRef = useRef(null)

  const dest = destinations[displayIdx]

  // ── Preload all images ──────────────────────────────────────────────────────
  useEffect(() => {
    destinations.forEach(d => {
      new Image().src = d.bgImage
      new Image().src = d.thumbImage
    })
  }, [])

  // ── Init slot A ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (bgSlotA.current) {
      bgSlotA.current.style.backgroundImage = `url(${destinations[0].bgImage})`
      gsap.set(bgSlotA.current, { scale: 1.02 })
    }
  }, [])

  // ── Magnetic CTA Button & Parallax Effect ───────────────────────────────────
  useEffect(() => {
    let detachMagnetic = () => {}
    if (primaryCtaRef.current) {
      detachMagnetic = attachMagneticEffect(primaryCtaRef.current, { maxOffset: 4 })
    }

    // Subtle desktop parallax on hero background
    let parallaxRaf = null
    let targetX = 0, targetY = 0
    let currentX = 0, currentY = 0

    const heroEl = heroRef.current
    if (heroEl && canHover() && !isReducedMotion()) {
      const onHeroMouseMove = (e) => {
        const rect = heroEl.getBoundingClientRect()
        const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
        const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
        targetX = normX * 8   // max 8px parallax
        targetY = normY * 6   // max 6px parallax
      }

      const animateParallax = () => {
        currentX += (targetX - currentX) * 0.08
        currentY += (targetY - currentY) * 0.08

        const activeBg = activeSlot.current === 'A' ? bgSlotA.current : bgSlotB.current
        if (activeBg) {
          activeBg.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(1.03)`
        }
        parallaxRaf = requestAnimationFrame(animateParallax)
      }

      heroEl.addEventListener('mousemove', onHeroMouseMove, { passive: true })
      parallaxRaf = requestAnimationFrame(animateParallax)

      return () => {
        detachMagnetic()
        heroEl.removeEventListener('mousemove', onHeroMouseMove)
        if (parallaxRaf) cancelAnimationFrame(parallaxRaf)
      }
    }

    return () => {
      detachMagnetic()
    }
  }, [])

  // ── Entrance animation ──────────────────────────────────────────────────────
  useEffect(() => {
    if (isReducedMotion()) return
    const els = [
      locationRef.current,
      titleRef.current,
      taglineRef.current,
      descRef.current,
      ctasRef.current
    ].filter(Boolean)

    gsap.fromTo(els,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: 'power3.out', delay: 0.3 }
    )
  }, [])

  // ── Core slide transition ───────────────────────────────────────────────────
  const goTo = (nextIdx) => {
    if (isAnimating.current) return
    if (nextIdx === currentRef.current) return

    isAnimating.current = true

    const incoming = activeSlot.current === 'A' ? bgSlotB.current : bgSlotA.current
    const outgoing = activeSlot.current === 'A' ? bgSlotA.current : bgSlotB.current
    const nextDest = destinations[nextIdx]

    // Prime next background with subtle Ken Burns start
    if (incoming) {
      incoming.style.backgroundImage = `url(${nextDest.bgImage})`
      gsap.set(incoming, { opacity: 0, scale: 1.05 })
    }

    // Step 1: Text out
    const textEls = [
      locationRef.current,
      titleRef.current,
      taglineRef.current,
      descRef.current,
      ctasRef.current
    ].filter(Boolean)

    gsap.to(textEls, {
      y: -18,
      opacity: 0,
      stagger: 0.04,
      duration: 0.34,
      ease: 'power2.in',
      onComplete: () => {
        // Step 2: Update displayed text & thumbnails
        setDisplayIdx(nextIdx)
        setCurrentIdx(nextIdx)

        // Step 3: Crossfade backgrounds with subtle zoom
        gsap.to(incoming, { opacity: 1, scale: 1.02, duration: 1.05, ease: 'power2.out' })
        gsap.to(outgoing, { opacity: 0, scale: 0.98, duration: 0.9, ease: 'power2.inOut' })

        // Step 4: Coordinated text entrance
        setTimeout(() => {
          const newEls = [
            locationRef.current,
            titleRef.current,
            taglineRef.current,
            descRef.current,
            ctasRef.current
          ].filter(Boolean)

          gsap.fromTo(newEls,
            { y: 22, opacity: 0 },
            {
              y: 0, opacity: 1,
              stagger: 0.07,
              duration: 0.65,
              ease: 'power3.out',
              onComplete: () => {
                isAnimating.current = false
                currentRef.current = nextIdx
                activeSlot.current = activeSlot.current === 'A' ? 'B' : 'A'
                scheduleNext()
              }
            }
          )
        }, 50)
      }
    })
  }

  // ── Auto-advance with progress bar ─────────────────────────────────────────
  const scheduleNext = () => {
    clearTimeout(timerRef.current)
    if (progAnimRef.current) progAnimRef.current.kill()

    if (progRef.current) {
      gsap.set(progRef.current, { scaleX: 0 })
      progAnimRef.current = gsap.to(progRef.current, {
        scaleX: 1,
        duration: SLIDE_DURATION / 1000,
        ease: 'none',
        transformOrigin: 'left center',
      })
    }

    timerRef.current = setTimeout(() => {
      if (!pausedRef.current) {
        goTo((currentRef.current + 1) % destinations.length)
      } else {
        timerRef.current = setTimeout(() => {
          goTo((currentRef.current + 1) % destinations.length)
        }, 600)
      }
    }, SLIDE_DURATION)
  }

  // Start on mount
  useEffect(() => {
    scheduleNext()
    return () => {
      clearTimeout(timerRef.current)
      if (progAnimRef.current) progAnimRef.current.kill()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Manual navigation ─────────────────────────────────────────────────────
  const handleNav = (idx) => {
    if (idx === currentRef.current) return
    clearTimeout(timerRef.current)
    if (progAnimRef.current) progAnimRef.current.kill()
    gsap.killTweensOf([
      locationRef.current, titleRef.current, taglineRef.current,
      descRef.current, ctasRef.current,
      bgSlotA.current, bgSlotB.current
    ])
    isAnimating.current = false
    goTo(idx)
  }

  return (
    <section
      ref={heroRef}
      className="hero"
      onMouseEnter={() => { pausedRef.current = true }}
      onMouseLeave={() => { pausedRef.current = false }}
    >
      {/* ─── Background double-buffer ───────────────────────────────── */}
      <div ref={bgSlotA} className="hero__bg hero__bg--a" aria-hidden="true" />
      <div ref={bgSlotB} className="hero__bg hero__bg--b" aria-hidden="true" />

      {/* ─── Cinematic overlay ─────────────────────────────────────── */}
      <div className="hero__overlay" aria-hidden="true" />

      {/* ─── Gold accent stripe ────────────────────────────────────── */}
      <div
        className="hero__accent"
        style={{ background: dest.accentColor }}
        aria-hidden="true"
      />

      {/* ─── Navigation ───────────────────────────────────────────── */}
      <Navbar />

      {/* ─── Main content ─────────────────────────────────────────── */}
      <div className="hero__content">

        {/* Left — text panel */}
        <div className="hero__left">
          <div ref={locationRef} className="hero__location">
            <MapPin size={13} strokeWidth={2.2} />
            <span>
              {dest.name}
              {dest.state && dest.state.toLowerCase() !== dest.name.toLowerCase()
                ? `, ${dest.state}`
                : ', India'}
            </span>
          </div>

          <h1 ref={titleRef} className="hero__title">
            {dest.name}
          </h1>

          <p ref={taglineRef} className="hero__tagline">
            {dest.tagline}
          </p>

          <p ref={descRef} className="hero__desc">{dest.description}</p>

          <div ref={ctasRef} className="hero__ctas">
            <a
              ref={primaryCtaRef}
              href="#packages"
              className="btn btn--primary btn--shimmer btn--magnetic"
            >
              Explore Packages <ArrowRight size={15} className="btn__arrow-icon" />
            </a>
            <button
              className="btn btn--ghost"
              aria-label="Watch destination film"
            >
              <span className="btn__play-icon">
                <Play size={11} fill="currentColor" />
              </span>
              Watch Film
            </button>
          </div>
        </div>

        {/* Right — destination thumbnail stack */}
        <div className="hero__right">
          <div className="hero__thumbs" role="list">
            {destinations.map((d, idx) => {
              const offset = idx - currentIdx
              const absOff = Math.abs(offset)
              return (
                <button
                  key={d.id}
                  role="listitem"
                  className={`hero__thumb ${idx === currentIdx ? 'hero__thumb--active' : ''}`}
                  style={{
                    transform: `translateY(${offset * 110}px) scale(${idx === currentIdx ? 1 : 0.86})`,
                    opacity: absOff > 2 ? 0 : absOff === 2 ? 0.3 : absOff === 1 ? 0.65 : 1,
                    zIndex: destinations.length + 1 - absOff,
                    transition: `transform ${TRANSITION_MS}ms cubic-bezier(0.4,0,0.2,1), opacity ${TRANSITION_MS}ms cubic-bezier(0.4,0,0.2,1)`,
                    pointerEvents: absOff > 2 ? 'none' : 'auto',
                  }}
                  onClick={() => handleNav(idx)}
                  aria-label={`Go to ${d.name}`}
                  aria-pressed={idx === currentIdx}
                >
                  <div
                    className="hero__thumb-img"
                    style={{ backgroundImage: `url(${d.thumbImage})` }}
                  />
                  {idx === currentIdx && (
                    <div className="hero__thumb-label">
                      <span>{d.name}</span>
                      <ChevronRight size={13} />
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ─── Bottom strip ─────────────────────────────────────────── */}
      <div className="hero__bottom">
        <div
          className="hero__counter"
          aria-live="polite"
          aria-label={`${currentIdx + 1} of ${destinations.length}`}
        >
          <span className="hero__counter-current">
            {String(currentIdx + 1).padStart(2, '0')}
          </span>
          <span className="hero__counter-sep">/</span>
          <span className="hero__counter-total">
            {String(destinations.length).padStart(2, '0')}
          </span>
        </div>

        <div className="hero__dots" role="tablist" aria-label="Choose destination">
          {destinations.map((d, idx) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={idx === currentIdx}
              aria-label={d.name}
              className={`hero__dot ${idx === currentIdx ? 'hero__dot--active' : ''}`}
              onClick={() => handleNav(idx)}
            />
          ))}
        </div>

        <div className="hero__progress-track" aria-hidden="true">
          <div ref={progRef} className="hero__progress-fill" />
        </div>

        <EnquiryPanel currentDest={dest} />
      </div>
    </section>
  )
}
