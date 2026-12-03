import { useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  MapPin,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  Compass,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import {
  NEARBY_DESTINATIONS,
  getNearbyDestinationBySlug,
} from '../data/exploreDiscoveryData'
import './ExploreDiscoveryPages.css'

export default function ExploreNearbyDestinationDetailPage() {
  const { destSlug } = useParams()

  const destination = useMemo(() => {
    return getNearbyDestinationBySlug(destSlug) || NEARBY_DESTINATIONS[0]
  }, [destSlug])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${destination.name} | Nearby Destinations — MangaloreTravells`
  }, [destination])

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    destination.mapsQuery || `${destination.name}, ${destination.location}`
  )}`

  return (
    <div className="disc-page">
      <Navbar />

      {/* ── Breadcrumb Bar ────────────────────────────────────────── */}
      <div className="disc-detail-topbar">
        <div className="disc-container">
          <nav className="disc-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">&rarr;</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">&rarr;</span>
            <Link to="/explore-mangalore/nearby-destinations">Nearby Destinations</Link>
            <span className="sep">&rarr;</span>
            <span className="current">{destination.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Main Content ──────────────────────────────────────────── */}
      <main className="disc-container disc-detail-main">
        <div className="disc-detail-hero-grid">
          <div className="disc-detail-info">
            <span className="disc-detail-badge">
              <Compass size={13} />
              <span>NEARBY DESTINATION</span>
            </span>

            <h1 className="disc-detail-title">{destination.name}</h1>

            <div className="disc-meta-list">
              <div className="disc-meta-item">
                <MapPin size={17} />
                <span>
                  <strong>District &amp; State:</strong> {destination.location}
                </span>
              </div>
            </div>

            <p className="disc-detail-intro">{destination.fullIntro}</p>

            <div className="disc-detail-actions">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="disc-btn-dark"
              >
                <span>Open Location on Map</span>
                <ExternalLink size={15} />
              </a>

              <Link
                to="/explore-mangalore/nearby-destinations"
                className="disc-btn-outline"
              >
                <ArrowLeft size={15} />
                <span>Back to Nearby Destinations</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Large Authentic Photograph + Supporting Gallery */}
          <div className="disc-detail-gallery">
            <div className="disc-detail-hero-photo">
              <img src={destination.image} alt={destination.name} />
            </div>

            {Array.isArray(destination.gallery) && destination.gallery.length > 0 && (
              <div className="disc-support-gallery">
                {destination.gallery.map((imgSrc, idx) => (
                  <div key={idx} className="disc-support-thumb">
                    <img
                      src={imgSrc}
                      alt={`${destination.name} scenic view ${idx + 2}`}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Places to Explore */}
        {Array.isArray(destination.placesToExplore) &&
          destination.placesToExplore.length > 0 && (
            <section className="disc-section-block">
              <h2 className="disc-section-heading">Places to Explore</h2>
              <div className="disc-highlights-grid">
                {destination.placesToExplore.map((place, idx) => (
                  <div key={idx} className="disc-highlight-item">
                    <CheckCircle2 size={17} />
                    <div>
                      <div style={{ fontWeight: 700, marginBottom: '2px' }}>
                        {place.name}
                      </div>
                      <div
                        style={{
                          fontWeight: 400,
                          fontSize: '0.84rem',
                          color: '#4B5563',
                        }}
                      >
                        {place.note}
                      </div>
                    </div>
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
