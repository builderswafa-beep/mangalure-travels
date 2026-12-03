import { useState, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Clock,
  Ticket,
  Calendar,
  Navigation,
  CheckCircle2,
  ShieldCheck,
  HelpCircle,
  PhoneCall,
  Sparkles,
  ExternalLink
} from 'lucide-react'
import { mangaloreAttractions, tourismCategories } from '../data/mangaloreTourismData'
import './TourismPages.css'

export default function AttractionDetailPage({ onOpenBookingModal }) {
  const { categorySlug, attractionSlug } = useParams()
  const navigate = useNavigate()

  // Find attraction
  const attraction = useMemo(() => {
    return (
      mangaloreAttractions.find((a) => a.slug === attractionSlug) ||
      mangaloreAttractions.find((a) => a.category === categorySlug) ||
      mangaloreAttractions[0]
    )
  }, [attractionSlug, categorySlug])

  // Find parent category
  const category = useMemo(() => {
    return tourismCategories.find((c) => c.slug === categorySlug || c.id === attraction.category) || tourismCategories[0]
  }, [categorySlug, attraction.category])

  // Active gallery image
  const [activeImage, setActiveImage] = useState(attraction.gallery ? attraction.gallery[0] : attraction.image)

  const handleBookNow = (e) => {
    e.preventDefault()
    if (onOpenBookingModal) {
      onOpenBookingModal()
    } else {
      navigate('/#packages')
    }
  }

  return (
    <div className="tourism-page">
      {/* ── Top Header / Breadcrumbs Bar ────────────────────────── */}
      <div className="tourism-topbar">
        <div className="tourism-container tourism-topbar__inner">
          <Link to={`/explore-mangalore/${category.slug}`} className="tourism-back-link">
            <ArrowLeft size={16} />
            <span>Back to {category.title}</span>
          </Link>

          <nav className="tourism-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="tourism-breadcrumbs__sep">/</span>
            <Link to="/explore-mangalore">Explore Mangalore</Link>
            <span className="tourism-breadcrumbs__sep">/</span>
            <Link to={`/explore-mangalore/${category.slug}`}>{category.title}</Link>
            <span className="tourism-breadcrumbs__sep">/</span>
            <span className="tourism-breadcrumbs__current">{attraction.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Attraction Hero Section ─────────────────────────────── */}
      <header className="tourism-hero tourism-hero--detail">
        <div className="tourism-hero__bg">
          <img src={activeImage} alt={attraction.name} className="tourism-hero__img" />
          <div className="tourism-hero__overlay" />
        </div>

        <div className="tourism-container tourism-hero__content">
          <div className="tourism-eyebrow">
            <Sparkles size={14} />
            <span>{category.title.toUpperCase()}</span>
          </div>

          <h1 className="tourism-hero__h1">
            {attraction.name}
            <span className="tourism-hero__h1-sub">{attraction.tagline}</span>
          </h1>

          <div className="tourism-detail-quickstats">
            <span className="tourism-quickstat-pill">
              <MapPin size={14} />
              <span>{attraction.location}</span>
            </span>
            <span className="tourism-quickstat-pill">
              <Clock size={14} />
              <span>{attraction.timings.split(';')[0]}</span>
            </span>
            <span className="tourism-quickstat-pill">
              <Ticket size={14} />
              <span>{attraction.entryFee.split(';')[0]}</span>
            </span>
          </div>
        </div>
      </header>

      {/* ── Main Two-Column Detail Body ─────────────────────────── */}
      <main className="tourism-container tourism-detail-layout">
        {/* Left Column (68% width) */}
        <div className="tourism-detail-main">
          {/* Photo Gallery Thumbnails */}
          {attraction.gallery && attraction.gallery.length > 1 && (
            <div className="tourism-gallery-strip">
              {attraction.gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`tourism-gallery-thumb ${activeImage === img ? 'active' : ''}`}
                  aria-label={`View photo ${idx + 1}`}
                >
                  <img src={img} alt={`${attraction.name} photo ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}

          {/* Detailed Overview */}
          <section className="tourism-detail-section">
            <h2 className="tourism-detail-h2">About {attraction.name}</h2>
            <p className="tourism-detail-p">{attraction.overview}</p>
          </section>

          {/* History & Cultural Significance */}
          {attraction.history && (
            <section className="tourism-detail-section">
              <h2 className="tourism-detail-h2">Historical & Cultural Significance</h2>
              <p className="tourism-detail-p">{attraction.history}</p>
            </section>
          )}

          {/* Things to Do */}
          <section className="tourism-detail-section">
            <h2 className="tourism-detail-h2">Top Things to Do & Experiences</h2>
            <div className="tourism-checklist">
              {attraction.thingsToDo.map((item, idx) => (
                <div key={idx} className="tourism-checklist-item">
                  <CheckCircle2 size={16} className="tourism-checklist-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Facilities Available */}
          <section className="tourism-detail-section">
            <h2 className="tourism-detail-h2">Visitor Facilities</h2>
            <div className="tourism-checklist">
              {attraction.facilities.map((item, idx) => (
                <div key={idx} className="tourism-checklist-item">
                  <ShieldCheck size={16} className="tourism-checklist-icon tourism-checklist-icon--shield" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Important Visitor Guidelines */}
          <section className="tourism-detail-section tourism-detail-section--tips">
            <h2 className="tourism-detail-h2">Essential Visitor Tips</h2>
            <ul className="tourism-tips-list">
              {attraction.visitorTips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </section>

          {/* Frequently Asked Questions */}
          {attraction.faqs && attraction.faqs.length > 0 && (
            <section className="tourism-detail-section">
              <div className="tourism-faq-header">
                <HelpCircle size={20} className="tourism-faq-icon" />
                <h2 className="tourism-detail-h2">Frequently Asked Questions</h2>
              </div>
              <div className="tourism-faq-list">
                {attraction.faqs.map((faq, idx) => (
                  <details key={idx} className="tourism-faq-item" open={idx === 0}>
                    <summary className="tourism-faq-q">{faq.q}</summary>
                    <div className="tourism-faq-a">{faq.a}</div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Source Reference & Verification Footer */}
          <div className="tourism-verification-footer">
            <p>
              <strong>Data Source:</strong> Mangalore Tourism Board & Karnataka State Tourism Development
              Corporation (KSTDC) Field Verifications.
            </p>
            <p>
              <strong>Last Verified:</strong> November 2026 by MangaloreTravells.com Destination Desk.
            </p>
          </div>
        </div>

        {/* Right Column: Sticky Booking & Logistics Panel (32% width) */}
        <aside className="tourism-detail-sidebar">
          <div className="tourism-booking-card">
            <span className="tourism-booking-card__badge">FEATURED TOUR EXPERIENCE</span>
            <h3 className="tourism-booking-card__title">Visit {attraction.name} with Us</h3>
            <p className="tourism-booking-card__desc">
              Book a hassle-free day tour or customized holiday package including AC cab transport,
              flexible pickup, and expert local driver-guide.
            </p>

            <div className="tourism-booking-card__perks">
              <div className="tourism-booking-perk">
                <CheckCircle2 size={14} className="tourism-booking-perk__icon" />
                <span>Doorstep Hotel / Airport Pickup</span>
              </div>
              <div className="tourism-booking-perk">
                <CheckCircle2 size={14} className="tourism-booking-perk__icon" />
                <span>Sanitized Private AC Vehicles</span>
              </div>
              <div className="tourism-booking-perk">
                <CheckCircle2 size={14} className="tourism-booking-perk__icon" />
                <span>No Hidden Charges or Toll Extra</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBookNow}
              className="tourism-booking-card__btn"
            >
              <span>Enquire & Book This Tour</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* How to Reach Card */}
          <div className="tourism-info-card">
            <h3 className="tourism-info-card__title">
              <Navigation size={16} />
              <span>How to Reach</span>
            </h3>
            <p className="tourism-info-card__p">{attraction.howToReach}</p>

            <h3 className="tourism-info-card__title" style={{ marginTop: '16px' }}>
              <Calendar size={16} />
              <span>Best Time to Visit</span>
            </h3>
            <p className="tourism-info-card__p">{attraction.bestTimeToVisit}</p>

            <h3 className="tourism-info-card__title" style={{ marginTop: '16px' }}>
              <Clock size={16} />
              <span>Operating Timings</span>
            </h3>
            <p className="tourism-info-card__p">{attraction.timings}</p>
          </div>
        </aside>
      </main>
    </div>
  )
}
