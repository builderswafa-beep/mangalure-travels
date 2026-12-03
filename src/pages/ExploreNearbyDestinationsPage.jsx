import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import NearbyDestinationCard from '../components/NearbyDestinationCard'
import { nearbyDestinationService } from '../services/nearbyDestinationService'
import './ExploreDiscoveryPages.css'

export default function ExploreNearbyDestinationsPage() {
  const destinations = useMemo(
    () => nearbyDestinationService.getPublished(),
    []
  )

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
              src={destinations[1]?.image || destinations[0]?.image}
              alt={destinations[1]?.imageAlt || destinations[0]?.imageAlt || 'Regional destination near Mangaluru'}
            />
          </div>
        </div>
      </header>

      {/* ── Compact Destination Grid ─────────────────────────────── */}
      <main className="disc-container disc-main">
        <div className="nearby-card-grid">
          {destinations.map((dest) => (
            <NearbyDestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
