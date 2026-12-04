// ============================================================================
// ExploreListingDetailPage.jsx — Unified Location Detail Page
// Balanced 45/55 Intro + 65/35 Main Two-Column Layout, On-Demand Interactive Map,
// Haversine Nearby Attractions, Category-Specific Tips & Strict Data Honesty
// ============================================================================

import { useState, useMemo, useEffect } from 'react'
import { useParams, Link, useLocation } from 'react-router-dom'
import {
  MapPin,
  Heart,
  Share2,
  Printer,
  CheckCircle2,
  Clock,
  Calendar,
  Ticket,
  Compass,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  X,
  ChevronLeft,
  Plane,
  Train,
  Bus,
  Check,
  Info,
  Layers,
  Map as MapIcon
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import './ExploreListingDetailPage.css'

const INTEREST_SLUGS = [
  'culture-festivals',
  'things-to-do',
  'nature-wildlife',
  'shopping-markets',
  'photography-spots',
  'hidden-gems',
]

const VISITOR_HELP_CATEGORIES = new Set([
  'bus-stands',
  'city-bus-routes',
  'railway',
  'airport',
  'ports-and-ferry',
  'hospitals',
  'colleges-and-universities',
  'shopping',
  'banks-and-atms',
  'parking',
  'police-and-safety',
  'essential-services',
])

export default function ExploreListingDetailPage() {
  const { listingSlug, categorySlug, attractionSlug, slug: paramSlug } = useParams()
  const slug = listingSlug || attractionSlug || paramSlug || categorySlug
  const location = useLocation()

  const [activeTab, setActiveTab] = useState('overview')
  const [isSaved, setIsSaved] = useState(false)
  const [shareToast, setShareToast] = useState(false)
  const [showInteractiveMap, setShowInteractiveMap] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [failedImageSrc, setFailedImageSrc] = useState(null)

  const listing = useMemo(() => {
    return exploreMangaloreService.getListingBySlug(slug)
  }, [slug])

  const fromInterest = location.state?.fromInterest
  const fromInterestTitle = location.state?.fromInterestTitle

  // Authentic gallery only — never pad with stock or unrelated photos
  const gallery = useMemo(() => {
    if (!listing) return []
    if (Array.isArray(listing.gallery) && listing.gallery.length > 0) {
      return listing.gallery.filter(Boolean)
    }
    return listing.image ? [listing.image] : []
  }, [listing])
  const primaryImageFailed = gallery.length > 0 && failedImageSrc === gallery[0]

  // Genuine geographic proximity (Haversine km when coordinates differ and are valid)
  const nearbyPlaces = useMemo(() => {
    if (!listing) return []
    const calcKm = (lat1, lng1, lat2, lng2) => {
      const toRad = (d) => (d * Math.PI) / 180
      const R = 6371
      const dLat = toRad(lat2 - lat1)
      const dLng = toRad(lng2 - lng1)
      const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
      return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)))
    }

    const getCoords = (item) => {
      const source = item.coordinates || item
      if (source.lat == null || source.lng == null) return null
      const lat = Number(source.lat)
      const lng = Number(source.lng)
      return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null
    }
    const baseCoords = getCoords(listing)
    const isHelpPlace = VISITOR_HELP_CATEGORIES.has(listing.primaryCategory || listing.category)
    const allPublished = exploreMangaloreService
      .getListings()
      .filter((item) => item.isPublished !== false && item.published !== false && item.slug !== listing.slug)

    if (baseCoords) {
      const candidates = allPublished
        .map((item) => {
          const coords = getCoords(item)
          return coords
            ? { ...item, _km: calcKm(baseCoords.lat, baseCoords.lng, coords.lat, coords.lng) }
            : null
        })
        .filter(Boolean)
        .sort((a, b) => a._km - b._km)

      const sourceCategory = listing.primaryCategory || listing.category
      const nearbyCategoryPriority = {
        'colleges-and-universities': ['bus-stands', 'city-bus-routes', 'railway', 'essential-services'],
        hospitals: ['essential-services', 'bus-stands', 'city-bus-routes', 'railway'],
        railway: ['bus-stands', 'city-bus-routes', 'parking'],
        'bus-stands': ['city-bus-routes', 'railway', 'parking'],
        'city-bus-routes': ['bus-stands', 'railway'],
        airport: ['bus-stands', 'city-bus-routes', 'parking'],
        'ports-and-ferry': ['bus-stands', 'city-bus-routes', 'parking'],
        shopping: ['shopping', 'parking', 'bus-stands'],
        'banks-and-atms': ['banks-and-atms', 'essential-services', 'bus-stands'],
        parking: ['shopping', 'bus-stands', 'essential-services'],
        'police-and-safety': ['essential-services', 'bus-stands'],
        'essential-services': ['hospitals', 'banks-and-atms', 'bus-stands'],
      }[sourceCategory]
      const relevantCandidates = nearbyCategoryPriority
        ? candidates.filter((item) => nearbyCategoryPriority.includes(item.primaryCategory || item.category))
        : candidates
      const nearbyCandidates = nearbyCategoryPriority
        ? relevantCandidates
        : candidates

      // Pick diverse nearby attractions (avoid clustering identical coordinate clones)
      const picked = []
      const seenNames = new Set([String(listing.name || '').toLowerCase()])
      for (const item of nearbyCandidates) {
        const key = String(item.name || '').toLowerCase()
        if (seenNames.has(key)) continue
        seenNames.add(key)
        picked.push({
          ...item,
          category: item.locality || item.taluk || item.categoryTitle,
          distanceLabel: item._km >= 1 ? `~${item._km} km` : null,
        })
        if (picked.length === 3) break
      }
      if (picked.length > 0) return picked
    }

    if (Array.isArray(listing.nearbyPlaces) && listing.nearbyPlaces.length > 0) {
      return listing.nearbyPlaces.slice(0, 3)
    }

    if (isHelpPlace) return []

    const sameTaluk = allPublished.filter(
      (item) => listing.taluk && item.taluk && item.taluk.toLowerCase() === listing.taluk.toLowerCase()
    )
    if (sameTaluk.length > 0) return sameTaluk.slice(0, 3)

    const interestKey =
      fromInterest ||
      (INTEREST_SLUGS.includes(listing.primaryCategory) ? listing.primaryCategory : null)
    if (interestKey) {
      return exploreMangaloreService
        .getInterestListings(interestKey)
        .filter((item) => item.slug !== listing.slug)
        .slice(0, 3)
    }
    return []
  }, [listing, fromInterest])

  useEffect(() => {
    setActiveTab('overview')
    setShowInteractiveMap(false)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    if (listing) {
      document.title = `${listing.name} | ${listing.locality || listing.taluk || 'Mangaluru'} — MangaloreTravells`
      const favs = exploreMangaloreService.getFavourites()
      setIsSaved(favs.includes(listing.id))
    }
  }, [listing])

  const handleToggleSave = () => {
    if (!listing) return
    const updated = exploreMangaloreService.toggleFavourite(listing.id)
    setIsSaved(updated.includes(listing.id))
  }

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setShareToast(true)
      setTimeout(() => setShareToast(false), 2400)
    }
  }

  const handlePrint = () => window.print()

  if (!listing) {
    return (
      <div className="detail-page-root">
        <Navbar />
        <main className="detail-not-found-sec">
          <div className="cat-container">
            <h1>Place Not Found</h1>
            <p>We could not find the requested destination &ldquo;{slug}&rdquo;.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '20px' }}>
              <Link to="/explore-mangalore/categories" className="cat-hero-btn-gold">
                Browse All Categories
              </Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  const categoryBackLink = fromInterest
    ? `/explore-mangalore/interest/${fromInterest}`
    : listing.serviceCategoryId
    ? `/explore-mangalore/services/${listing.serviceCategoryId}`
    : VISITOR_HELP_CATEGORIES.has(listing.primaryCategory || listing.category)
    ? `/explore-mangalore/services/${listing.primaryCategory || listing.category}`
    : INTEREST_SLUGS.includes(listing.primaryCategory)
    ? `/explore-mangalore/interest/${listing.primaryCategory}`
    : `/explore-mangalore/category/${listing.primaryCategory || listing.category || 'places-to-visit'}`

  const categoryBackLabel = fromInterestTitle || listing.categoryTitle || 'Directory'

  const locationDisplay = [
    listing.locality,
    listing.taluk && listing.locality?.toLowerCase() !== listing.taluk?.toLowerCase() ? listing.taluk : null,
    listing.district || 'Dakshina Kannada'
  ].filter(Boolean).join(', ')

  const mapCoordinates = listing.coordinates || (
    listing.lat != null && listing.lng != null ? { lat: listing.lat, lng: listing.lng } : null
  )
  const googleMapsUrl = listing.directions || (mapCoordinates
    ? `https://www.google.com/maps/search/?api=1&query=${mapCoordinates.lat},${mapCoordinates.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${listing.name}, ${locationDisplay}`)}`)

  const catLower = (listing.primaryCategory || listing.category || listing.categoryTitle || '').toLowerCase()
  const isVisitorHelpListing = VISITOR_HELP_CATEGORIES.has(catLower)
  const isServiceOrUtility =
    catLower.includes('health') ||
    catLower.includes('hospital') ||
    catLower.includes('bank') ||
    catLower.includes('education') ||
    catLower.includes('college') ||
    catLower.includes('transport') ||
    catLower.includes('airport') ||
    catLower.includes('railway') ||
    catLower.includes('bus') ||
    catLower.includes('emergency')

  // Strictly verified Quick Information rows — zero invented hours or fees
  const verifiedTimings = listing.timings && !listing.timings.toLowerCase().includes('not confirmed')
    ? listing.timings
    : null
  const verifiedEntryFee = !isServiceOrUtility && listing.entryFee && !listing.entryFee.toLowerCase().includes('not confirmed')
    ? listing.entryFee
    : null
  const bestTimeVal = !isVisitorHelpListing && !isServiceOrUtility
    ? listing.bestTimeToVisit || listing.bestTime || null
    : null

  const quickFacts = [
    { icon: MapPin, label: isVisitorHelpListing && listing.address ? 'Address' : 'Location', value: isVisitorHelpListing && listing.address ? listing.address : locationDisplay },
    { icon: Layers, label: 'Category', value: listing.subcategory || listing.categoryTitle || categoryBackLabel },
    verifiedTimings && { icon: Clock, label: 'Opening Hours', value: verifiedTimings },
    verifiedEntryFee && { icon: Ticket, label: 'Entry Fee', value: verifiedEntryFee },
    bestTimeVal && { icon: Calendar, label: 'Best Time to Visit', value: bestTimeVal },
    (listing.phone || listing.contact) && {
      icon: Info,
      label: 'Contact',
      value: listing.phone || listing.contact,
      href: `tel:${String(listing.phone || listing.contact).replace(/[^\d+]/g, '')}`,
    },
    listing.website && { icon: ExternalLink, label: 'Official Website', value: listing.website.replace(/^https?:\/\//, '').replace(/\/$/, ''), href: listing.website },
    listing.lastVerified && { icon: CheckCircle2, label: 'Last Verified', value: listing.lastVerified },
  ].filter(Boolean)

  // Check if How to Reach or Facilities actually have meaningful data
  const hasHowToReach = Boolean(
    listing.howToReach &&
      (typeof listing.howToReach === 'string'
        ? listing.howToReach.trim().length > 0
        : listing.howToReach.byAir || listing.howToReach.byRail || listing.howToReach.byRoad)
  )
  const hasFacilities = Array.isArray(listing.facilities) && listing.facilities.length > 0

  const highlights = Array.isArray(listing.highlights)
    ? listing.highlights.filter(Boolean)
    : []
  const hasConnectivity = hasHowToReach || Boolean(mapCoordinates?.lat != null && mapCoordinates?.lng != null) || nearbyPlaces.length > 0
  const specificTab = {
    'colleges-and-universities': { id: 'academics', label: 'Academics' },
    hospitals: { id: 'specialities', label: 'Specialities' },
    'city-bus-routes': { id: 'route-information', label: 'Route Information' },
    'bus-stands': { id: 'transport-services', label: 'Transport Services' },
    railway: { id: 'connectivity', label: 'Connectivity' },
    airport: { id: 'connectivity', label: 'Connectivity' },
    'ports-and-ferry': { id: 'connectivity', label: 'Connectivity' },
    shopping: { id: 'services', label: 'Shopping & Services' },
    'banks-and-atms': { id: 'services', label: 'Banking Services' },
    parking: { id: 'services', label: 'Parking Information' },
    'police-and-safety': { id: 'services', label: 'Safety Services' },
    'essential-services': { id: 'services', label: 'Services' },
  }[catLower]
  const navTabs = [
    { id: 'overview', label: 'Overview', show: true },
    specificTab && { ...specificTab, show: highlights.length > 0 },
    { id: 'facilities', label: 'Facilities', show: hasFacilities },
    { id: 'connectivity', label: 'Connectivity', show: isVisitorHelpListing && hasConnectivity && specificTab?.id !== 'connectivity' },
    { id: 'contact', label: 'Contact', show: isVisitorHelpListing && Boolean(listing.phone || listing.contact || listing.website || listing.officialUrl) },
  ].filter((tab) => tab && tab.show)

  // Contextual tips specific to destination category (never generic filler)
  const storedTips = Array.isArray(listing.visitorTips) && listing.visitorTips.length > 0
    ? listing.visitorTips
    : Array.isArray(listing.tips) && listing.tips.length > 0
    ? listing.tips
    : Array.isArray(listing.thingsToKnow) && listing.thingsToKnow.length > 0
    ? listing.thingsToKnow
    : []
  const helpTipFallbacks = {
    'bus-stands': ['Confirm the current departure point and operator before boarding.', 'Check the terminal or operator for holiday service changes.'],
    'city-bus-routes': ['Confirm current route and stop information with the operator before travel.', 'Check for service changes on weekends and public holidays.'],
    railway: ['Confirm train times, platform information and service updates through Indian Railways.', 'Allow time for station access and ticket checks.'],
    airport: ['Check live flight status and terminal updates on the airport website.', 'Confirm ground transport availability before your arrival.'],
    'ports-and-ferry': ['Confirm whether the location serves passengers or commercial vessels before planning a trip.', 'Check local operating notices and weather-related service changes.'],
    hospitals: ['Contact the hospital to confirm department access and current outpatient hours.', 'For emergencies, use the listed hospital contact or official emergency services.'],
    'colleges-and-universities': ['Check the institution website for current admissions, academic notices and visitor access rules.', 'Confirm campus entry requirements before travelling.'],
    shopping: ['Check the centre or market’s current opening hours before visiting.', 'Confirm parking and accessibility arrangements with the venue.'],
    'banks-and-atms': ['Confirm branch hours and available services with the bank before visiting.', 'Use official bank channels for account or card assistance.'],
    parking: ['Check posted signs for current access rules and charges.', 'Do not leave valuables visible in parked vehicles.'],
    'police-and-safety': ['Use official emergency channels for urgent assistance.', 'Confirm the station jurisdiction before making a non-emergency visit.'],
    'essential-services': ['Confirm current operating hours and availability directly with the service provider.', 'Use the listed official contact for service-specific assistance.'],
  }
  const filteredStoredTips = isVisitorHelpListing
    ? storedTips.filter((tip) => !/^(Located in |Confirm current working hours|Public transport connections are available nearby)/i.test(tip))
    : storedTips
  const tipsSource = filteredStoredTips.length
    ? filteredStoredTips
    : isVisitorHelpListing
    ? helpTipFallbacks[catLower] || []
    : catLower.includes('beach')
    ? [
        'Observe shoreline warning flags and avoid swimming beyond marked shallow zones.',
        'Coastal swell strengthens significantly during southwest monsoon (June–September).',
        'Carry sun protection, drinking water, and use designated waste bins.'
      ]
    : catLower.includes('temple') || catLower.includes('church') || catLower.includes('mosque') || catLower.includes('religious')
    ? [
        'Dress modestly and follow footwear removal rules at sanctuary entrances.',
        'Confirm daily darshan or prayer hall timings before planning group visits.',
        'Respect local quietness and sanctum photography rules.'
      ]
    : catLower.includes('trek') || catLower.includes('hill') || catLower.includes('waterfall') || catLower.includes('nature') || catLower.includes('hidden')
    ? [
        'Check Karnataka Forest Department entry or trek permit rules before heading into Western Ghats trails.',
        'Wear sturdy grip footwear and avoid waterfall boulders during heavy rain.',
        'Begin forest or hill ascents early morning with sufficient drinking water.'
      ]
    : [
        `Check local operating schedules and access roads around ${listing.locality || listing.taluk || 'Mangaluru'} before visiting.`,
        'Carry drinking water and use official transit portals for regional travel planning.',
        'Follow local signage and conservation guidelines at public premises.'
      ]

  return (
    <div className="detail-page-root">
      <Navbar />

      {shareToast && (
        <div className="detail-share-toast" role="status">
          <CheckCircle2 size={16} color="#10B981" />
          <span>Link copied to clipboard</span>
        </div>
      )}

      {/* ── Section A: Compact Breadcrumb ───────────────────────────────── */}
      <div className="detail-breadcrumb-strip">
        <div className="detail-container">
          <nav className="detail-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">/</span>
            {isVisitorHelpListing && (
              <>
                <Link to="/explore#visitor-help-centre">Visitor Help Centre</Link>
                <span className="sep">/</span>
              </>
            )}
            <Link to={categoryBackLink}>{categoryBackLabel}</Link>
            <span className="sep">/</span>
            <span className="current" aria-current="page">{listing.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Section B: Destination Introduction (45% Content / 55% Photo) ─ */}
      <header className="detail-header-sec detail-header-sec--split">
        <div className="detail-container">
          <div className="detail-hero-split-grid">
            <div className="detail-hero-left">
              <span className="detail-eyebrow">
                {listing.subcategory || listing.categoryTitle || categoryBackLabel}
              </span>

              <h1 className="detail-title">{listing.name}</h1>

              <div className="detail-meta-row">
                <span className="detail-location-text">
                  <MapPin size={15} className="loc-pin" aria-hidden="true" />
                  <span>{locationDisplay}</span>
                </span>

                {listing.isVerified && (
                  <span className="detail-verified-badge">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>Editorial Verified</span>
                  </span>
                )}
              </div>

              <p className="detail-intro-desc">
                {listing.overview || listing.shortDesc || listing.description}
              </p>

              <div className="detail-actions-group">
                <button
                  type="button"
                  className={`detail-action-btn ${isSaved ? 'is-saved' : ''}`}
                  onClick={handleToggleSave}
                >
                  <Heart
                    size={16}
                    fill={isSaved ? '#DC2626' : 'none'}
                    color={isSaved ? '#DC2626' : '#172C27'}
                  />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button type="button" className="detail-action-btn" onClick={handleShare}>
                  <Share2 size={16} color="#172C27" />
                  <span>Share</span>
                </button>

                <button type="button" className="detail-action-btn" onClick={handlePrint}>
                  <Printer size={16} color="#172C27" />
                  <span>Print</span>
                </button>
              </div>
            </div>

            {/* Single clean landscape photograph (natural colors, no overlays); collapsed cleanly if unavailable */}
            {gallery.length > 0 && (
              <div className="detail-hero-right">
                <figure className="detail-hero-figure">
                  {!primaryImageFailed ? <div
                    className="detail-single-photo-wrap detail-single-photo-wrap--hero"
                    onClick={() => {
                      setLightboxIndex(0)
                      setLightboxOpen(true)
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setLightboxIndex(0)
                        setLightboxOpen(true)
                      }
                    }}
                    aria-label={`View larger photo of ${listing.name}`}
                  >
                    <img
                      src={gallery[0]}
                      alt={listing.imageAlt || `${listing.name} in ${locationDisplay}`}
                      className="detail-single-photo"
                      fetchPriority="high"
                      onError={() => setFailedImageSrc(gallery[0])}
                    />
                  </div> : (
                    <div className="detail-photo-pending" role="status">
                      <Info size={20} />
                      <strong>Photograph pending verification</strong>
                      <span>The available photograph could not be loaded.</span>
                    </div>
                  )}
                  {(listing.imageAttribution || listing.imageSourceUrl) && (
                    <figcaption className="detail-photo-credit">
                      {listing.imageAttribution && <span>Photo: {listing.imageAttribution}</span>}
                      {listing.imageSourceUrl && (
                        <a href={listing.imageSourceUrl} target="_blank" rel="noopener noreferrer">
                          Source ↗
                        </a>
                      )}
                    </figcaption>
                  )}
                  {gallery.length > 1 && !primaryImageFailed && (
                    <button
                      type="button"
                      className="detail-view-photos"
                      onClick={() => {
                        setLightboxIndex(0)
                        setLightboxOpen(true)
                      }}
                    >
                      View {gallery.length} photos <ArrowRight size={14} />
                    </button>
                  )}
                </figure>
              </div>
            )}
            {gallery.length === 0 && (
              <div className="detail-hero-right">
                <div className="detail-photo-pending" role="status">
                  <Info size={20} />
                  <strong>Photograph pending verification</strong>
                  <span>No verified location-specific photograph is available yet.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Section C: Horizontal Scrollable Navigation Tabs ────────────── */}
      {navTabs.length > 1 && (
        <nav className="detail-sticky-nav-strip" aria-label="Destination sections">
          <div className="detail-container">
            <div className="detail-tabs-bar" role="tablist">
              {navTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`detail-tab-btn ${activeTab === tab.id ? 'detail-tab-btn--active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* ── Section D: Main Information (65% Left / 35% Right Quick Info) ─ */}
      <main className="detail-main-split">
        <div className="detail-container">
          {activeTab === 'overview' && (
            <>
              <div className="detail-overview-grid">
                {/* Left Column (~65%) */}
                <div className="detail-content-col">
                  <section className="detail-section">
                    <h2 className="detail-sec-heading">About {listing.name}</h2>
                    <div className="detail-rich-prose">
                      <p>{listing.about || listing.description || listing.fullDesc || listing.shortDesc}</p>
                      {listing.fullDesc && listing.fullDesc !== listing.description && (
                        <p>{listing.fullDesc}</p>
                      )}
                    </div>
                  </section>

                  {highlights.length > 0 && (
                    <section className="detail-section">
                      <h2 className="detail-sec-heading">{specificTab?.label || 'Key Information'}</h2>
                      <div className="detail-help-highlights">
                        {highlights.slice(0, 4).map((highlight, index) => (
                          <article key={`${listing.id}-highlight-${index}`} className="detail-help-highlight">
                            <CheckCircle2 size={17} aria-hidden="true" />
                            <p>{highlight}</p>
                          </article>
                        ))}
                      </div>
                    </section>
                  )}

                  {listing.culturalSignificance && (
                    <section className="detail-section">
                      <h2 className="detail-sec-heading">Heritage &amp; Significance</h2>
                      <div className="detail-rich-prose">
                        <p>{listing.culturalSignificance}</p>
                      </div>
                    </section>
                  )}

                  {listing.naturalFeatures && (
                    <section className="detail-section">
                      <h2 className="detail-sec-heading">Coastal &amp; Natural Features</h2>
                      <div className="detail-rich-prose">
                        <p>{listing.naturalFeatures}</p>
                      </div>
                    </section>
                  )}

                  {hasHowToReach && (
                    <section className="detail-section">
                      <h2 className="detail-sec-heading">How to Reach</h2>
                      {typeof listing.howToReach === 'string' ? (
                        <div className="detail-rich-prose">
                          <p>{listing.howToReach}</p>
                        </div>
                      ) : (
                        <div className="reach-cards-grid">
                          {listing.howToReach.byRoad && (
                            <div className="reach-card">
                              <div className="reach-ico"><Bus size={18} /></div>
                              <div>
                                <strong>By Road</strong>
                                <p>{listing.howToReach.byRoad}</p>
                              </div>
                            </div>
                          )}
                          {listing.howToReach.byRail && (
                            <div className="reach-card">
                              <div className="reach-ico"><Train size={18} /></div>
                              <div>
                                <strong>By Rail</strong>
                                <p>{listing.howToReach.byRail}</p>
                              </div>
                            </div>
                          )}
                          {listing.howToReach.byAir && (
                            <div className="reach-card">
                              <div className="reach-ico"><Plane size={18} /></div>
                              <div>
                                <strong>By Air</strong>
                                <p>{listing.howToReach.byAir}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </section>
                  )}

                  {hasFacilities && (
                    <section className="detail-section">
                      <h2 className="detail-sec-heading">{isVisitorHelpListing ? (catLower === 'colleges-and-universities' ? 'Campus Facilities' : 'Available Facilities') : 'Available Facilities'}</h2>
                      <div className="facilities-tags-grid">
                        {listing.facilities.map((fac, fIdx) => (
                          <div key={fIdx} className="facility-pill-item">
                            <CheckCircle2 size={15} className="fac-check" aria-hidden="true" />
                            <span>{fac}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                {/* Right Column (~35%): One Compact Quick Information + On-Demand Map Card */}
                <aside className="detail-quickinfo-aside">
                  <div className="sidebar-card quick-info-card">
                    <h2 className="sidebar-card-title">Quick Information</h2>

                    <ul className="quick-info-list">
                      {quickFacts.map((fact, idx) => {
                        const IconComp = fact.icon || Info
                        return (
                          <li key={idx} className="quick-info-item">
                            <div className="qi-ico">
                              <IconComp size={16} aria-hidden="true" />
                            </div>
                            <div>
                              <span className="qi-label">{fact.label}</span>
                              <strong className="qi-val">
                                {fact.href ? (
                                  <a href={fact.href} target={fact.href.startsWith('http') ? '_blank' : undefined} rel={fact.href.startsWith('http') ? 'noreferrer' : undefined}>
                                    {fact.value}
                                  </a>
                                ) : fact.value}
                              </strong>
                            </div>
                          </li>
                        )
                      })}
                    </ul>

                    <div className="qi-map-actions">
                      <a
                        href={googleMapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="sidebar-gold-btn"
                      >
                        <span>Get Directions</span>
                        <ArrowRight size={16} />
                      </a>

                      <button
                        type="button"
                        className="sidebar-map-toggle-btn"
                        onClick={() => setShowInteractiveMap((prev) => !prev)}
                        aria-expanded={showInteractiveMap}
                      >
                        <MapIcon size={15} />
                        <span>{showInteractiveMap ? 'Hide Map Preview' : 'Load Interactive Map'}</span>
                      </button>
                    </div>

                    {showInteractiveMap && (
                      <div className="qi-ondemand-map">
                        <iframe
                          title={`${listing.name} Interactive Map`}
                          src={`https://maps.google.com/maps?q=${encodeURIComponent(
                            mapCoordinates?.lat != null && mapCoordinates?.lng != null
                              ? `${mapCoordinates.lat},${mapCoordinates.lng}`
                              : `${listing.name}, ${locationDisplay}`
                          )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                          className="sidebar-map-frame"
                          style={{ border: 0, width: '100%', height: '210px', borderRadius: '8px' }}
                          loading="lazy"
                          allowFullScreen
                          referrerPolicy="no-referrer-when-downgrade"
                        />
                      </div>
                    )}

                    {(listing.website || listing.officialUrl) && (
                      <a
                        href={listing.website || listing.officialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="sidebar-map-link"
                      >
                        <span>Official Reference</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </aside>
              </div>

              {/* ── Section E: Nearby Places (3 Compact Geographic Cards) ── */}
              {nearbyPlaces.length > 0 && (
                <section className="detail-nearby-strip" aria-label="Nearby Places">
                  <div className="detail-nearby-strip-head">
                    <h2>{isVisitorHelpListing ? 'Nearby Visitor Services' : 'Nearby Places'}</h2>
                    <Link to={isVisitorHelpListing ? '/explore-mangalore/services' : categoryBackLink} className="detail-nearby-view-all">
                      <span>{isVisitorHelpListing ? 'Browse Visitor Help Centre' : `Explore All ${categoryBackLabel}`}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>

                  <div className="detail-nearby-strip-cards">
                    {nearbyPlaces.slice(0, 3).map((nb, nIdx) => (
                      <Link
                        key={nb.id || nb.slug || nIdx}
                        to={`/places/${nb.slug}`}
                        className="nearby-strip-card"
                      >
                        {nb.image ? (
                          <img
                            src={nb.image}
                            alt={nb.name}
                            className="nearby-strip-img"
                            loading="lazy"
                          />
                        ) : (
                          <div className="nearby-strip-img nearby-thumb--placeholder" aria-hidden="true">
                            <Compass size={18} />
                          </div>
                        )}
                        <div className="nearby-strip-info">
                          <strong>{nb.name}</strong>
                          <span>
                            {nb.locality || nb.category || 'Dakshina Kannada'}
                            {nb.distanceLabel ? ` • ${nb.distanceLabel}` : ''}
                          </span>
                        </div>
                        <span className="nearby-strip-arrow" aria-hidden="true">
                          <ArrowRight size={14} />
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* ── Section F: Soft Sage Travel Tips ───────────────────── */}
              <section className="detail-travel-tips-panel" aria-label="Travel Tips">
                <div className="detail-travel-tips-head">
                  <Compass size={20} aria-hidden="true" />
                  <h2>{isServiceOrUtility ? 'Visitor Guidance' : 'Travel Tips'}</h2>
                </div>
                <div className="detail-travel-tips-grid">
                  {tipsSource.slice(0, 4).map((tip, idx) => (
                    <div key={idx} className="detail-travel-tip-item">
                      <span className="detail-travel-tip-ico" aria-hidden="true">
                        {idx === 0 ? <Clock size={16} /> : idx === 1 ? <Compass size={16} /> : idx === 2 ? <Info size={16} /> : <Check size={16} />}
                      </span>
                      <p>{tip}</p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* TAB: HOW TO REACH */}
          {activeTab === 'how-to-reach' && hasHowToReach && (
            <section className="detail-tab-panel">
              <h2 className="detail-sec-heading">How to Reach {listing.name}</h2>
              {typeof listing.howToReach === 'string' ? (
                <div className="detail-rich-prose">
                  <p>{listing.howToReach}</p>
                </div>
              ) : (
                <div className="reach-cards-grid">
                  {listing.howToReach.byRoad && (
                    <div className="reach-card">
                      <div className="reach-ico"><Bus size={20} /></div>
                      <div>
                        <strong>By Road</strong>
                        <p>{listing.howToReach.byRoad}</p>
                      </div>
                    </div>
                  )}
                  {listing.howToReach.byRail && (
                    <div className="reach-card">
                      <div className="reach-ico"><Train size={20} /></div>
                      <div>
                        <strong>By Rail</strong>
                        <p>{listing.howToReach.byRail}</p>
                      </div>
                    </div>
                  )}
                  {listing.howToReach.byAir && (
                    <div className="reach-card">
                      <div className="reach-ico"><Plane size={20} /></div>
                      <div>
                        <strong>By Air</strong>
                        <p>{listing.howToReach.byAir}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* TAB: FACILITIES */}
          {activeTab === 'facilities' && hasFacilities && (
            <section className="detail-tab-panel">
              <h2 className="detail-sec-heading">{catLower === 'colleges-and-universities' ? 'Campus Facilities' : 'Available Facilities'}</h2>
              <div className="facilities-tags-grid">
                {listing.facilities.map((fac, fIdx) => (
                  <div key={fIdx} className="facility-pill-item">
                    <CheckCircle2 size={15} className="fac-check" aria-hidden="true" />
                    <span>{fac}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {specificTab && specificTab.id !== 'connectivity' && activeTab === specificTab.id && highlights.length > 0 && (
            <section className="detail-tab-panel">
              <h2 className="detail-sec-heading">{specificTab.label}</h2>
              <div className="detail-help-highlights">
                {highlights.map((highlight, index) => (
                  <article key={`${listing.id}-tab-highlight-${index}`} className="detail-help-highlight">
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <p>{highlight}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'connectivity' && (
            <section className="detail-tab-panel">
              <h2 className="detail-sec-heading">Location &amp; Connectivity</h2>
              {hasHowToReach ? (
                typeof listing.howToReach === 'string' ? (
                  <div className="detail-rich-prose"><p>{listing.howToReach}</p></div>
                ) : (
                  <div className="reach-cards-grid">
                    {listing.howToReach.byRoad && <div className="reach-card"><div className="reach-ico"><Bus size={18} /></div><div><strong>By Road</strong><p>{listing.howToReach.byRoad}</p></div></div>}
                    {listing.howToReach.byRail && <div className="reach-card"><div className="reach-ico"><Train size={18} /></div><div><strong>By Rail</strong><p>{listing.howToReach.byRail}</p></div></div>}
                    {listing.howToReach.byAir && <div className="reach-card"><div className="reach-ico"><Plane size={18} /></div><div><strong>By Air</strong><p>{listing.howToReach.byAir}</p></div></div>}
                  </div>
                )
              ) : (
                <p className="detail-connectivity-note">
                  Use the directions link for the listed location. Check current routes and transport services before travelling.
                </p>
              )}
              <a href={googleMapsUrl} target="_blank" rel="noreferrer" className="sidebar-gold-btn detail-connectivity-directions">
                Get Directions <ArrowRight size={16} />
              </a>
            </section>
          )}

          {activeTab === 'contact' && (
            <section className="detail-tab-panel">
              <h2 className="detail-sec-heading">Contact {listing.name}</h2>
              <div className="detail-contact-actions">
                {(listing.phone || listing.contact) && (
                  <a href={`tel:${String(listing.phone || listing.contact).replace(/[^\d+]/g, '')}`} className="detail-contact-link">
                    <Info size={17} /> {listing.phone || listing.contact}
                  </a>
                )}
                {(listing.website || listing.officialUrl) && (
                  <a href={listing.website || listing.officialUrl} target="_blank" rel="noreferrer" className="detail-contact-link">
                    <ExternalLink size={17} /> Official Website
                  </a>
                )}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Lightbox Modal when user clicks primary photo */}
      {lightboxOpen && gallery.length > 0 && (
        <div
          className="detail-lightbox-modal"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${listing.name} Photo Lightbox`}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightboxOpen(false)} aria-label="Close photo">
              <X size={24} />
            </button>

            <img
              src={gallery[lightboxIndex] || gallery[0]}
              alt={listing.imageAlt || `${listing.name}`}
              className="lightbox-main-img"
            />

            {gallery.length > 1 && (
              <div className="lightbox-controls">
                <button
                  className="lightbox-arrow"
                  onClick={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : gallery.length - 1))}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={24} />
                </button>
                <span className="lightbox-counter">
                  {lightboxIndex + 1} / {gallery.length}
                </span>
                <button
                  className="lightbox-arrow"
                  onClick={() => setLightboxIndex((prev) => (prev < gallery.length - 1 ? prev + 1 : 0))}
                  aria-label="Next photo"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  )
}
