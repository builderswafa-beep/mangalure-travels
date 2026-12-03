import { useState, useMemo, useRef, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  MapPin,
  Clock,
  Calendar,
  Compass,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Plane,
  Car,
  Train,
  Sparkles,
  Phone,
  HelpCircle,
  ExternalLink,
  ShieldCheck,
  Heart,
  Share2,
  Navigation,
  Info,
  Camera,
  Layers,
  Map as MapIcon,
  Sun,
  Coins
} from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { destinationService } from '../services/destinationService'
import { destinationsData } from '../data/destinationsData'
import { packagesData } from '../data/packagesData'
import './DestinationDetailPage.css'

export default function DestinationDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()

  // ── Retrieve destination from service with fallback ──────────
  const destination = useMemo(() => {
    const fromService = destinationService.getDestinationBySlug(slug)
    if (fromService) return fromService
    const fromData = destinationsData.find((d) => d.slug === slug)
    return fromData || destinationService.getAllDestinations()[0]
  }, [slug])

  // ── Related tour packages ────────────────────────────────────
  const relatedPackages = useMemo(() => {
    const key = (destination.shortName || destination.name || '').toLowerCase()
    const matches = packagesData.filter((p) => {
      const matchName = (p.title || '').toLowerCase().includes(key) ||
        (p.destination || '').toLowerCase().includes(key) ||
        (destination.relatedPackageSlugs && destination.relatedPackageSlugs.includes(p.slug))
      return matchName
    })
    return matches.length > 0 ? matches : packagesData.slice(0, 3)
  }, [destination])

  // ── Favorites state ──────────────────────────────────────────
  const [isFav, setIsFav] = useState(() => destinationService.isFavourite(destination.slug))
  const [copiedLink, setCopiedLink] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [openFaq, setOpenFaq] = useState(0)

  // ── Leaflet Minimap ──────────────────────────────────────────
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)

  useEffect(() => {
    if (!mapContainerRef.current) return
    const coords = destination.coordinates || { lat: 12.9141, lng: 74.8560 }

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove()
      mapInstanceRef.current = null
    }

    try {
      const map = L.map(mapContainerRef.current, {
        center: [coords.lat, coords.lng],
        zoom: 12,
        scrollWheelZoom: false
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map)

      const pinIcon = L.divIcon({
        className: 'dest-detail-map-pin',
        html: `<div style="background:#073B35;color:#D4AF55;border:2px solid #D4AF55;border-radius:50%;width:34px;height:34px;display:flex;align-items:center;justify-content:center;font-weight:bold;box-shadow:0 3px 10px rgba(0,0,0,0.35);">📍</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 34]
      })

      L.marker([coords.lat, coords.lng], { icon: pinIcon })
        .addTo(map)
        .bindPopup(`<strong>${destination.name}</strong><br/>${destination.distanceFromMangalore}`)
        .openPopup()

      mapInstanceRef.current = map
    } catch (err) {
      console.warn('Map initialization:', err)
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [destination])

  // ── Toggle favorite ──────────────────────────────────────────
  const handleToggleFav = () => {
    const next = destinationService.toggleFavourite(destination.slug)
    setIsFav(next)
  }

  // ── Share destination link ───────────────────────────────────
  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2500)
    }
  }

  // ── Direct WhatsApp enquiry ──────────────────────────────────
  const handlePlanCustomTrip = () => {
    const msg = encodeURIComponent(
      `Hello MangaloreTravells! I would like to plan a private trip to ${destination.name} (${destination.subtitle}). Distance: ${destination.distanceFromMangalore}. Please share recommended vehicle choices, itineraries and package pricing.`
    )
    window.open(`https://wa.me/919480123456?text=${msg}`, '_blank')
  }

  // ── Scroll to section ────────────────────────────────────────
  const scrollToSection = (id) => {
    setActiveTab(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="dest-detail-page">
      <Navbar />

      {/* ── SEO Schema JSON-LD ─────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TouristDestination',
            name: destination.name,
            description: destination.shortDesc || destination.headline,
            touristType: destination.category,
            geo: {
              '@type': 'GeoCoordinates',
              latitude: destination.coordinates?.lat,
              longitude: destination.coordinates?.lng
            },
            provider: {
              '@type': 'TravelAgency',
              name: 'MangaloreTravells',
              url: 'https://mangaloretrevells.com'
            }
          })
        }}
      />

      {/* ── Top Hero Banner ────────────────────────────────────────── */}
      <section className="dest-detail-hero">
        <div
          className="dest-detail-hero__bg"
          style={{ backgroundImage: `url(${destination.heroImage || destination.image})` }}
        >
          <div className="dest-detail-hero__overlay" />
        </div>

        <div className="dest-detail-container">
          {/* Top Navigation & Actions Bar */}
          <div className="dest-detail-top-nav">
            <nav className="dest-detail-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/" className="dest-detail-breadcrumb-link">Home</Link>
              <span className="dest-detail-breadcrumb-sep">/</span>
              <Link to="/destinations" className="dest-detail-breadcrumb-link">Destinations</Link>
              <span className="dest-detail-breadcrumb-sep">/</span>
              <span className="dest-detail-breadcrumb-current">{destination.name}</span>
            </nav>

            <div className="dest-detail-actions-top">
              <button
                type="button"
                onClick={handleToggleFav}
                className={`dest-action-pill ${isFav ? 'is-active' : ''}`}
                aria-label="Save to Favourites"
              >
                <Heart size={14} fill={isFav ? '#D4AF55' : 'none'} color={isFav ? '#D4AF55' : '#FFFFFF'} />
                <span>{isFav ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="dest-action-pill"
                aria-label="Share Destination"
              >
                <Share2 size={14} />
                <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
              </button>

              <Link to="/destinations" className="dest-detail-back-btn">
                <ArrowLeft size={14} />
                <span>All Destinations</span>
              </Link>
            </div>
          </div>

          <div className="dest-detail-hero__content">
            <div className="dest-detail-eyebrow">
              <span className="dest-detail-eyebrow-dash" />
              <span>{(destination.region || 'COASTAL KARNATAKA').toUpperCase()} &bull; {destination.category?.toUpperCase() || 'GETAWAY'}</span>
            </div>

            <h1 className="dest-detail-title">
              {destination.name}
              <span className="dest-detail-title-sub">{destination.subtitle}</span>
            </h1>

            <p className="dest-detail-headline">{destination.headline || destination.shortDesc}</p>

            {/* Quick Metrics Bar */}
            <div className="dest-detail-metrics">
              <div className="dest-detail-metric-item">
                <Clock size={16} className="dest-metric-icon" />
                <div className="dest-metric-text">
                  <span className="dest-metric-label">Duration</span>
                  <span className="dest-metric-value">{destination.duration}</span>
                </div>
              </div>

              <div className="dest-detail-metric-item">
                <Calendar size={16} className="dest-metric-icon" />
                <div className="dest-metric-text">
                  <span className="dest-metric-label">Best Time</span>
                  <span className="dest-metric-value">{destination.bestTime}</span>
                </div>
              </div>

              <div className="dest-detail-metric-item">
                <MapPin size={16} className="dest-metric-icon" />
                <div className="dest-metric-text">
                  <span className="dest-metric-label">From Mangalore</span>
                  <span className="dest-metric-value">{destination.distanceFromMangalore}</span>
                </div>
              </div>

              <div className="dest-detail-metric-item">
                <Coins size={16} className="dest-metric-icon" />
                <div className="dest-metric-text">
                  <span className="dest-metric-label">Budget Tier</span>
                  <span className="dest-metric-value">{destination.budgetTier || 'Mid-range'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sticky In-Page Navigation Bar ──────────────────────────── */}
      <nav className="dest-sticky-nav" aria-label="Page Sections Navigation">
        <div className="dest-detail-container dest-sticky-nav-inner">
          <button
            type="button"
            onClick={() => scrollToSection('sec-overview')}
            className={`dest-nav-link ${activeTab === 'sec-overview' ? 'active' : ''}`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('sec-attractions')}
            className={`dest-nav-link ${activeTab === 'sec-attractions' ? 'active' : ''}`}
          >
            Attractions
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('sec-experiences')}
            className={`dest-nav-link ${activeTab === 'sec-experiences' ? 'active' : ''}`}
          >
            Things to Do
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('sec-packages')}
            className={`dest-nav-link ${activeTab === 'sec-packages' ? 'active' : ''}`}
          >
            Packages
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('sec-map')}
            className={`dest-nav-link ${activeTab === 'sec-map' ? 'active' : ''}`}
          >
            Map & Transit
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('sec-faqs')}
            className={`dest-nav-link ${activeTab === 'sec-faqs' ? 'active' : ''}`}
          >
            FAQs
          </button>
        </div>
      </nav>

      {/* ── Main Editorial Content Grid ────────────────────────────── */}
      <div className="dest-detail-body">
        <div className="dest-detail-container">
          <div className="dest-detail-main-layout">
            {/* Left Main Column */}
            <div className="dest-detail-column-left">
              {/* 01. Destination Overview */}
              <section className="dest-detail-card-box" id="sec-overview">
                <div className="dest-sec-pill-eyebrow">
                  <Info size={14} />
                  <span>DISCOVER & LEARN</span>
                </div>
                <h2 className="dest-detail-section-title">Overview & Heritage</h2>
                <p className="dest-detail-prose">{destination.longDescription}</p>

                {/* Highlights List */}
                <h3 className="dest-detail-subheading">Key Highlights & Significance</h3>
                <ul className="dest-detail-highlights-list">
                  {(destination.highlights || []).map((item, idx) => (
                    <li key={idx} className="dest-detail-highlight-item">
                      <CheckCircle2 size={16} className="dest-highlight-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 02. Key Attractions Grid */}
              <section className="dest-detail-card-box" id="sec-attractions">
                <div className="dest-sec-pill-eyebrow">
                  <Camera size={14} />
                  <span>SIGHTSEEING & LANDMARKS</span>
                </div>
                <h2 className="dest-detail-section-title">Top Attractions to Visit</h2>
                <div className="dest-attractions-cards-grid">
                  {(destination.attractions || []).map((att, idx) => (
                    <div key={idx} className="dest-attraction-card">
                      <div className="dest-attraction-card__media">
                        <img
                          src={att.image || destination.image}
                          alt={att.name}
                          className="dest-attraction-img"
                          loading="lazy"
                        />
                        <span className="dest-attraction-tag">{att.category || 'Sightseeing'}</span>
                      </div>
                      <div className="dest-attraction-card__content">
                        <h4>{att.name}</h4>
                        <p>{att.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 03. Things to Do */}
              {destination.thingsToDo && destination.thingsToDo.length > 0 && (
                <section className="dest-detail-card-box" id="sec-experiences">
                  <div className="dest-sec-pill-eyebrow">
                    <Sparkles size={14} />
                    <span>CURATED EXPERIENCES</span>
                  </div>
                  <h2 className="dest-detail-section-title">Unmissable Experiences</h2>
                  <div className="dest-detail-todo-grid">
                    {destination.thingsToDo.map((todo, idx) => (
                      <div key={idx} className="dest-detail-todo-item">
                        <span className="dest-todo-num">0{idx + 1}</span>
                        <p className="dest-todo-text">{todo}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 04. Suggested Itinerary */}
              {destination.itineraryRecommendation && (
                <section className="dest-detail-card-box">
                  <div className="dest-sec-pill-eyebrow">
                    <Compass size={14} />
                    <span>RECOMMENDED SCHEDULE</span>
                  </div>
                  <h2 className="dest-detail-section-title">Suggested Day Itinerary</h2>
                  <p className="dest-detail-prose">{destination.itineraryRecommendation}</p>
                </section>
              )}

              {/* 05. Map & Interactive Coordinates */}
              <section className="dest-detail-card-box" id="sec-map">
                <div className="dest-sec-pill-eyebrow">
                  <MapIcon size={14} />
                  <span>GEOGRAPHY & ROUTE</span>
                </div>
                <h2 className="dest-detail-section-title">Location & Route Map</h2>
                <p className="dest-detail-prose" style={{ marginBottom: 16 }}>
                  {destination.name} is located approximately {destination.distanceFromMangalore}. Chauffeur-driven AC cabs provide the most comfortable travel along this scenic highway.
                </p>

                <div className="dest-detail-minimap-wrap">
                  <iframe
                    title={`${destination.name} Location and Route Map`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      destination.coordinates
                        ? `${destination.coordinates.lat},${destination.coordinates.lng}`
                        : `${destination.name}, Karnataka, India`
                    )}&t=&z=11&ie=UTF8&iwloc=&output=embed`}
                    className="dest-detail-leaflet-canvas"
                    style={{ border: 0, width: '100%', height: '100%', minHeight: '320px' }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </section>

              {/* 06. FAQs */}
              {destination.faqs && destination.faqs.length > 0 && (
                <section className="dest-detail-card-box" id="sec-faqs">
                  <div className="dest-sec-pill-eyebrow">
                    <HelpCircle size={14} />
                    <span>VISITOR ESSENTIALS</span>
                  </div>
                  <h2 className="dest-detail-section-title">Frequently Asked Questions</h2>
                  <div className="dest-detail-faqs">
                    {destination.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx
                      return (
                        <div
                          key={idx}
                          className={`dest-faq-accordion ${isOpen ? 'dest-faq--open' : ''}`}
                        >
                          <button
                            type="button"
                            className="dest-faq-question"
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          >
                            <span>{faq.q}</span>
                            <ChevronDown
                              size={16}
                              className={`dest-faq-arrow ${isOpen ? 'dest-faq-arrow--rotated' : ''}`}
                            />
                          </button>
                          {isOpen && (
                            <div className="dest-faq-answer">
                              <p>{faq.a}</p>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </section>
              )}
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="dest-detail-sidebar">
              {/* Quick Booking Callout */}
              <div className="dest-sidebar-card dest-sidebar-booking">
                <span className="dest-sidebar-eyebrow">PRIVATE CHAUFFEUR & TOURS</span>
                <h3 className="dest-sidebar-title">Explore {destination.name} with MangaloreTravells</h3>
                <p className="dest-sidebar-desc">
                  Enjoy door-to-door AC transport, expert local route planning, temple guidance, and handpicked stays curated for your trip.
                </p>

                <button
                  type="button"
                  onClick={handlePlanCustomTrip}
                  className="dest-sidebar-btn"
                >
                  <Phone size={15} />
                  <span>Enquire via WhatsApp</span>
                </button>

                <Link
                  to="/packages#customize-package"
                  className="dest-sidebar-btn-outline"
                >
                  <span>Build Custom Itinerary</span>
                  <ArrowRight size={14} />
                </Link>

                <div className="dest-sidebar-perks">
                  <div className="dest-perk">
                    <CheckCircle2 size={14} className="dest-perk-icon" />
                    <span>Transparent all-inclusive rates</span>
                  </div>
                  <div className="dest-perk">
                    <CheckCircle2 size={14} className="dest-perk-icon" />
                    <span>Experienced multilingual chauffeurs</span>
                  </div>
                  <div className="dest-perk">
                    <CheckCircle2 size={14} className="dest-perk-icon" />
                    <span>Flexible stops & photo points</span>
                  </div>
                </div>
              </div>

              {/* Transit Information */}
              <div className="dest-sidebar-card">
                <h4 className="dest-sidebar-subheading">How to Reach</h4>
                <div className="dest-transit-list">
                  <div className="dest-transit-item">
                    <Plane size={16} className="dest-transit-icon" />
                    <div>
                      <strong>Nearest Airport:</strong>
                      <p>
                        {destination.nearestTransit?.includes('Airport')
                          ? destination.nearestTransit.split('/').find((t) => t.includes('Airport'))?.trim() || 'Mangalore International Airport (IXE)'
                          : 'Mangalore International Airport (IXE)'}
                      </p>
                    </div>
                  </div>
                  <div className="dest-transit-item">
                    <Train size={16} className="dest-transit-icon" />
                    <div>
                      <strong>Nearest Railway Station:</strong>
                      <p>
                        {destination.nearestTransit?.includes('Station')
                          ? destination.nearestTransit.split('/').find((t) => t.includes('Station'))?.trim() || 'Mangalore Central / Junction'
                          : 'Mangalore Central / Local junction'}
                      </p>
                    </div>
                  </div>
                  <div className="dest-transit-item">
                    <Car size={16} className="dest-transit-icon" />
                    <div>
                      <strong>Highway Connectivity:</strong>
                      <p>Comfortable drive via national and coastal state highways.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Tour Packages */}
              <div className="dest-sidebar-card" id="sec-packages">
                <h4 className="dest-sidebar-subheading">Curated Tour Packages</h4>
                <div className="dest-related-pkgs">
                  {relatedPackages.slice(0, 3).map((pkg) => (
                    <Link
                      key={pkg.id}
                      to={`/packages?destination=${encodeURIComponent(destination.shortName || destination.name)}`}
                      className="dest-mini-pkg"
                    >
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="dest-mini-pkg__img"
                        loading="lazy"
                      />
                      <div className="dest-mini-pkg__info">
                        <span className="dest-mini-pkg__title">{pkg.title}</span>
                        <span className="dest-mini-pkg__meta">{pkg.duration}</span>
                        <span className="dest-mini-pkg__price">
                          ₹{pkg.price ? pkg.price.toLocaleString('en-IN') : '1,799'}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  to={`/packages?destination=${encodeURIComponent(destination.shortName || destination.name)}`}
                  className="dest-view-all-pkgs-link"
                >
                  <span>View All {destination.name} Packages</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* ── Mobile Sticky Action Bar ───────────────────────────────── */}
      <div className="dest-mobile-bar">
        <button
          type="button"
          onClick={handlePlanCustomTrip}
          className="dest-mobile-btn dest-mobile-btn--whatsapp"
        >
          <Phone size={14} />
          <span>WhatsApp Enquiry</span>
        </button>
        <Link
          to={`/packages?destination=${encodeURIComponent(destination.shortName || destination.name)}`}
          className="dest-mobile-btn dest-mobile-btn--packages"
        >
          <span>View Packages</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* ── Global Footer ──────────────────────────────────────────── */}
      <SiteFooter />
    </div>
  )
}
