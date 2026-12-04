import React, { useState, useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import PostCreationModal from '../components/journal/PostCreationModal'
import ReviewCard from '../components/journal/ReviewCard'
import { travelJournalService } from '../services/travelJournalService'
import { formatEventDateLabel, getEventDateGroup, getEventDateStatusLabel } from '../utils/eventUtils'
import {
  ChevronRight,
  Search,
  Bookmark,
  ArrowRight,
  Building2,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Radio,
  CloudRain,
  Compass,
  Plus,
  Star,
  ExternalLink,
  RotateCcw
} from 'lucide-react'

// Authentic high-resolution hero background images matching the 7 reference screens
import cleanLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import kudremukhCleanImg from '../assets/journal/kudremukh_clean.jpg'
import discoverBeachSunsetImg from '../assets/discover-beach-sunset.jpg'
import foodStoryImg from '../assets/journal/food_clean.jpg'
import airportStoryImg from '../assets/journal/airport_clean.jpg'

import './JournalCategoryPage.css'

export default function JournalCategoryPage({ defaultSlug }) {
  const { categorySlug } = useParams()
  const rawSlug = (categorySlug || defaultSlug || 'travel-guides').toLowerCase()

  // Determine which of the 7 portfolio views is active
  const mode = useMemo(() => {
    if (rawSlug.includes('news')) return 'news'
    if (rawSlug.includes('guide')) return 'guides'
    if (rawSlug.includes('alert') || rawSlug.includes('live-updates')) return 'alerts'
    if (rawSlug.includes('event') || rawSlug.includes('festival')) return 'events'
    if (rawSlug.includes('food') || rawSlug.includes('dining')) return 'food'
    if (rawSlug.includes('transport')) return 'transport'
    if (rawSlug.includes('review')) return 'reviews'
    return 'guides' // default fallback
  }, [rawSlug])

  // Component state
  const [activeChip, setActiveChip] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [savedItems, setSavedItems] = useState({})
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)
  const [dataList, setDataList] = useState([])

  // Reset active chip and search query when mode changes
  useEffect(() => {
    setActiveChip('all')
    setSearchQuery('')
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [mode])

  // Load and filter data based on active mode, chip, and search query
  useEffect(() => {
    const filters = { chip: activeChip, search: searchQuery }

    if (mode === 'news') {
      setDataList(travelJournalService.getNewsArticles(filters))
    } else if (mode === 'guides') {
      setDataList(travelJournalService.getGuidesArticles(filters))
    } else if (mode === 'alerts') {
      setDataList(travelJournalService.getLiveAlerts(filters))
    } else if (mode === 'events') {
      setDataList(travelJournalService.getEvents(filters))
    } else if (mode === 'food') {
      setDataList(travelJournalService.getFoodStories(filters))
    } else if (mode === 'transport') {
      setDataList(travelJournalService.getTransportGuides(filters))
    } else if (mode === 'reviews') {
      setDataList(travelJournalService.getReviews(filters))
    }
  }, [mode, activeChip, searchQuery])

  // Bookmark toggle for cards
  const handleToggleBookmark = (e, id) => {
    e.preventDefault()
    e.stopPropagation()
    const isSaved = travelJournalService.toggleBookmarkArticle(id)
    setSavedItems((prev) => ({ ...prev, [id]: isSaved }))
  }

  // Meta configuration per category mode matching the reference image screens
  const config = useMemo(() => {
    switch (mode) {
      case 'news':
        return {
          breadcrumbLabel: 'Travel News',
          eyebrow: 'TRAVEL JOURNAL',
          title: 'Travel News',
          subtitle: 'Verified tourism developments, infrastructure updates and important travel information from Dakshina Kannada.',
          placeholder: 'Search travel news...',
          bgImage: cleanLighthouseImg,
          chips: [
            { id: 'all', label: 'All Verified News' },
            { id: 'tourism', label: 'Tourism' },
            { id: 'transport', label: 'Transport' },
            { id: 'airport', label: 'Airport & Flights' },
            { id: 'railway', label: 'Railway' },
            { id: 'govt', label: 'Govt. Notices' }
          ]
        }
      case 'guides':
        return {
          breadcrumbLabel: 'Travel Guides',
          eyebrow: 'TRAVEL JOURNAL',
          title: 'Travel Guides',
          subtitle: 'In-depth travel guides, itineraries and practical tips to explore beaches, waterfalls, hills, temples and more across Dakshina Kannada.',
          placeholder: 'Search travel guides...',
          bgImage: kudremukhCleanImg,
          chips: [
            { id: 'all', label: 'All Guides (24)' },
            { id: 'beaches', label: 'Beaches' },
            { id: 'waterfalls', label: 'Waterfalls' },
            { id: 'hills', label: 'Hills & Trekking' },
            { id: 'temples', label: 'Temples' },
            { id: 'heritage', label: 'Heritage' }
          ]
        }
      case 'alerts':
        return {
          breadcrumbLabel: 'Travel Updates',
          eyebrow: 'VERIFIED ADVISORIES',
          isLiveBadge: false,
          title: 'Latest Verified Travel Updates',
          subtitle: 'Admin-verified travel advisories, seasonal weather bulletins, road conditions and local transit updates for Dakshina Kannada.',
          placeholder: 'Search alerts and updates...',
          bgImage: discoverBeachSunsetImg,
          chips: [
            { id: 'all', label: 'All Active Updates' },
            { id: 'weather', label: 'Weather' },
            { id: 'safety', label: 'Beach Safety' },
            { id: 'trekking', label: 'Trekking' },
            { id: 'roads', label: 'Roads' },
            { id: 'transport', label: 'Transport' }
          ]
        }
      case 'events':
        return {
          breadcrumbLabel: 'Events & Festivals',
          eyebrow: 'CULTURE & HERITAGE',
          title: 'Events & Festivals',
          subtitle: 'Discover traditional celebrations, Kambala races, temple festivals and cultural events across the district.',
          placeholder: 'Search events and festivals...',
          chips: [
            { id: 'all', label: 'All Events' },
            { id: 'kambala', label: 'Kambala' },
            { id: 'temples', label: 'Temple Festivals' },
            { id: 'culture', label: 'Cultural Events' },
            { id: 'upcoming', label: 'Upcoming' }
          ]
        }
      case 'food':
        return {
          breadcrumbLabel: 'Food & Dining',
          eyebrow: 'LOCAL FLAVOURS',
          title: 'Food & Dining',
          subtitle: 'Explore the rich Mangalorean food culture, from iconic seafood to traditional home-style dishes.',
          placeholder: 'Search food stories...',
          bgImage: foodStoryImg,
          chips: [
            { id: 'all', label: 'All Food Stories' },
            { id: 'seafood', label: 'Seafood' },
            { id: 'traditional', label: 'Traditional Dishes' },
            { id: 'snacks', label: 'Snacks' },
            { id: 'sweets', label: 'Sweets' }
          ]
        }
      case 'transport':
        return {
          breadcrumbLabel: 'Transport',
          eyebrow: 'GETTING AROUND',
          title: 'Travel & Transport Guide',
          subtitle: 'Plan your journey with complete information on airports, railways, buses and local transport in Dakshina Kannada.',
          placeholder: 'Search transport guides...',
          bgImage: airportStoryImg,
          chips: [
            { id: 'all', label: 'All Transport' },
            { id: 'airport', label: 'Airport' },
            { id: 'railway', label: 'Railway' },
            { id: 'bus', label: 'Bus' },
            { id: 'road', label: 'Road' },
            { id: 'cab', label: 'Taxi & Cab' }
          ]
        }
      case 'reviews':
      default:
        return {
          breadcrumbLabel: 'Reviews',
          eyebrow: 'TRAVELLER VOICES',
          title: 'Traveller Reviews & Experiences',
          subtitle: 'Read genuine experiences shared by travellers about destinations, stays, food and activities in Dakshina Kannada.',
          placeholder: 'Search reviews and places...',
          bgImage: discoverBeachSunsetImg,
          hasWriteReviewBtn: true,
          chips: [
            { id: 'all', label: 'All Reviews' },
            { id: 'destinations', label: 'Destinations' },
            { id: 'hotels', label: 'Hotels & Stays' },
            { id: 'restaurants', label: 'Restaurants' },
            { id: 'activities', label: 'Activities' }
          ]
        }
    }
  }, [mode])

  // Severity style helper for Alerts
  const getAlertSeverityClass = (sev = '') => {
    const s = sev.toLowerCase()
    if (s.includes('advisory')) return 'alert-badge--advisory'
    if (s.includes('reopen') || s.includes('open')) return 'alert-badge--reopened'
    if (s.includes('weather') || s.includes('monsoon')) return 'alert-badge--weather'
    return 'alert-badge--update'
  }

  const getAlertIconBox = (type = '', sev = '') => {
    const t = (type + ' ' + sev).toLowerCase()
    if (t.includes('weather') || t.includes('rain')) {
      return (
        <div className="alert-icon-box alert-icon-box--weather" aria-hidden="true">
          <CloudRain size={22} />
        </div>
      )
    }
    if (t.includes('road') || t.includes('traffic') || t.includes('transit')) {
      return (
        <div className="alert-icon-box alert-icon-box--traffic" aria-hidden="true">
          <Compass size={22} />
        </div>
      )
    }
    return (
      <div className="alert-icon-box alert-icon-box--advisory" aria-hidden="true">
        <AlertTriangle size={22} />
      </div>
    )
  }

  return (
    <div className="portfolio-category-page">
      <Navbar />

      {/* ── 01. PANORAMIC EDITORIAL HERO ───────────────────────── */}
      <header
        className={`portfolio-hero-section${mode === 'events' ? ' portfolio-hero-section--text-first' : ''}`}
        style={mode === 'events' ? undefined : { backgroundImage: `url(${config.bgImage})` }}
      >
        <div className="portfolio-hero-overlay" />
        <div className="portfolio-container portfolio-hero-content">
          {/* Breadcrumbs */}
          <nav className="portfolio-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} className="breadcrumb-separator" />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={13} className="breadcrumb-separator" />
            <span className="current" aria-current="page">{config.breadcrumbLabel}</span>
          </nav>

          {/* Eyebrow Badge */}
          <div className="portfolio-eyebrow-wrap">
            <span className={`portfolio-eyebrow-badge ${config.isLiveBadge ? 'portfolio-eyebrow-badge--live' : ''}`}>
              {config.isLiveBadge && <span className="portfolio-live-dot" />}
              {config.eyebrow}
            </span>
          </div>

          {/* Main Title & Subtitle */}
          <h1 className="portfolio-hero-title">{config.title}</h1>
          <p className="portfolio-hero-subtitle">{config.subtitle}</p>

          {/* Search & Actions Strip */}
          <div className="portfolio-search-row">
            <div className="portfolio-search-box">
              <input
                type="text"
                placeholder={config.placeholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={config.placeholder}
              />
              <button
                type="button"
                className="portfolio-search-btn"
                aria-label="Submit search"
              >
                <Search size={16} />
              </button>
            </div>

            {/* Write a Review Button in Mode 'reviews' */}
            {config.hasWriteReviewBtn && (
              <button
                type="button"
                className="btn-portfolio-write-review"
                onClick={() => setIsReviewModalOpen(true)}
              >
                <Plus size={16} />
                <span>Write a Review</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── 02. FILTER CHIPS BAR ───────────────────────────────── */}
      <section className="portfolio-chips-section" aria-label="Category Filters">
        <div className="portfolio-container">
          <div className="portfolio-chips-list" role="tablist">
            {config.chips.map((chip) => {
              const isActive = activeChip === chip.id
              return (
                <button
                  key={chip.id}
                  role="tab"
                  aria-selected={isActive}
                  className={`portfolio-chip-btn ${isActive ? 'portfolio-chip-btn--active' : ''}`}
                  onClick={() => setActiveChip(chip.id)}
                >
                  {chip.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 03. MAIN CARDS DIRECTORY CONTENT ───────────────────── */}
      <main className="portfolio-main-content">
        <div className="portfolio-container">
          {dataList.length > 0 ? (
            <>
              {/* ── VIEW 1: TRAVEL NEWS (Horizontal Cards) ────────── */}
              {mode === 'news' && (
                <div className="portfolio-event-grid">
                  {dataList.map((item) => (
                    <article key={item.id} className="portfolio-news-card">
                      <Link to={`/travel-journal/article/${item.slug}`} className="news-card-thumb-link">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="news-card-thumb-img"
                          loading="lazy"
                        />
                      </Link>

                      <div className="news-card-body">
                        <div className="news-card-meta-header">
                          <span className="news-category-badge">{item.badge || 'Tourism'}</span>
                          <span className="meta-bullet">•</span>
                          <span className="news-meta-date">{item.date}</span>
                          <span className="meta-bullet">•</span>
                          <span className="news-meta-readtime">{item.readTime}</span>
                        </div>

                        <h2 className="news-card-title">
                          <Link to={`/travel-journal/article/${item.slug}`}>
                            {item.title}
                          </Link>
                        </h2>

                        <p className="news-card-summary">{item.summary}</p>

                        <div className="news-card-footer">
                          <div className="news-source-line">
                            <Building2 size={13} className="source-icon" />
                            <span>Source: {item.source}</span>
                          </div>

                          <Link
                            to={`/travel-journal/article/${item.slug}`}
                            className="portfolio-circle-arrow-btn"
                            aria-label={`Read full story on ${item.title}`}
                          >
                            <ArrowRight size={15} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* ── VIEW 2: TRAVEL GUIDES (3-Column Vertical Grid) ── */}
              {mode === 'guides' && (
                <div className="portfolio-guides-grid">
                  {dataList.map((item) => {
                    const isSaved = savedItems[item.id] ?? item.isSaved
                    return (
                      <article key={item.id} className="portfolio-guide-card">
                        <div className="guide-card-thumb-wrap">
                          <Link to={`/travel-journal/article/${item.slug}`}>
                            <img
                              src={item.image}
                              alt={item.title}
                              className="guide-card-thumb-img"
                              loading="lazy"
                            />
                          </Link>
                          <button
                            type="button"
                            className={`guide-card-bookmark-btn ${isSaved ? 'guide-card-bookmark-btn--saved' : ''}`}
                            onClick={(e) => handleToggleBookmark(e, item.id)}
                            aria-label={isSaved ? 'Remove bookmark' : 'Bookmark this guide'}
                          >
                            <Bookmark size={15} fill={isSaved ? '#DDB54A' : 'none'} color={isSaved ? '#DDB54A' : '#18342F'} />
                          </button>
                        </div>

                        <div className="guide-card-body">
                          <h2 className="guide-card-title">
                            <Link to={`/travel-journal/article/${item.slug}`}>
                              {item.title}
                            </Link>
                          </h2>

                          <div className="guide-card-footer">
                            <span className="guide-meta-tag-line">
                              {item.categoryTitle || 'Guide'} • {item.readTime || '6 min read'}
                            </span>

                            <Link
                              to={`/travel-journal/article/${item.slug}`}
                              className="portfolio-circle-arrow-btn"
                              aria-label={`Open guide: ${item.title}`}
                            >
                              <ArrowRight size={15} />
                            </Link>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}

              {/* ── VIEW 3: VERIFIED TRAVEL UPDATES (Full-Width Stack) ─── */}
              {mode === 'alerts' && (
                <div className="portfolio-alerts-list">
                  {dataList.map((alert) => (
                    <article key={alert.id} className="portfolio-alert-card">
                      <div className="alert-card-left">
                        {getAlertIconBox(alert.alertType || alert.type, alert.severity)}
                      </div>

                      <div className="alert-card-content">
                        <div className="alert-card-header">
                          <h2 className="alert-card-title">{alert.title}</h2>
                          <span className={`alert-severity-badge ${getAlertSeverityClass(alert.severity)}`}>
                            {alert.status || alert.severity || 'Active'}
                          </span>
                        </div>

                        <p className="alert-card-description">{alert.description}</p>
                        {alert.recommendedAction && (
                          <p style={{ margin: '0.35rem 0 0.55rem', fontSize: '0.86rem', color: '#073B35', fontWeight: 500 }}>
                            <strong>Recommended Action:</strong> {alert.recommendedAction}
                          </p>
                        )}

                        <div className="alert-card-meta">
                          <span className="alert-source">
                            Source: {alert.officialSource || alert.source || 'District Administration'}
                          </span>
                          <span className="meta-bullet">•</span>
                          <span className="alert-updated">
                            Verified: {alert.lastVerifiedAt || alert.publishedAt || alert.time || alert.updatedAt || 'Current'}
                          </span>
                        </div>
                      </div>

                      <div className="alert-card-action">
                        <Link to="/travel-journal/live-updates" aria-label={`View advisory ${alert.title}`}>
                          <ArrowRight size={18} className="alert-card-arrow" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* ── VIEW 4: EVENTS & FESTIVALS (Horizontal Cards) ── */}
              {mode === 'events' && (
                <div className="portfolio-event-groups">
                  {[
                    { id: 'upcoming', title: 'Upcoming confirmed events' },
                    { id: 'ongoing', title: 'Ongoing events' },
                    { id: 'seasonal', title: 'Annual & seasonal observances' },
                    { id: 'past', title: 'Past events' },
                  ].map((group) => {
                    const events = dataList.filter((event) => getEventDateGroup(event) === group.id)
                    if (!events.length) return null

                    return (
                      <section key={group.id} className="portfolio-event-group">
                        <h2 className="portfolio-event-group-title">{group.title}</h2>
                        <div className="portfolio-horizontal-cards-list">
                          {events.map((event) => (
                            <Link
                              key={event.id}
                              to={`/travel-journal/events/${event.slug}`}
                              className={`portfolio-event-card${event.imageMeta?.license ? ' has-event-image' : ' no-event-image'}`}
                            >
                              {event.imageMeta?.license && event.image && (
                                <div className="event-card-thumb-link">
                                  <img
                                    src={event.image}
                                    alt={event.imageMeta.alt || event.title}
                                    className="event-card-thumb-img"
                                    loading="lazy"
                                    decoding="async"
                                  />
                                </div>
                              )}

                              <div className="event-card-body">
                                <div className="event-card-meta-row">
                                  <span className="event-card-category">{event.category || 'Cultural event'}</span>
                                  <span className="event-card-date-badge">{formatEventDateLabel(event)}</span>
                                  <span className="event-card-status">{getEventDateStatusLabel(event)}</span>
                                </div>

                                <h2 className="event-card-title">{event.title}</h2>

                                <div className="event-card-location">
                                  <MapPin size={14} className="location-pin-icon" />
                                  <span>{event.venue || event.location || 'Dakshina Kannada'}</span>
                                </div>

                                <p className="event-card-description">{event.shortIntro || event.description}</p>

                                <div className="event-card-footer">
                                  <span>View Event</span>
                                  <ArrowRight size={15} aria-hidden="true" />
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </section>
                    )
                  })}
                </div>
              )}

              {/* ── VIEW 5: FOOD & DINING (Horizontal Cards) ─────── */}
              {mode === 'food' && (
                <div className="portfolio-horizontal-cards-list">
                  {dataList.map((dish) => {
                    const dishTitle = dish.title || dish.name || 'Mangalorean Delicacy'
                    const dishBadge = dish.badge || dish.categoryTag || dish.subCategory || 'Cuisine'

                    return (
                      <article key={dish.id} className="portfolio-food-card">
                        <Link to={`/travel-journal/article/${dish.slug}`} className="food-card-thumb-link">
                          <img
                            src={dish.image}
                            alt={dishTitle}
                            className="food-card-thumb-img"
                            loading="lazy"
                          />
                        </Link>

                        <div className="food-card-body">
                          <h2 className="food-card-title">
                            <Link to={`/travel-journal/article/${dish.slug}`}>
                              {dishTitle}
                            </Link>
                          </h2>

                          <div className="food-card-footer">
                            <span className="food-meta-cuisine">
                              {dishBadge} • {dish.readTime || '7 min read'}
                            </span>

                            <Link
                              to={`/travel-journal/article/${dish.slug}`}
                              className="portfolio-circle-arrow-btn"
                              aria-label={`Explore dish: ${dishTitle}`}
                            >
                              <ArrowRight size={15} />
                            </Link>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}

              {/* ── VIEW 6: TRAVEL & TRANSPORT (Horizontal Cards) ── */}
              {mode === 'transport' && (
                <div className="portfolio-horizontal-cards-list">
                  {dataList.map((item) => {
                    const transportMode = item.badge || item.subCategory || item.mode || 'Transport'

                    return (
                      <article key={item.id} className="portfolio-transport-card">
                        <Link to={`/travel-journal/article/${item.slug}`} className="transport-card-thumb-link">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="transport-card-thumb-img"
                            loading="lazy"
                          />
                        </Link>

                        <div className="transport-card-body">
                          <h2 className="transport-card-title">
                            <Link to={`/travel-journal/article/${item.slug}`}>
                              {item.title}
                            </Link>
                          </h2>

                          <div className="transport-card-footer">
                            <span className="transport-meta-mode">
                              {transportMode} • {item.readTime || '6 min read'}
                            </span>

                            <Link
                              to={`/travel-journal/article/${item.slug}`}
                              className="portfolio-circle-arrow-btn"
                              aria-label={`Explore transport guide: ${item.title}`}
                            >
                              <ArrowRight size={15} />
                            </Link>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}

              {/* ── VIEW 7: TRAVELLER REVIEWS (Standardized Compact Grid) ─── */}
              {mode === 'reviews' && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
                    gap: '1.1rem'
                  }}
                >
                  {dataList.map((review) => (
                    <ReviewCard key={review.id} review={review} variant="grid" />
                  ))}
                </div>
              )}
            </>
          ) : mode === 'reviews' ? (
            <div className="mt-reviews-empty-box">
              <Star size={34} color="#D4AF55" />
              <h3>Be the first to share your experience</h3>
              <p>
                No approved reviews match your filter yet. Submit an honest review of a Dakshina Kannada beach, temple, trail, stay, or restaurant for editorial moderation.
              </p>
              <button
                type="button"
                className="mt-reviews-empty-btn"
                onClick={() => setIsReviewModalOpen(true)}
              >
                <Plus size={16} />
                <span>Write a Review</span>
              </button>
            </div>
          ) : (
            /* Empty State */
            <div className="portfolio-empty-state">
              <Compass size={44} className="portfolio-empty-icon" />
              <h3>No items found</h3>
              <p>Try clearing your search query or selecting "All" to view every listing.</p>
              <button
                type="button"
                className="btn-portfolio-reset"
                onClick={() => {
                  setActiveChip('all')
                  setSearchQuery('')
                }}
              >
                <RotateCcw size={15} />
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Review Creation Modal for Mode 'reviews' */}
      <PostCreationModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        initialType="review"
        onPostCreated={() => {
          setDataList(travelJournalService.getReviews({ chip: activeChip, search: searchQuery }))
          setIsReviewModalOpen(false)
        }}
      />

      <SiteFooter />
    </div>
  )
}
