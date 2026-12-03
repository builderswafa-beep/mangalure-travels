import { useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Calendar,
  MapPin,
  Tag,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Info,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import {
  DISCOVERY_EVENTS,
  getDiscoveryEventBySlug,
} from '../data/exploreDiscoveryData'
import './ExploreDiscoveryPages.css'

export default function ExploreEventDetailPage() {
  const { eventSlug } = useParams()

  const event = useMemo(() => {
    return getDiscoveryEventBySlug(eventSlug) || DISCOVERY_EVENTS[0]
  }, [eventSlug])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${event.shortTitle || event.title} | Events & Festivals — MangaloreTravells`
  }, [event])

  const isDasara = event.slug === 'mangalore-dasara'

  return (
    <div className="disc-page">
      <Navbar />

      {/* ── Breadcrumb Strip ──────────────────────────────────────── */}
      <div className="disc-detail-topbar">
        <div className="disc-container">
          <nav className="disc-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">&rarr;</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">&rarr;</span>
            <Link to="/explore-mangalore/events">Events &amp; Festivals</Link>
            <span className="sep">&rarr;</span>
            <span className="current">{event.shortTitle || event.title}</span>
          </nav>
        </div>
      </div>

      {/* ── Main Detail Layout ────────────────────────────────────── */}
      <main className="disc-container disc-detail-main">
        <div className="disc-detail-hero-grid">
          {/* Left Column */}
          <div className="disc-detail-info">
            <span className="disc-detail-badge">
              <Tag size={13} />
              <span>{event.category}</span>
            </span>

            <h1 className="disc-detail-title">{event.shortTitle || event.title}</h1>

            <div className="disc-meta-list">
              <div className="disc-meta-item">
                <Calendar size={17} />
                <span>
                  <strong>Season:</strong> {event.season}
                </span>
              </div>
              <div className="disc-meta-item">
                <MapPin size={17} />
                <span>
                  <strong>Location:</strong> {event.location}
                </span>
              </div>
              {event.duration && (
                <div className="disc-meta-item">
                  <Info size={17} />
                  <span>
                    <strong>Duration:</strong> {event.duration}
                  </span>
                </div>
              )}
            </div>

            <p className="disc-detail-intro">{event.shortIntro}</p>

            <div className="disc-detail-actions">
              <Link
                to={isDasara ? '/explore' : '/packages#customize-package'}
                className="disc-btn-dark"
              >
                <span>
                  {isDasara ? 'Explore Mangaluru During Dasara' : 'Plan Your Trip'}
                </span>
                <ArrowRight size={15} />
              </Link>

              <Link to="/explore-mangalore/events" className="disc-btn-outline">
                <ArrowLeft size={15} />
                <span>Back to Events</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Photo + Supporting Photos */}
          <div className="disc-detail-gallery">
            <div className="disc-detail-hero-photo">
              <img src={event.image} alt={event.title} />
            </div>

            {Array.isArray(event.gallery) && event.gallery.length > 0 && (
              <div className="disc-support-gallery">
                {event.gallery.map((imgSrc, idx) => (
                  <div key={idx} className="disc-support-thumb">
                    <img
                      src={imgSrc}
                      alt={`${event.shortTitle || event.title} view ${idx + 2}`}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* About the Festival */}
        <section className="disc-section-block">
          <h2 className="disc-section-heading">About the Festival</h2>
          <p className="disc-prose">{event.aboutFestival}</p>
          {event.scheduleNote && (
            <div className="disc-notice-box">
              <Info size={16} />
              <span>{event.scheduleNote}</span>
            </div>
          )}
        </section>

        {/* Event Highlights */}
        {Array.isArray(event.highlights) && event.highlights.length > 0 && (
          <section className="disc-section-block">
            <h2 className="disc-section-heading">Event Highlights</h2>
            <div className="disc-highlights-grid">
              {event.highlights.map((hl, idx) => (
                <div key={idx} className="disc-highlight-item">
                  <CheckCircle2 size={17} />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
