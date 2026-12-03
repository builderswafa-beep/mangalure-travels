import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  MapPin,
  Calendar,
  Coins,
  Car,
  Users,
  Headphones,
  ArrowRight,
  Waves,
  Leaf,
  Landmark,
  MessageSquare,
  Compass,
  CalendarCheck,
  Plane,
  Sparkles,
  Phone
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import coastalSunsetImg from '../assets/coastal-sunset-landscape.jpg'
import coastalLighthouseImg from '../assets/mangalore-lighthouse-bg.jpg'
import templeHeritageImg from '../assets/discover-temple-heritage.jpg'
import ghatsLandscapeImg from '../assets/service-customized-packages.jpg'
import cityCoastlineImg from '../assets/why-choose-coastal.jpg'
import './WhyUsPage.css'

const westernGhatsLandscape =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&q=85&auto=format&fit=crop'

export default function WhyUsPage() {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  const handlePlanTripClick = (e) => {
    e.preventDefault()
    navigate('/packages#customize-package')
  }

  const handleContactClick = () => {
    const waMsg = encodeURIComponent(
      'Hello MangaloreTravells! I would like to know more about your customized travel packages and on-ground services.'
    )
    window.open(`https://wa.me/919480123456?text=${waMsg}`, '_blank')
  }

  return (
    <div className="why-page">
      {/* ── Fixed Global Navigation ────────────────────────────── */}
      <Navbar />

      {/* ── 01. SECTION ONE: Cinematic Hero ────────────────────── */}
      <section className="why-hero" aria-label="Why Choose Us Hero">
        <div
          className="why-hero__bg"
          style={{ backgroundImage: `url(${coastalSunsetImg})` }}
        >
          <div className="why-hero__overlay" />
        </div>

        <div className="why-container why-hero__container">
          {/* Breadcrumbs */}
          <nav className="why-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/" className="why-breadcrumb-link">
              Home
            </Link>
            <span className="why-breadcrumb-sep">/</span>
            <span className="why-breadcrumb-current">Why Us</span>
          </nav>

          {/* Eyebrow */}
          <div className="why-hero__eyebrow">
            <span className="why-hero__eyebrow-dash" aria-hidden="true" />
            <span>THE MANGALORETRAVELLS DIFFERENCE</span>
          </div>

          {/* H1 Heading */}
          <h1 className="why-hero__title">
            Travel with Confidence.
            <span className="why-hero__title-sub">
              Experience <em>More.</em>
            </span>
          </h1>

          {/* Description */}
          <p className="why-hero__desc">
            From coastal escapes to mountain retreats, we make every journey personal, comfortable
            and memorable with local expertise and thoughtfully planned travel experiences.
          </p>

          {/* Action CTAs */}
          <div className="why-hero__actions">
            <button
              type="button"
              onClick={handlePlanTripClick}
              className="why-btn-primary"
            >
              <span>Plan Your Trip</span>
              <ArrowRight size={15} className="why-btn-arrow" />
            </button>

            <Link to="/packages" className="why-btn-secondary">
              <span>Explore Packages</span>
            </Link>
          </div>
        </div>

        {/* Gentle Curved Transition Divider */}
        <div className="why-hero__curve-divider" aria-hidden="true">
          <svg
            viewBox="0 0 1440 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z"
              fill="#F7F3EA"
            />
          </svg>
        </div>
      </section>

      {/* ── 02. SECTION TWO: Our Story ─────────────────────────── */}
      <section className="why-story-section" aria-label="Our Story">
        <div className="why-container">
          <div className="why-story-layout">
            {/* Left Column: Editorial Content */}
            <div className="why-story-content">
              <div className="why-section-eyebrow">
                <span className="why-eyebrow-dash" aria-hidden="true" />
                <span>OUR STORY</span>
                <span className="why-eyebrow-dash" aria-hidden="true" />
              </div>

              <h2 className="why-section-title">
                Rooted in Mangalore.
                <span className="why-section-title-sub">Inspired by Travel.</span>
              </h2>

              <p className="why-story-desc">
                We believe meaningful journeys begin with local knowledge, thoughtful planning and a
                genuine understanding of every traveller’s needs.
              </p>

              <p className="why-story-tagline">
                Discover more. Travel comfortably. Create lasting memories.
              </p>

              <div className="why-story-action">
                <Link to="/destinations" className="why-outline-cta">
                  <span>Know More About Us</span>
                  <ArrowRight size={15} className="why-outline-arrow" />
                </Link>
              </div>

              {/* Decorative Subtle Lighthouse & Palm Sketch Watermark */}
              <div className="why-story-watermark" aria-hidden="true">
                <svg width="180" height="220" viewBox="0 0 160 200" fill="none" opacity="0.08">
                  <path
                    d="M80 15 L70 180 H90 L80 15 Z M75 30 H85 M73 60 H87 M71 100 H89 M68 150 H92"
                    stroke="#073B35"
                    strokeWidth="2.5"
                  />
                  <circle cx="80" cy="18" r="6" stroke="#073B35" strokeWidth="2" />
                  <path d="M40 80 Q60 50 80 80" stroke="#073B35" strokeWidth="1.5" />
                  <path d="M120 70 Q100 45 80 75" stroke="#073B35" strokeWidth="1.5" />
                </svg>
              </div>
            </div>

            {/* Right Column: Authentic Coastline Photo Card */}
            <div className="why-story-media-wrap">
              <div className="why-story-photo-card">
                <img
                  src={cityCoastlineImg}
                  alt="Mangalore Coastline and Cityscape"
                  className="why-story-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. SECTION THREE: Why Choose MangaloreTravells ────── */}
      <section className="why-benefits-section" aria-label="Why Choose MangaloreTravells">
        {/* Cinematic Western Ghats Background with Forest-Green Overlay */}
        <div
          className="why-benefits-bg"
          style={{ backgroundImage: `url(${westernGhatsLandscape})` }}
        >
          <div className="why-benefits-overlay" />
        </div>

        <div className="why-container why-benefits__container">
          {/* Section Header */}
          <div className="why-benefits-header">
            <div className="why-benefits-eyebrow">
              <span className="why-benefits-eyebrow-dash" aria-hidden="true" />
              <span>WHY CHOOSE US</span>
              <span className="why-benefits-eyebrow-dash" aria-hidden="true" />
            </div>

            <h2 className="why-benefits-title">Designed Around Your Journey.</h2>

            <p className="why-benefits-subtitle">
              More than just travel, we curate experiences that are comfortable, authentic and
              tailored to you.
            </p>
          </div>

          {/* 6 Benefit Cards in a 3-Column, 2-Row Desktop Grid */}
          <div className="why-benefits-grid">
            {/* Card 1 */}
            <div className="why-benefit-card">
              <div className="why-benefit-icon-box">
                <MapPin size={24} className="why-benefit-icon" />
              </div>
              <div className="why-benefit-body">
                <h3 className="why-benefit-name">Local Travel Expertise</h3>
                <p className="why-benefit-desc">
                  Discover destinations through regional travel insights and local knowledge.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="why-benefit-card">
              <div className="why-benefit-icon-box">
                <Calendar size={24} className="why-benefit-icon" />
              </div>
              <div className="why-benefit-body">
                <h3 className="why-benefit-name">Personalized Itineraries</h3>
                <p className="why-benefit-desc">
                  Travel plans shaped around your schedule, interests and preferences.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="why-benefit-card">
              <div className="why-benefit-icon-box">
                <Coins size={24} className="why-benefit-icon" />
              </div>
              <div className="why-benefit-body">
                <h3 className="why-benefit-name">Value for Your Money</h3>
                <p className="why-benefit-desc">
                  Thoughtfully planned trips that suit your travel budget without compromising comfort.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="why-benefit-card">
              <div className="why-benefit-icon-box">
                <Car size={24} className="why-benefit-icon" />
              </div>
              <div className="why-benefit-body">
                <h3 className="why-benefit-name">Comfortable Transportation</h3>
                <p className="why-benefit-desc">
                  Private chauffeur-driven AC vehicles suited to your family or group size.
                </p>
              </div>
            </div>

            {/* Card 5 */}
            <div className="why-benefit-card">
              <div className="why-benefit-icon-box">
                <Users size={24} className="why-benefit-icon" />
              </div>
              <div className="why-benefit-body">
                <h3 className="why-benefit-name">Travel for Everyone</h3>
                <p className="why-benefit-desc">
                  Flexible experiences tailored for families, couples, friends and pilgrim groups.
                </p>
              </div>
            </div>

            {/* Card 6 */}
            <div className="why-benefit-card">
              <div className="why-benefit-icon-box">
                <Headphones size={24} className="why-benefit-icon" />
              </div>
              <div className="why-benefit-body">
                <h3 className="why-benefit-name">Dedicated Travel Support</h3>
                <p className="why-benefit-desc">
                  Personalized assistance throughout your planning and entire on-road journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04. SECTION FOUR: Authentic Travel Experiences ─────── */}
      <section className="why-exp-section" aria-label="Authentic Travel Experiences">
        <div className="why-container">
          <div className="why-exp-layout">
            {/* Left Content (approx 30%) */}
            <div className="why-exp-intro">
              <div className="why-section-eyebrow">
                <span className="why-eyebrow-dash" aria-hidden="true" />
                <span>AUTHENTIC EXPERIENCES</span>
              </div>

              <h2 className="why-section-title">
                Travel Beyond
                <span className="why-section-title-sub">the Ordinary.</span>
              </h2>

              <p className="why-exp-desc">
                Experience coastal culture, local cuisine, scenic landscapes and memorable journeys
                beyond the usual tourist trails.
              </p>

              <Link to="/explore" className="why-text-cta">
                <span>Explore Mangalore</span>
                <ArrowRight size={15} className="why-text-cta-arrow" />
              </Link>
            </div>

            {/* Right Photographic Cards (approx 70%) */}
            <div className="why-exp-cards-grid">
              {/* Card 1: Coastal Escapes */}
              <Link to="/explore" className="why-exp-photo-card" aria-label="Explore Coastal Escapes">
                <div className="why-exp-card__media">
                  <img
                    src={coastalLighthouseImg}
                    alt="Coastal Escapes - Suratkal Lighthouse Shore"
                    className="why-exp-card__img"
                    loading="lazy"
                  />
                  <div className="why-exp-card__overlay" />
                </div>
                <div className="why-exp-card__footer">
                  <Waves size={16} className="why-exp-card__icon" />
                  <span className="why-exp-card__title">Coastal Escapes</span>
                </div>
              </Link>

              {/* Card 2: Natural Escapes */}
              <Link to="/explore" className="why-exp-photo-card" aria-label="Explore Natural Escapes">
                <div className="why-exp-card__media">
                  <img
                    src="https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80&auto=format&fit=crop"
                    alt="Natural Escapes - Western Ghats Waterfall"
                    className="why-exp-card__img"
                    loading="lazy"
                  />
                  <div className="why-exp-card__overlay" />
                </div>
                <div className="why-exp-card__footer">
                  <Leaf size={16} className="why-exp-card__icon" />
                  <span className="why-exp-card__title">Natural Escapes</span>
                </div>
              </Link>

              {/* Card 3: Cultural Heritage */}
              <Link to="/explore" className="why-exp-photo-card" aria-label="Explore Cultural Heritage">
                <div className="why-exp-card__media">
                  <img
                    src={templeHeritageImg}
                    alt="Cultural Heritage - Coastal Karnataka Temple"
                    className="why-exp-card__img"
                    loading="lazy"
                  />
                  <div className="why-exp-card__overlay" />
                </div>
                <div className="why-exp-card__footer">
                  <Landmark size={16} className="why-exp-card__icon" />
                  <span className="why-exp-card__title">Cultural Heritage</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 05. SECTION FIVE: Your Journey in Four Simple Steps ──── */}
      <section className="why-steps-section" aria-label="Your Journey in Four Simple Steps">
        <div className="why-container">
          <div className="why-steps-header">
            <div className="why-steps-eyebrow">
              <span>YOUR JOURNEY MADE EASY</span>
            </div>
            <h2 className="why-steps-title">Your Journey in Four Simple Steps.</h2>
          </div>

          {/* 4-Step Horizontal Timeline */}
          <div className="why-steps-timeline">
            {/* Step 1 */}
            <div className="why-step-item">
              <div className="why-step-node">
                <div className="why-step-circle">
                  <MessageSquare size={20} className="why-step-icon" />
                </div>
              </div>
              <div className="why-step-text">
                <h3 className="why-step-heading">01. Share Your Travel Plans</h3>
                <p className="why-step-desc">Tell us your travel interests, dates and preferences.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="why-step-item">
              <div className="why-step-node">
                <div className="why-step-circle">
                  <Compass size={20} className="why-step-icon" />
                </div>
              </div>
              <div className="why-step-text">
                <h3 className="why-step-heading">02. Get a Personalized Itinerary</h3>
                <p className="why-step-desc">Receive a plan designed just for you.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="why-step-item">
              <div className="why-step-node">
                <div className="why-step-circle">
                  <CalendarCheck size={20} className="why-step-icon" />
                </div>
              </div>
              <div className="why-step-text">
                <h3 className="why-step-heading">03. Confirm Your Booking</h3>
                <p className="why-step-desc">Finalize your trip with complete support.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="why-step-item">
              <div className="why-step-node">
                <div className="why-step-circle">
                  <Plane size={20} className="why-step-icon" />
                </div>
              </div>
              <div className="why-step-text">
                <h3 className="why-step-heading">04. Enjoy Your Journey</h3>
                <p className="why-step-desc">Travel, explore and create lasting memories.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 06. SECTION SIX: Final Conversion CTA ───────────────── */}
      <section className="why-cta-section" aria-label="Final Call to Action">
        <div className="why-container">
          <div className="why-cta-card">
            {/* Left Photographic Panel */}
            <div className="why-cta-media">
              <img
                src={westernGhatsLandscape}
                alt="Western Ghats Landscape"
                className="why-cta-img"
                loading="lazy"
              />
              <div className="why-cta-media-overlay" />
            </div>

            {/* Restrained Curved S-Divider */}
            <div className="why-cta-curve" aria-hidden="true">
              <svg
                viewBox="0 0 100 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,0 Q60,150 0,300 L100,300 L100,0 Z"
                  fill="#073B35"
                />
              </svg>
            </div>

            {/* Right Deep Forest-Green Content Panel */}
            <div className="why-cta-content">
              <div className="why-cta-eyebrow">
                <span className="why-cta-eyebrow-dash" aria-hidden="true" />
                <span>YOUR JOURNEY STARTS HERE</span>
              </div>

              <h2 className="why-cta-title">
                Let’s Make Your
                <span className="why-cta-title-sub">Next Trip Memorable.</span>
              </h2>

              <p className="why-cta-desc">
                Share your travel plans with us and discover a journey designed around you.
              </p>

              <div className="why-cta-buttons">
                <button
                  type="button"
                  onClick={handlePlanTripClick}
                  className="why-cta-btn-primary"
                >
                  <span>Plan Your Trip</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  onClick={handleContactClick}
                  className="why-cta-btn-secondary"
                >
                  <span>Contact Us</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 07. SECTION SEVEN: Global Site Footer ────────────────── */}
      <SiteFooter />
    </div>
  )
}
