import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Bus,
  CalendarDays,
  Camera,
  CarFront,
  Check,
  CheckCircle2,
  Clock3,
  Compass,
  ExternalLink,
  Info,
  Lightbulb,
  MapPin,
  Navigation,
  Share2,
  TrainFront,
  X,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import NearbyDestinationCard from '../components/NearbyDestinationCard'
import { openPlanTripModal } from '../components/PlanTripModal'
import SiteFooter from '../components/SiteFooter'
import { nearbyDestinationService } from '../services/nearbyDestinationService'
import './ExploreDiscoveryPages.css'

const SAVED_STORAGE_KEY = 'mt_saved_nearby_destinations'

const isLicensedImage = (image, source, license, reviewStatus, mediaId) =>
  Boolean(
    image &&
      reviewStatus !== 'pending' &&
      reviewStatus !== 'rejected' &&
      ((source && license) || mediaId)
  )

const getDirectionsUrl = (destination, queryOverride = '') => {
  const coords = destination?.mapCoordinates || destination?.coordinates
  const target =
    queryOverride ||
    destination?.mapsQuery ||
    (coords?.lat && coords?.lng ? `${coords.lat},${coords.lng}` : destination?.name)
  return `https://www.google.com/maps/dir/?api=1&origin=Mangaluru%2C%20Karnataka&destination=${encodeURIComponent(
    target || ''
  )}`
}

const getGallery = (destination) => {
  const list = Array.isArray(destination?.gallery) ? destination.gallery : []
  const approved = list.filter((photo) =>
    isLicensedImage(
      photo?.image || photo?.src,
      photo?.imageSourceUrl || photo?.sourceUrl,
      photo?.imageLicense || photo?.license,
      photo?.imageReviewStatus,
      photo?.imageMediaId
    )
  )
  const heroApproved = isLicensedImage(
    destination?.image,
    destination?.imageSourceUrl,
    destination?.imageLicense,
    destination?.imageReviewStatus,
    destination?.imageMediaId
  )
  if (
    heroApproved &&
    !approved.some((item) => (item.image || item.src) === destination.image)
  ) {
    return [
      {
        src: destination.image,
        alt: destination.imageAlt || destination.name,
        caption: destination.name,
        sourceUrl: destination.imageSourceUrl,
        attribution: destination.imageAttribution,
        license: destination.imageLicense,
      },
      ...approved,
    ]
  }
  return approved
}

const getSavedSlugs = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(SAVED_STORAGE_KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const getTransportIcon = (modeKey, label) => {
  const normalized = `${modeKey} ${label}`.toLowerCase()
  if (normalized.includes('rail') || normalized.includes('train')) {
    return <TrainFront size={16} aria-hidden="true" />
  }
  if (normalized.includes('bus')) {
    return <Bus size={16} aria-hidden="true" />
  }
  return <CarFront size={16} aria-hidden="true" />
}

const getTransportLabel = (modeKey) => {
  const normalized = modeKey.toLowerCase()
  if (normalized === 'byroad' || normalized === 'road') return 'By Road'
  if (normalized === 'byrail' || normalized === 'rail' || normalized === 'bytrain' || normalized === 'train') return 'By Train'
  if (normalized === 'bybus' || normalized === 'bus') return 'By Bus'
  if (normalized === 'byair' || normalized === 'air') return 'By Air'
  if (normalized === 'local') return 'Local Travel'
  return modeKey.startsWith('by')
    ? `By ${modeKey.slice(2)}`
    : `${modeKey.charAt(0).toUpperCase()}${modeKey.slice(1)}`
}

function ImageCredit({ sourceUrl, attribution, license }) {
  if (!sourceUrl || !license) return null
  return (
    <span className="nearby-image-credit">
      Photo:{' '}
      <a href={sourceUrl} target="_blank" rel="noreferrer">
        {attribution || 'Wikimedia Commons'}
      </a>
      {' · '}
      {license}
    </span>
  )
}

export default function ExploreNearbyDestinationDetailPage() {
  const { destSlug } = useParams()
  const [galleryOpenSlug, setGalleryOpenSlug] = useState(null)
  const [selectedAttractionState, setSelectedAttractionState] = useState(null)
  const [failedHeroSlug, setFailedHeroSlug] = useState(null)
  const [failedAttractionImages, setFailedAttractionImages] = useState(() => new Set())
  const [activeTabState, setActiveTabState] = useState(null)
  const [savedSlugs, setSavedSlugs] = useState(() => getSavedSlugs())
  const [shareFeedback, setShareFeedback] = useState(false)

  const galleryOpen = galleryOpenSlug === destSlug
  const heroImageFailed = failedHeroSlug === destSlug
  const selectedAttraction = selectedAttractionState?.slug === destSlug ? selectedAttractionState.place : null
  const activeTab = activeTabState?.slug === destSlug ? activeTabState.tab : 'overview'
  const setGalleryOpen = (open) => setGalleryOpenSlug(open ? destSlug : null)
  const setSelectedAttraction = (place) =>
    setSelectedAttractionState(place ? { slug: destSlug, place } : null)
  const setActiveTab = (tab) => setActiveTabState({ slug: destSlug, tab })

  const destination = useMemo(
    () => nearbyDestinationService.getBySlug(destSlug),
    [destSlug]
  )
  const publishedDestinations = useMemo(
    () => nearbyDestinationService.getPublished(),
    []
  )

  const isSaved = destination ? savedSlugs.includes(destination.slug) : false
  const directionsUrl = destination ? getDirectionsUrl(destination) : ''
  const gallery = useMemo(
    () => (destination ? getGallery(destination) : []),
    [destination]
  )

  const relatedDestinations = useMemo(() => {
    if (!destination) return []
    const related = (destination.relatedSlugs || [])
      .map((slug) => publishedDestinations.find((item) => item.slug === slug))
      .filter(Boolean)
    const selectedSlugs = new Set([destination.slug, ...related.map((item) => item.slug)])
    const fallback = publishedDestinations.filter((item) => !selectedSlugs.has(item.slug))
    return [...related, ...fallback].slice(0, 4)
  }, [destination, publishedDestinations])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [destSlug])

  useEffect(() => {
    if (!galleryOpen && !selectedAttraction) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setGalleryOpenSlug(null)
        setSelectedAttractionState(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [galleryOpen, selectedAttraction])

  useEffect(() => {
    if (!destination) return undefined

    const title = destination.seoTitle || `${destination.name} | Nearby Destinations — MangaloreTravells`
    const description =
      destination.seoDescription || destination.description || destination.fullIntro || ''
    document.title = title

    let descriptionMeta = document.querySelector('meta[name="description"]')
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta')
      descriptionMeta.name = 'description'
      document.head.appendChild(descriptionMeta)
    }
    descriptionMeta.content = description

    const canonicalUrl = `${window.location.origin}/explore-mangalore/nearby-destinations/${destination.slug}`
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    const destinationSchema = {
      '@type': 'TouristDestination',
      name: destination.name,
      description,
      url: canonicalUrl,
      ...(isLicensedImage(
        destination.image,
        destination.imageSourceUrl,
        destination.imageLicense,
        destination.imageReviewStatus,
        destination.imageMediaId
      )
        ? { image: new URL(destination.image, window.location.origin).href }
        : {}),
      ...(destination.district || destination.state
        ? {
            address: {
              '@type': 'PostalAddress',
              ...(destination.district ? { addressLocality: destination.district } : {}),
              ...(destination.state ? { addressRegion: destination.state } : {}),
              addressCountry: 'IN',
            },
          }
        : {}),
    }

    const breadcrumbSchema = {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Explore Mangalore',
          item: `${window.location.origin}/explore-mangalore`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Nearby Destinations',
          item: `${window.location.origin}/explore-mangalore/nearby-destinations`,
        },
        { '@type': 'ListItem', position: 4, name: destination.name, item: canonicalUrl },
      ],
    }

    let structuredData = document.getElementById('nearby-destination-structured-data')
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.id = 'nearby-destination-structured-data'
      structuredData.type = 'application/ld+json'
      document.head.appendChild(structuredData)
    }
    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [destinationSchema, breadcrumbSchema],
    })

    return () => {
      const currentStructuredData = document.getElementById('nearby-destination-structured-data')
      if (currentStructuredData) currentStructuredData.remove()
    }
  }, [destination])

  const handleToggleSave = () => {
    if (!destination) return
    const next = isSaved
      ? savedSlugs.filter((slug) => slug !== destination.slug)
      : [...savedSlugs, destination.slug]
    setSavedSlugs(next)
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next))
  }

  const handleShare = async () => {
    if (!destination) return
    const shareUrl = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({
          title: destination.name,
          text: destination.description,
          url: shareUrl,
        })
        return
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl)
      }
      setShareFeedback(true)
      setTimeout(() => setShareFeedback(false), 2200)
    } catch {
      // Ignore dismissed share sheet
    }
  }

  const handleTabClick = (sectionId) => {
    setActiveTab(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  if (!destination) {
    return (
      <div className="disc-page nearby-detail-page">
        <Navbar />
        <main className="disc-container nearby-detail-shell">
          <div className="disc-not-found">
            <Compass size={32} />
            <h1>Destination not found</h1>
            <p>This destination may have been removed or is not currently published.</p>
            <Link to="/explore-mangalore/nearby-destinations" className="disc-primary-btn">
              <ArrowLeft size={16} /> Back to Nearby Destinations
            </Link>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  const district = destination.district || destination.location || ''
  const state = destination.state || ''
  const locationText = [district, state].filter(Boolean).join(', ')
  const districtHeader = district
    ? `${district}${district.toLowerCase().includes('district') ? '' : ' District'}${
        state ? `, ${state}` : ''
      }`
    : state

  const distance = destination.distanceFromMangaluru || destination.distance
  const distanceHeroValue = distance
    ? /from\s+mangaluru/i.test(distance)
      ? distance
      : `${distance} from Mangaluru`
    : ''
  const distanceSidebarValue =
    destination.distanceShort ||
    (distance ? distance.replace(/\s+from\s+mangaluru/i, '') : '')

  const visitDuration = destination.recommendedDuration || destination.duration
  const transportSummary = destination.transportSummary || destination.transport

  const transportOptions = Array.isArray(destination.transportOptions)
    ? destination.transportOptions.map((item) => ({
        key: item.mode || item.label || 'road',
        label: item.label || item.mode,
        description: item.description || item.details,
      }))
    : Object.entries(destination.transportOptions || {})
        .filter(([, desc]) => Boolean(desc))
        .map(([mode, description]) => ({
          key: mode,
          label: getTransportLabel(mode),
          description,
        }))

  const heroPhotoApproved = isLicensedImage(
    destination.image,
    destination.imageSourceUrl,
    destination.imageLicense,
    destination.imageReviewStatus,
    destination.imageMediaId
  )

  const hasPlaces =
    Array.isArray(destination.placesToExplore) && destination.placesToExplore.length > 0
  const hasActivities =
    Array.isArray(destination.thingsToDo) && destination.thingsToDo.length > 0
  const hasTransport = Boolean(transportSummary || transportOptions.length || destination.howToReach)
  const hasTips = Array.isArray(destination.travelTips) && destination.travelTips.length > 0
  const aboutText = destination.about || destination.fullIntro || destination.description

  const sectionLinks = [
    { id: 'overview', label: 'Overview', available: Boolean(aboutText) },
    { id: 'places-to-explore', label: 'Places to Explore', available: hasPlaces },
    { id: 'things-to-do', label: 'Things to Do', available: hasActivities },
    { id: 'how-to-reach', label: 'How to Reach', available: hasTransport },
    { id: 'travel-tips', label: 'Travel Tips', available: hasTips },
  ].filter((item) => item.available)

  const handleAttractionImageError = (key) => {
    setFailedAttractionImages((previous) => new Set(previous).add(key))
  }

  const attractionsColCount =
    destination.placesToExplore?.length === 3 ? 3 : 4

  return (
    <div className="disc-page nearby-detail-page">
      <Navbar />

      <main className="disc-container nearby-detail-shell">
        {/* ── Section A: Compact Editorial Breadcrumb ────────────────── */}
        <nav className="nearby-breadcrumb-bar" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className="sep" aria-hidden="true">&gt;</span>
          <Link to="/explore-mangalore">Explore Mangalore</Link>
          <span className="sep" aria-hidden="true">&gt;</span>
          <Link to="/explore-mangalore/nearby-destinations">Nearby Destinations</Link>
          <span className="sep" aria-hidden="true">&gt;</span>
          <span className="current">{destination.name}</span>
        </nav>

        {/* ── Section B: Two-Column Destination Introduction ─────────── */}
        <section
          className="nearby-detail-intro-grid"
          aria-labelledby="nearby-destination-title"
        >
          <div className="nearby-intro-left">
            <div className="nearby-destination-pill">
              <Compass size={13} aria-hidden="true" />
              <span>{destination.category || destination.travelCategory || 'Nearby Destination'}</span>
            </div>

            <h1 className="nearby-detail-h1" id="nearby-destination-title">
              {destination.name}
            </h1>

            {districtHeader && (
              <p className="nearby-detail-subplace">
                <MapPin size={15} aria-hidden="true" />
                <span>{districtHeader}</span>
              </p>
            )}

            <p className="nearby-detail-lead">
              {destination.fullIntro || destination.description}
            </p>

            {(distanceHeroValue || visitDuration) && (
              <div className="nearby-hero-highlights">
                {distanceHeroValue && destination.distanceVerified && (
                  <div className="nearby-highlight-chip">
                    <span className="nearby-highlight-chip__icon" aria-hidden="true">
                      <CarFront size={16} />
                    </span>
                    <div>
                      <span className="nearby-highlight-chip__label">Distance</span>
                      <strong>{distanceHeroValue}</strong>
                    </div>
                  </div>
                )}
                {visitDuration && (
                  <div className="nearby-highlight-chip">
                    <span className="nearby-highlight-chip__icon" aria-hidden="true">
                      <Clock3 size={16} />
                    </span>
                    <div>
                      <span className="nearby-highlight-chip__label">Trip Duration</span>
                      <strong>{visitDuration}</strong>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="nearby-hero-actions">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="nearby-btn-primary"
              >
                <Navigation size={15} aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <button
                type="button"
                className={`nearby-btn-outline ${isSaved ? 'is-saved' : ''}`}
                onClick={handleToggleSave}
                aria-pressed={isSaved}
              >
                <Bookmark size={15} aria-hidden="true" />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                className="nearby-btn-outline"
                onClick={handleShare}
              >
                {shareFeedback ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 size={15} aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
            <Link
              to="/explore-mangalore/nearby-destinations"
              className="nearby-back-link"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to Nearby Destinations
            </Link>
          </div>

          <div className="nearby-intro-right">
            <div className="nearby-hero-photo-frame">
              {heroPhotoApproved && !heroImageFailed ? (
                <img
                  src={destination.image}
                  alt={destination.imageAlt || `${destination.name}, ${locationText}`}
                  width="960"
                  height="540"
                  sizes="(max-width: 900px) 100vw, (max-width: 1400px) 50vw, 640px"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setFailedHeroSlug(destSlug)}
                />
              ) : (
                <div
                  className="nearby-image-review"
                  role="img"
                  aria-label={`Destination photograph for ${destination.name} is awaiting review`}
                >
                  <Camera size={24} aria-hidden="true" />
                  <span>Destination photo awaiting review</span>
                </div>
              )}

              {gallery.length > 0 && (
                <button
                  type="button"
                  className="nearby-view-photos-pill"
                  onClick={() => setGalleryOpen(true)}
                >
                  <Camera size={14} aria-hidden="true" />
                  <span>View Photos ({gallery.length})</span>
                </button>
              )}
            </div>

            {heroPhotoApproved && !heroImageFailed && destination.imageSourceUrl && (
              <div className="nearby-hero-photo-credit">
                <ImageCredit
                  sourceUrl={destination.imageSourceUrl}
                  attribution={destination.imageAttribution}
                  license={destination.imageLicense}
                />
              </div>
            )}
          </div>
        </section>

        {/* ── Section C: Horizontal Section Navigation Tabs ──────────── */}
        {sectionLinks.length > 1 && (
          <nav className="nearby-tabs-bar" aria-label="Destination sections">
            {sectionLinks.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`nearby-tab-link ${activeTab === section.id ? 'is-active' : ''}`}
                onClick={(event) => {
                  event.preventDefault()
                  handleTabClick(section.id)
                }}
              >
                {section.label}
              </a>
            ))}
          </nav>
        )}

        {/* ── Section D & E: Main Content (65%) + Quick Travel Info (35%) */}
        <div className="nearby-content-grid">
          <div className="nearby-content-main">
            {aboutText && (
              <section
                id="overview"
                className="nearby-editorial-section nearby-detail-section"
                aria-labelledby="nearby-about-title"
              >
                <h2 className="nearby-heading-accent" id="nearby-about-title">
                  About {destination.name}
                </h2>
                <div className="nearby-about-prose">
                  {aboutText
                    .split(/\n{2,}/)
                    .filter(Boolean)
                    .map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                </div>

              </section>
            )}

            {hasPlaces && (
              <section
                id="places-to-explore"
                className="nearby-places-section nearby-detail-section"
                aria-labelledby="nearby-places-title"
              >
                <h2 className="nearby-heading-accent" id="nearby-places-title">
                  Places to Explore
                </h2>

                <div
                  className={`nearby-places-grid ${
                    attractionsColCount === 3 ? 'nearby-places-grid--3' : 'nearby-places-grid--4'
                  }`}
                >
                  {destination.placesToExplore.map((place, index) => {
                    const placeKey = `${destination.slug}-${place.name}-${index}`
                    const hasPhoto = isLicensedImage(
                      place.image,
                      place.imageSourceUrl,
                      place.imageLicense,
                      place.imageReviewStatus,
                      place.imageMediaId
                    )
                    const showPhoto = hasPhoto && !failedAttractionImages.has(placeKey)

                    return (
                      <article className="nearby-place-mini-card" key={placeKey}>
                        <div className="nearby-place-mini-card__media">
                          {showPhoto ? (
                            <img
                              src={place.image}
                              alt={place.imageAlt || place.name}
                              width="480"
                              height="300"
                              sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 22vw"
                              loading="lazy"
                              decoding="async"
                              onError={() => handleAttractionImageError(placeKey)}
                            />
                          ) : (
                            <div
                              className="nearby-attraction-card__fallback"
                              role="img"
                              aria-label={`Photograph of ${place.name} unavailable`}
                            >
                              <MapPin size={18} aria-hidden="true" />
                              <span>Photo pending</span>
                            </div>
                          )}
                        </div>

                        <div className="nearby-place-mini-card__body">
                          <h3>{place.name}</h3>
                          {place.location && (
                            <p className="nearby-place-mini-card__location">
                              <MapPin size={12} aria-hidden="true" />
                              <span>{place.location}</span>
                            </p>
                          )}
                          {(place.description || place.note) && (
                            <p className="nearby-place-mini-card__note">
                              {place.description || place.note}
                            </p>
                          )}
                          {place.detailUrl ? (
                            <Link
                              to={place.detailUrl}
                              className="nearby-place-mini-card__cta"
                            >
                              View Details <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                          ) : (
                            <button
                              type="button"
                              className="nearby-place-mini-card__cta"
                              onClick={() => setSelectedAttraction(place)}
                            >
                              View Details <ArrowRight size={13} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
            )}

            {hasActivities && (
              <section
                id="things-to-do"
                className="nearby-activities-section nearby-detail-section"
                aria-labelledby="nearby-activities-title"
              >
                <h2 className="nearby-heading-accent" id="nearby-activities-title">
                  Things to Do in {destination.name}
                </h2>
                <ul className="nearby-activity-list">
                  {destination.thingsToDo.map((activity, index) => {
                    const title = typeof activity === 'string'
                      ? activity
                      : activity?.title || activity?.name || activity?.description
                    const description = activity && typeof activity === 'object'
                      ? activity.details || activity.summary
                      : ''
                    return (
                      <li key={(activity && typeof activity === 'object' && activity.id) || title || index}>
                        <CheckCircle2 size={17} aria-hidden="true" />
                        <div>
                          <span>{title}</span>
                          {description && <p>{description}</p>}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )}
          </div>

          <aside className="nearby-sidebar-col" aria-labelledby="nearby-quick-info-title">
            <div className="nearby-quick-card">
              <div className="nearby-quick-card__head">
                <Info size={17} aria-hidden="true" />
                <h2 id="nearby-quick-info-title">Quick Travel Information</h2>
              </div>

              <dl className="nearby-quick-card__list">
                {locationText && (
                  <div className="nearby-quick-row">
                    <dt>
                      <span className="nearby-quick-row__icon" aria-hidden="true">
                        <MapPin size={14} />
                      </span>
                      <span>District &amp; State</span>
                    </dt>
                    <dd>{locationText}</dd>
                  </div>
                )}

                {distanceSidebarValue && destination.distanceVerified && (
                  <div className="nearby-quick-row">
                    <dt>
                      <span className="nearby-quick-row__icon" aria-hidden="true">
                        <CarFront size={14} />
                      </span>
                      <span>Distance from Mangaluru</span>
                    </dt>
                    <dd>{distanceSidebarValue}</dd>
                  </div>
                )}

                {visitDuration && (
                  <div className="nearby-quick-row">
                    <dt>
                      <span className="nearby-quick-row__icon" aria-hidden="true">
                        <CalendarDays size={14} />
                      </span>
                      <span>Suggested Trip Duration</span>
                    </dt>
                    <dd>{visitDuration}</dd>
                  </div>
                )}

                {destination.bestTime && destination.bestTimeVerified && (
                  <div className="nearby-quick-row">
                    <dt>
                      <span className="nearby-quick-row__icon" aria-hidden="true">
                        <Clock3 size={14} />
                      </span>
                      <span>Best Time to Visit</span>
                    </dt>
                    <dd>{destination.bestTime}</dd>
                  </div>
                )}

                {destination.estimatedTravelTime && destination.estimatedTravelTimeVerified && (
                  <div className="nearby-quick-row">
                    <dt>
                      <span className="nearby-quick-row__icon" aria-hidden="true">
                        <Clock3 size={14} />
                      </span>
                      <span>Estimated Travel Time</span>
                    </dt>
                    <dd>{destination.estimatedTravelTime}</dd>
                  </div>
                )}

                {Array.isArray(destination.suitableFor) && destination.suitableFor.length > 0 && (
                  <div className="nearby-quick-row">
                    <dt>
                      <span className="nearby-quick-row__icon" aria-hidden="true">
                        <Compass size={14} />
                      </span>
                      <span>Suitable For</span>
                    </dt>
                    <dd>{destination.suitableFor.join(', ')}</dd>
                  </div>
                )}

                {transportSummary && (
                  <div className="nearby-quick-row">
                    <dt>
                      <span className="nearby-quick-row__icon" aria-hidden="true">
                        <Bus size={14} />
                      </span>
                      <span>Transport Options</span>
                    </dt>
                    <dd>{transportSummary}</dd>
                  </div>
                )}
              </dl>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="nearby-quick-card__cta"
              >
                <Navigation size={15} aria-hidden="true" />
                <span>Get Directions on Map</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>

              {(destination.officialReferenceUrl || destination.contentSourceUrl) && (
                <a
                  className="nearby-quick-card__ref"
                  href={destination.officialReferenceUrl || destination.contentSourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Official Destination Reference <ExternalLink size={12} aria-hidden="true" />
                </a>
              )}
              {destination.distanceVerified && destination.distanceSourceUrl && (
                <a
                  className="nearby-quick-card__ref"
                  href={destination.distanceSourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Distance Reference <ExternalLink size={12} aria-hidden="true" />
                </a>
              )}
            </div>
          </aside>
        </div>

        {/* ── Section F & G: How to Reach + Travel Tips Side-by-Side ─── */}
        {(hasTransport || hasTips) && (
          <section className="nearby-logistics-grid">
            {hasTransport && (
              <div
                id="how-to-reach"
                className="nearby-reach-card nearby-detail-section"
                aria-labelledby="nearby-reach-title"
              >
                <div className="nearby-card-header-row">
                  <span className="nearby-card-header-icon" aria-hidden="true">
                    <Info size={16} />
                  </span>
                  <h2 id="nearby-reach-title">How to Reach from Mangaluru</h2>
                </div>

                {destination.howToReach && (
                  <p className="nearby-reach-summary">{destination.howToReach}</p>
                )}

                {transportOptions.length > 0 && (
                  <ul className="nearby-reach-list">
                    {transportOptions.map((option) => (
                      <li key={option.key} className="nearby-reach-item">
                        <span className="nearby-reach-item__icon">
                          {getTransportIcon(option.key, option.label)}
                        </span>
                        <div>
                          <strong>{option.label}</strong>
                          <p>{option.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {hasTips && (
              <div
                id="travel-tips"
                className="nearby-tips-card nearby-detail-section"
                aria-labelledby="nearby-tips-title"
              >
                <div className="nearby-card-header-row">
                  <span className="nearby-card-header-icon is-gold" aria-hidden="true">
                    <Lightbulb size={16} />
                  </span>
                  <h2 id="nearby-tips-title">Travel Tips</h2>
                </div>

                <ul className="nearby-tips-check-list">
                  {destination.travelTips.map((tip) => (
                    <li key={tip && typeof tip === 'object'
                      ? tip.id || tip.title || tip.description
                      : tip}>
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>
                        {typeof tip === 'string' ? tip : tip?.title || tip?.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* ── Section H: Explore Other Nearby Destinations (4 Cards) ─── */}
        {relatedDestinations.length > 0 && (
          <section className="nearby-other-section" aria-labelledby="nearby-related-title">
            <div className="nearby-other-head">
              <h2 id="nearby-related-title">
                <MapPin size={18} aria-hidden="true" />
                <span>Explore Other Nearby Destinations</span>
              </h2>
              <Link
                to="/explore-mangalore/nearby-destinations"
                className="nearby-other-all-link"
              >
                <span>View All Nearby Destinations</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="nearby-other-grid">
              {relatedDestinations.map((item) => (
                <NearbyDestinationCard
                  key={item.slug}
                  destination={item}
                  variant="strip"
                />
              ))}
            </div>
          </section>
        )}

        <section className="nearby-plan-cta" aria-labelledby="nearby-plan-cta-title">
          <div>
            <span className="nearby-plan-cta__eyebrow">YOUR NEXT JOURNEY</span>
            <h2 id="nearby-plan-cta-title">Plan Your Next Getaway</h2>
            <p>Tell our local team what you have in mind for {destination.name}.</p>
          </div>
          <button
            type="button"
            className="nearby-btn-primary"
            onClick={() => openPlanTripModal({ destination: destination.name })}
          >
            Plan This Trip <ArrowRight size={15} aria-hidden="true" />
          </button>
        </section>
      </main>

      {/* ── Gallery Lightbox Modal (On-Demand) ───────────────────────── */}
      {galleryOpen && (
        <div
          className="nearby-gallery-modal"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setGalleryOpen(false)
          }}
        >
          <section
            className="nearby-gallery-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nearby-gallery-title"
          >
            <div className="nearby-gallery-modal__header">
              <div>
                <h2 id="nearby-gallery-title">{destination.name} Gallery</h2>
                <p>{gallery.length} verified destination photographs</p>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                aria-label="Close photo gallery"
              >
                <X size={20} />
              </button>
            </div>

            <div className="nearby-gallery-modal__grid">
              {gallery.map((photo, index) => (
                <figure key={photo.image || photo.src || index}>
                  <img
                    src={photo.image || photo.src}
                    alt={
                      photo.imageAlt ||
                      photo.alt ||
                      `${destination.name} photo ${index + 1}`
                    }
                    width="960"
                    height="600"
                    decoding="async"
                  />
                  <figcaption>
                    {photo.caption && <span>{photo.caption}</span>}
                    <ImageCredit
                      sourceUrl={photo.imageSourceUrl || photo.sourceUrl}
                      attribution={photo.imageAttribution || photo.attribution}
                      license={photo.imageLicense || photo.license}
                    />
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ── Attraction Detail Quick Modal ────────────────────────────── */}
      {selectedAttraction && (
        <div
          className="nearby-gallery-modal"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedAttraction(null)
          }}
        >
          <section
            className="nearby-attraction-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nearby-attraction-modal-title"
          >
            <div className="nearby-gallery-modal__header">
              <div>
                <h2 id="nearby-attraction-modal-title">{selectedAttraction.name}</h2>
                {selectedAttraction.location && (
                  <p>
                    <MapPin size={13} aria-hidden="true" /> {selectedAttraction.location}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedAttraction(null)}
                aria-label="Close attraction details"
              >
                <X size={20} />
              </button>
            </div>

            {selectedAttraction.image && (
              <div className="nearby-attraction-modal__media">
                <img
                  src={selectedAttraction.image}
                  alt={selectedAttraction.imageAlt || selectedAttraction.name}
                />
                <ImageCredit
                  sourceUrl={selectedAttraction.imageSourceUrl}
                  attribution={selectedAttraction.imageAttribution}
                  license={selectedAttraction.imageLicense}
                />
              </div>
            )}

            <p className="nearby-attraction-modal__copy">
              {selectedAttraction.description || selectedAttraction.note}
            </p>

            <div className="nearby-attraction-modal__actions">
              <a
                href={getDirectionsUrl(
                  destination,
                  `${selectedAttraction.name}${
                    selectedAttraction.location ? `, ${selectedAttraction.location}` : ''
                  }`
                )}
                target="_blank"
                rel="noreferrer"
                className="nearby-btn-primary"
              >
                <Navigation size={15} aria-hidden="true" />
                <span>Directions to {selectedAttraction.name}</span>
              </a>
            </div>
          </section>
        </div>
      )}

      <SiteFooter />
    </div>
  )
}
