import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight, Compass } from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { NEARBY_DESTINATIONS } from '../data/exploreDiscoveryData'
import './ExploreDiscoveryPages.css'

export default function ExploreNearbyDestinationsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Nearby Destinations | Explore Mangalore — MangaloreTravells'
  }, [])

  return (
    <div className="disc-page">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <header className="disc-hero-wrap">
        <div className="disc-container disc-hero-inner">
          <div className="disc-hero-left">
            <nav className="disc-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">&rarr;</span>
              <Link to="/explore">Explore Mangalore</Link>
              <span className="sep">&rarr;</span>
              <span className="current">Nearby Destinations</span>
            </nav>

            <div className="disc-eyebrow">
              <Compass size={14} />
              <span>REGIONAL GETAWAYS</span>
            </div>

            <h1 className="disc-hero-title">Nearby Destinations</h1>
            <p className="disc-hero-desc">
              Discover popular destinations around Mangaluru for short trips, weekend escapes and extended travel experiences.
            </p>
          </div>

          <div className="disc-hero-right">
            <img
              src={NEARBY_DESTINATIONS[1].image}
              alt="Bekal Fort overlooking the Arabian Sea"
            />
          </div>
        </div>
      </header>

      {/* ── 4 Destination Cards (2x2 Grid) ────────────────────────── */}
      <main className="disc-container disc-main">
        <div className="disc-grid-2">
          {NEARBY_DESTINATIONS.map((dest) => (
            <article key={dest.id} className="disc-card">
              <Link
                to={`/explore-mangalore/nearby-destinations/${dest.slug}`}
                className="disc-card-media"
              >
                <img src={dest.image} alt={dest.name} loading="lazy" />
                <span className="disc-card-badge">
                  <MapPin size={12} />
                  <span>{dest.location}</span>
                </span>
              </Link>

              <div className="disc-card-body">
                <h2 className="disc-card-title">
                  <Link to={`/explore-mangalore/nearby-destinations/${dest.slug}`}>
                    {dest.name}
                  </Link>
                </h2>

                <div className="disc-card-loc">
                  <MapPin size={14} />
                  <span>{dest.location}</span>
                </div>

                <p className="disc-card-desc">{dest.description}</p>

                <div className="disc-card-footer">
                  <Link
                    to={`/explore-mangalore/nearby-destinations/${dest.slug}`}
                    className="disc-btn-dark disc-btn-dark--full"
                  >
                    <span>Explore Destination</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
