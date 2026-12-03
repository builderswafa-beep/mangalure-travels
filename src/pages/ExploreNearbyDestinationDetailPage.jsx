import { useMemo, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MapPin, ExternalLink, ArrowLeft, Compass, Route, Clock, Bus, Info, X } from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { nearbyDestinationService } from '../services/nearbyDestinationService'
import NearbyDestinationCard from '../components/NearbyDestinationCard'
import './ExploreDiscoveryPages.css'

export default function ExploreNearbyDestinationDetailPage() {
  const { destSlug } = useParams()
  const [galleryOpen, setGalleryOpen] = useState(false)

  const destination = useMemo(() => {
    return nearbyDestinationService.getBySlug(destSlug)
  }, [destSlug])

  useEffect(() => {
    if (!destination) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${destination.name} | Nearby Destinations — MangaloreTravells`
  }, [destination])

  if (!destination) {
    return (
      <div className="disc-page">
        <Navbar />
        <main className="disc-container disc-detail-main">
          <h1>Destination not found</h1>
          <Link className="disc-btn-outline" to="/explore-mangalore/nearby-destinations">Back to nearby destinations</Link>
        </main>
        <SiteFooter />
      </div>
    )
  }

  const allDestinations = nearbyDestinationService.getPublished()
  const related = allDestinations
    .filter((item) => item.slug !== destination.slug)
    .slice(0, 4)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.mapsQuery || `${destination.name}, ${destination.location}`)}`
  const gallery = Array.isArray(destination.gallery) ? destination.gallery : []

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

          {/* Right Column: Single Destination Photograph */}
          <div className="disc-detail-gallery">
            <div className="disc-detail-hero-photo">
              {destination.image ? (
                <img src={destination.image} alt={destination.imageAlt || `${destination.name} destination photograph`} />
              ) : (
                <div className="nearby-card__fallback"><MapPin size={24} /><span>Photo pending review</span></div>
              )}
            </div>
            {gallery.length > 0 && (
              <button type="button" className="nearby-gallery-button" onClick={() => setGalleryOpen(true)}>
                View Photos
              </button>
            )}
          </div>
        </div>

        <div className="nearby-about-grid">
          <section className="disc-section-block nearby-about">
            <h2 className="disc-section-heading">About the Destination</h2>
            <p className="disc-prose">{destination.fullIntro}</p>
            {destination.about && <p className="disc-prose">{destination.about}</p>}
          </section>
          <aside className="nearby-travel-info" aria-label="Quick travel information">
            <h2>Quick Travel Information</h2>
            {destination.location && <div><MapPin size={16} /><span><strong>Location</strong>{destination.location}</span></div>}
            {destination.distanceFromMangaluru && <div><Route size={16} /><span><strong>Distance</strong>{destination.distanceFromMangaluru}</span></div>}
            {destination.duration && <div><Clock size={16} /><span><strong>Trip duration</strong>{destination.duration}</span></div>}
            {destination.bestTime && <div><Info size={16} /><span><strong>Best time</strong>{destination.bestTime}</span></div>}
            {destination.transport && <div><Bus size={16} /><span><strong>Transport</strong>{destination.transport}</span></div>}
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="nearby-info-link">Get Directions <ExternalLink size={14} /></a>
          </aside>
        </div>

        {/* Places to Explore */}
        {Array.isArray(destination.placesToExplore) &&
          destination.placesToExplore.length > 0 && (
            <section className="disc-section-block">
              <h2 className="disc-section-heading">Places to Explore</h2>
              <div className="nearby-attraction-grid">
                {destination.placesToExplore.map((place, idx) => (
                  <article key={idx} className="nearby-attraction-card">
                    {place.image ? <img src={place.image} alt={place.imageAlt || place.name} loading="lazy" /> : <div className="nearby-attraction-fallback"><MapPin size={16} /></div>}
                    <div>
                      <h3>{place.name}</h3>
                      {place.location && <p className="nearby-attraction-location">{place.location}</p>}
                      <p>{place.note}</p>
                      {place.detailUrl && <Link to={place.detailUrl}>View Details <ExternalLink size={13} /></Link>}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

        {destination.howToReach && (
          <section className="disc-section-block">
            <h2 className="disc-section-heading">How to Reach</h2>
            <p className="disc-prose">{destination.howToReach}</p>
          </section>
        )}

        {Array.isArray(destination.travelTips) && destination.travelTips.length > 0 && (
          <section className="nearby-travel-tips">
            <h2>Travel Tips</h2>
            <ul>{destination.travelTips.map((tip, index) => <li key={index}><Info size={15} /><span>{tip}</span></li>)}</ul>
          </section>
        )}

        {related.length > 0 && (
          <section className="nearby-related">
            <h2 className="disc-section-heading">Explore Other Nearby Destinations</h2>
            <div className="nearby-card-grid nearby-card-grid--related">
              {related.map((item) => <NearbyDestinationCard key={item.id} destination={item} compact />)}
            </div>
          </section>
        )}
      </main>

      {galleryOpen && (
        <div className="nearby-gallery-modal" role="dialog" aria-modal="true" aria-label={`${destination.name} photographs`}>
          <button type="button" className="nearby-gallery-close" onClick={() => setGalleryOpen(false)} aria-label="Close gallery"><X size={20} /></button>
          <div className="nearby-gallery-grid">
            {gallery.map((image, index) => (
              <img key={index} src={typeof image === 'string' ? image : image.src} alt={typeof image === 'string' ? `${destination.name} photograph ${index + 1}` : image.alt} loading="lazy" />
            ))}
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  )
}
