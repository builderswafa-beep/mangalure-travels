import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import NearbyDestinationCard from '../components/NearbyDestinationCard'
import { nearbyDestinationService } from '../services/nearbyDestinationService'
import './ExploreDiscoveryPages.css'

const REGION_FILTERS = [
  { id: 'all', label: 'All Destinations' },
  { id: 'coast', label: 'Beaches & Coast' },
  { id: 'hills', label: 'Hills & Rainforest' },
  { id: 'heritage', label: 'Temples & Heritage' },
]

const matchesFilter = (destination, filterId) => {
  if (filterId === 'all') return true
  const haystack = `${destination.category || ''} ${destination.travelCategory || ''} ${destination.description || ''}`.toLowerCase()
  if (filterId === 'coast') return /coast|beach|backwater/.test(haystack)
  if (filterId === 'hills') return /hill|rainforest|coffee|peak|ghat|western ghats/.test(haystack)
  if (filterId === 'heritage') return /temple|pilgrimage|heritage|jain|fort|shrine/.test(haystack)
  return true
}

export default function ExploreNearbyDestinationsPage() {
  const [heroImageFailed, setHeroImageFailed] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const destinations = useMemo(
    () => nearbyDestinationService.getPublished(),
    []
  )
  const filteredDestinations = useMemo(
    () => destinations.filter((destination) => matchesFilter(destination, activeFilter)),
    [destinations, activeFilter]
  )
  const heroDestination = destinations.find((destination) =>
    destination.image &&
    destination.imageReviewStatus === 'approved' &&
    ((destination.imageSourceUrl && destination.imageLicense) || destination.imageMediaId)
  )

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Nearby Destinations | Explore Mangalore — MangaloreTravells'
    const description = 'Explore coastal, heritage and hill destinations near Mangaluru, with destination-specific travel guidance, verified details and licensed local photography.'
    let descriptionMeta = document.querySelector('meta[name="description"]')
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta')
      descriptionMeta.name = 'description'
      document.head.appendChild(descriptionMeta)
    }
    descriptionMeta.content = description

    const canonicalUrl = `${window.location.origin}/explore-mangalore/nearby-destinations`
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    let structuredData = document.getElementById('nearby-destinations-structured-data')
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.id = 'nearby-destinations-structured-data'
      structuredData.type = 'application/ld+json'
      document.head.appendChild(structuredData)
    }
    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Nearby Destinations from Mangaluru',
      description,
      url: canonicalUrl,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: destinations.map((destination, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: destination.name,
          url: `${window.location.origin}/explore-mangalore/nearby-destinations/${destination.slug}`,
        })),
      },
    })

    return () => {
      const currentStructuredData = document.getElementById('nearby-destinations-structured-data')
      if (currentStructuredData) currentStructuredData.remove()
    }
  }, [destinations])

  return (
    <div className="disc-page nearby-listing-page">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <header className="disc-hero-wrap">
        <div className="disc-container disc-hero-inner">
          <div className="disc-hero-left">
            <nav className="disc-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">&gt;</span>
              <Link to="/explore-mangalore">Explore Mangalore</Link>
              <span className="sep">&gt;</span>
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
            {heroDestination && !heroImageFailed ? (
              <>
                <img
                  src={heroDestination.image}
                  alt={heroDestination.imageAlt || `${heroDestination.name}, ${heroDestination.location}`}
                  width="960"
                  height="640"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setHeroImageFailed(true)}
                />
                <span className="disc-hero-image-credit">
                  Photo: <a href={heroDestination.imageSourceUrl} target="_blank" rel="noreferrer">
                    {heroDestination.imageAttribution || 'View source'}
                  </a> · {heroDestination.imageLicense}
                </span>
              </>
            ) : (
              <div className="disc-hero-image-fallback" aria-hidden="true" />
            )}
          </div>
        </div>
      </header>

      {/* ── Compact Destination Grid ─────────────────────────────── */}
      <main className="disc-container disc-main">
        <div className="nearby-filter-row" role="tablist" aria-label="Filter nearby destinations">
          <div className="nearby-filter-pills">
            {REGION_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.id}
                className={`nearby-filter-pill ${activeFilter === filter.id ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <span className="nearby-filter-count">
            Showing {filteredDestinations.length} of {destinations.length} destinations
          </span>
        </div>

        <div className="nearby-card-grid">
          {filteredDestinations.map((dest) => (
            <NearbyDestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
