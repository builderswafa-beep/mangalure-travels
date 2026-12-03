import { useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Calendar,
  MapPin,
  Tag,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import {
  MANGALORE_ITINERARIES,
  getItineraryBySlug,
} from '../data/exploreDiscoveryData'
import './ExploreDiscoveryPages.css'

export default function ExploreItineraryDetailPage() {
  const { itinerarySlug } = useParams()

  const itinerary = useMemo(() => {
    return getItineraryBySlug(itinerarySlug) || MANGALORE_ITINERARIES[0]
  }, [itinerarySlug])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${itinerary.title} | Mangalore Itineraries — MangaloreTravells`
  }, [itinerary])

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
            <Link to="/explore-mangalore/itineraries">Itineraries</Link>
            <span className="sep">&rarr;</span>
            <span className="current">{itinerary.title}</span>
          </nav>
        </div>
      </div>

      {/* ── Main Content ──────────────────────────────────────────── */}
      <main className="disc-container disc-detail-main">
        <div className="disc-detail-hero-grid">
          <div className="disc-detail-info">
            <span className="disc-detail-badge">
              <Calendar size={13} />
              <span>{itinerary.duration}</span>
            </span>

            <h1 className="disc-detail-title">{itinerary.title}</h1>

            <div className="disc-meta-list">
              <div className="disc-meta-item">
                <Calendar size={17} />
                <span>
                  <strong>Duration:</strong> {itinerary.duration}
                </span>
              </div>
              <div className="disc-meta-item">
                <Tag size={17} />
                <span>
                  <strong>Category:</strong> {itinerary.category}
                </span>
              </div>
              <div className="disc-meta-item">
                <MapPin size={17} />
                <span>
                  <strong>Region:</strong> {itinerary.region}
                </span>
              </div>
            </div>

            <p className="disc-detail-intro">{itinerary.heroIntro}</p>

            <div className="disc-detail-actions">
              <Link to="/packages#customize-package" className="disc-btn-dark">
                <span>Plan This Trip</span>
                <ArrowRight size={15} />
              </Link>

              <Link
                to="/explore-mangalore/itineraries"
                className="disc-btn-outline"
              >
                <ArrowLeft size={15} />
                <span>Back to Itineraries</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Main Photograph */}
          <div className="disc-detail-gallery">
            <div className="disc-detail-hero-photo">
              <img src={itinerary.image} alt={itinerary.title} />
            </div>
          </div>
        </div>

        {/* Trip Highlights (3 Compact Image Cards) */}
        <section>
          <h2 className="disc-section-heading">Trip Highlights</h2>
          <div className="disc-grid-3">
            {itinerary.highlights.map((hl, idx) => (
              <article key={idx} className="disc-card">
                <div className="disc-card-media">
                  <img src={hl.image} alt={hl.name} loading="lazy" />
                </div>
                <div className="disc-card-body">
                  <h3 className="disc-card-title" style={{ fontSize: '1.12rem' }}>
                    {hl.name}
                  </h3>
                  <p className="disc-card-desc" style={{ marginBottom: 0 }}>
                    {hl.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
