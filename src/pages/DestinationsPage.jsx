import { useState, useMemo, useRef, useEffect } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import {
  Search,
  MapPin,
  Waves,
  Mountain,
  Landmark,
  Church,
  Leaf,
  LayoutGrid,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Calendar,
  Car,
  Coins,
  Clock,
  CheckCircle2,
  X,
  Phone,
  User,
  Compass,
  AlertCircle,
  HelpCircle,
  Sparkles,
  Users,
  Heart,
  Scale,
  Map,
  Grid,
  Check,
  ShieldCheck,
  ExternalLink,
  Flame,
  Filter
} from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import {
  destinationService,
  EXPERIENCE_CATEGORIES,
  TRIP_DURATION_PRESETS,
  SEASONAL_ESCAPES_PRESETS,
  SEED_DESTINATIONS
} from '../services/destinationService'
import coastalSunsetImg from '../assets/coastal-sunset-landscape.jpg'
import coastalLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import bekalFortImg from '../assets/bekal-fort.jpg'
import greenHillsImg from '../assets/service-customized-packages.jpg'
import './DestinationsPage.css'

export default function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  // ── URL & Filter States ──────────────────────────────────────────
  const initialSearch = searchParams.get('q') || ''
  const initialExperience = searchParams.get('experience') || 'all'
  const initialDuration = searchParams.get('duration') || 'all'
  const initialTravellers = searchParams.get('travellers') || 'all'
  const initialBudget = searchParams.get('budget') || 'all'
  const initialView = searchParams.get('view') || 'grid' // 'grid' | 'map'

  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [startingLocation, setStartingLocation] = useState('Mangalore')
  const [selectedExperience, setSelectedExperience] = useState(initialExperience)
  const [selectedDuration, setSelectedDuration] = useState(initialDuration)
  const [selectedTravellers, setSelectedTravellers] = useState(initialTravellers)
  const [selectedBudget, setSelectedBudget] = useState(initialBudget)
  const [viewMode, setViewMode] = useState(initialView) // 'grid' | 'map'

  // Autocomplete dropdown
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const searchContainerRef = useRef(null)

  // ── Hero Section Thumbnail Carousel State ───────────────────────
  // 5 hero thumbnail slides matching reference design: Mangalore, Udupi, Coorg, Gokarna, Chikmagalur
  const heroThumbnails = useMemo(() => {
    return [
      {
        slug: 'mangalore',
        name: 'Mangalore',
        subtitle: 'Coastal Culture',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80&auto=format&fit=crop',
        heroBg: coastalSunsetImg,
        locationLabel: 'Panambur & Tannirbhavi, Mangalore'
      },
      {
        slug: 'udupi',
        name: 'Udupi',
        subtitle: 'Temples & Beaches',
        image: coastalLighthouseImg,
        heroBg: coastalSunsetImg,
        locationLabel: 'Kapu Beach, Udupi (60 km from Mangalore)'
      },
      {
        slug: 'coorg',
        name: 'Coorg',
        subtitle: 'Coffee Highlands',
        image: greenHillsImg,
        heroBg: greenHillsImg,
        locationLabel: 'Madikeri & Abbey Falls, Coorg (138 km from Mangalore)'
      },
      {
        slug: 'gokarna',
        name: 'Gokarna',
        subtitle: 'Beach Escape',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80&auto=format&fit=crop',
        heroBg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&q=85&auto=format&fit=crop',
        locationLabel: 'Om Beach & Cliff Coves, Gokarna (230 km from Mangalore)'
      },
      {
        slug: 'chikmagalur',
        name: 'Chikmagalur',
        subtitle: 'Misty Hills',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80&auto=format&fit=crop',
        heroBg: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1400&q=85&auto=format&fit=crop',
        locationLabel: 'Mullayanagiri Peak, Chikmagalur (150 km from Mangalore)'
      }
    ]
  }, [])

  const [activeHeroIdx, setActiveHeroIdx] = useState(1) // Default Udupi
  const activeHero = heroThumbnails[activeHeroIdx] || heroThumbnails[1]

  // Favourites state (synced with localStorage)
  const [favourites, setFavourites] = useState(() => destinationService.getFavourites())

  // Comparison state (up to 3 destinations)
  const [comparedSlugs, setComparedSlugs] = useState(() => destinationService.getComparisonList())
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false)

  // Map modal / Leaflet map state
  const mapContainerRef = useRef(null)
  const leafletMapInstance = useRef(null)
  const [selectedMapDest, setSelectedMapDest] = useState(null)

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  // Travel Alerts State
  const travelAlerts = useMemo(() => destinationService.getTravelAlerts(), [])

  // Closing Enquiry Form State
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    phone: '',
    email: '',
    destination: 'Udupi & Kapu',
    travelDate: '',
    travellers: '2',
    notes: ''
  })
  const [enquirySuccess, setEnquirySuccess] = useState(false)

  // ── Sync URL Search Params ──────────────────────────────────────
  const syncParams = (updates) => {
    const params = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === 'all') params.delete(k)
      else params.set(k, v)
    })
    setSearchParams(params, { replace: true })
  }

  // ── Filtered & Ranked Destinations ──────────────────────────────
  const filteredDestinations = useMemo(() => {
    return destinationService.searchAndFilter({
      query: searchQuery,
      startingLocation,
      experience: selectedExperience,
      duration: selectedDuration,
      travellingWith: selectedTravellers,
      budget: selectedBudget,
      sortBy: 'recommended'
    })
  }, [searchQuery, startingLocation, selectedExperience, selectedDuration, selectedTravellers, selectedBudget])

  // Autocomplete Suggestions
  const searchSuggestions = useMemo(() => {
    return destinationService.getSearchSuggestions(searchQuery)
  }, [searchQuery])

  // Handle Search Execution
  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault()
    setIsSearchFocused(false)
    syncParams({
      q: searchQuery,
      experience: selectedExperience,
      duration: selectedDuration,
      travellers: selectedTravellers,
      budget: selectedBudget
    })
    const el = document.getElementById('results-section')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleClearFilters = () => {
    setSearchQuery('')
    setSelectedExperience('all')
    setSelectedDuration('all')
    setSelectedTravellers('all')
    setSelectedBudget('all')
    setSearchParams({}, { replace: true })
  }

  // Favourites Toggle
  const handleToggleFav = (slug, e) => {
    if (e) e.stopPropagation()
    destinationService.toggleFavourite(slug)
    setFavourites(destinationService.getFavourites())
  }

  // Comparison Toggle
  const handleToggleCompare = (slug, e) => {
    if (e) e.stopPropagation()
    if (comparedSlugs.includes(slug)) {
      destinationService.removeFromCompare(slug)
    } else {
      destinationService.addToCompare(slug)
    }
    setComparedSlugs(destinationService.getComparisonList())
  }

  // Hero thumbnail navigation
  const handlePrevHero = () => {
    setActiveHeroIdx((prev) => (prev > 0 ? prev - 1 : heroThumbnails.length - 1))
  }

  const handleNextHero = () => {
    setActiveHeroIdx((prev) => (prev + 1) % heroThumbnails.length)
  }

  // Leaflet Map Initialization for Map View
  useEffect(() => {
    if (viewMode !== 'map' || !mapContainerRef.current) return

    if (!leafletMapInstance.current) {
      const map = L.map(mapContainerRef.current, {
        center: [13.3409, 74.856],
        zoom: 8,
        scrollWheelZoom: false
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map)

      leafletMapInstance.current = map
    }

    const map = leafletMapInstance.current
    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer)
      }
    })

    // Add markers for filtered destinations
    filteredDestinations.forEach((dest) => {
      if (!dest.coordinates) return

      const markerHtml = `
        <div style="
          background: #073B35;
          color: #D4AF55;
          border: 2px solid #D4AF55;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 13px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          cursor: pointer;
        ">
          ★
        </div>
      `
      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'custom-leaflet-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      })

      const marker = L.marker([dest.coordinates.lat, dest.coordinates.lng], { icon: customIcon }).addTo(map)

      const popupHtml = `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; width: 220px; padding: 4px;">
          <img src="${dest.image}" style="width: 100%; height: 110px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;" />
          <strong style="font-size: 14px; color: #073B35; display: block; margin-bottom: 2px;">${dest.name}</strong>
          <span style="font-size: 11px; color: #64748B; display: block; margin-bottom: 6px;">${dest.distanceFromMangalore}</span>
          <p style="font-size: 12px; line-height: 1.4; color: #334155; margin: 0 0 10px 0;">${dest.shortDesc}</p>
          <div style="display: flex; gap: 6px;">
            <a href="/destinations/${dest.slug}" style="flex: 1; text-align: center; background: #073B35; color: #FFF; font-size: 11px; font-weight: 700; padding: 6px 8px; border-radius: 4px; text-decoration: none;">View Details</a>
            <a href="/packages?destination=${encodeURIComponent(dest.shortName || dest.name)}" style="flex: 1; text-align: center; border: 1px solid #D4AF55; color: #073B35; font-size: 11px; font-weight: 700; padding: 6px 8px; border-radius: 4px; text-decoration: none;">Packages</a>
          </div>
        </div>
      `
      marker.bindPopup(popupHtml)
    })

    return () => {
      if (leafletMapInstance.current) {
        leafletMapInstance.current.remove()
        leafletMapInstance.current = null
      }
    }
  }, [viewMode, filteredDestinations])

  // Close search suggestions on click outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setIsSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  // Handle Enquiry Submit
  const handleEnquirySubmit = (e) => {
    e.preventDefault()
    if (!enquiryForm.name || !enquiryForm.phone) return
    setEnquirySuccess(true)
    setTimeout(() => setEnquirySuccess(false), 5000)
    setEnquiryForm({
      name: '',
      phone: '',
      email: '',
      destination: 'Udupi & Kapu',
      travelDate: '',
      travellers: '2',
      notes: ''
    })
  }

  const comparedDestinations = useMemo(() => {
    return comparedSlugs.map((slug) => destinationService.getDestinationBySlug(slug)).filter(Boolean)
  }, [comparedSlugs])

  return (
    <div className="dest-discovery-page">
      <Navbar />

      {/* ── 01. CINEMATIC HERO SECTION MATCHING REFERENCE ────────── */}
      <header className="dest-hero" aria-label="Explore Coastal Karnataka & Beyond">
        <div
          className="dest-hero__bg"
          style={{ backgroundImage: `url(${activeHero.heroBg})` }}
        >
          <div className="dest-hero__overlay" />
        </div>

        <div className="dest-container dest-hero__content-wrap">
          {/* Eyebrow & Hero Title */}
          <div className="dest-hero__text-col">
            <div className="dest-hero__eyebrow">
              <span className="dest-hero__eyebrow-dash" />
              <span>DISCOVER COASTAL KARNATAKA & BEYOND</span>
            </div>

            <h1 className="dest-hero__title">
              Find Your Next<br />Extraordinary Journey.
            </h1>

            <p className="dest-hero__desc">
              From peaceful coastlines to misty hill stations, historic heritage sites and spiritual
              retreats — discover places worth exploring from Mangalore.
            </p>

            <div className="dest-hero__cta-group">
              <a
                href="#finder-section"
                className="dest-btn dest-btn--gold"
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.getElementById('finder-section')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <span>Explore Destinations</span>
                <ArrowRight size={15} />
              </a>

              <Link to="/packages#customize-package" className="dest-btn dest-btn--outline">
                <span>Plan My Trip</span>
              </Link>
            </div>
          </div>

          {/* Right Bottom Location Label */}
          <div className="dest-hero__location-badge">
            <MapPin size={13} />
            <span>{activeHero.locationLabel}</span>
          </div>

          {/* Thumbnail Carousel Below Hero Content */}
          <div className="dest-hero__thumbs-row">
            <button
              type="button"
              onClick={handlePrevHero}
              className="dest-hero__thumb-arrow dest-hero__thumb-arrow--prev"
              aria-label="Previous destination"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="dest-hero__thumbs-list">
              {heroThumbnails.map((thumb, idx) => {
                const isActive = idx === activeHeroIdx
                return (
                  <div
                    key={thumb.slug}
                    onClick={() => setActiveHeroIdx(idx)}
                    className={`dest-hero__thumb-card ${isActive ? 'active' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${thumb.name}`}
                  >
                    <img src={thumb.image} alt={thumb.name} className="dest-hero__thumb-img" />
                    <div className="dest-hero__thumb-overlay" />
                    <div className="dest-hero__thumb-caption">
                      <div className="dest-hero__thumb-title">
                        <MapPin size={11} className="thumb-pin" />
                        <strong>{thumb.name}</strong>
                      </div>
                      <span className="dest-hero__thumb-sub">{thumb.subtitle}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleNextHero}
              className="dest-hero__thumb-arrow dest-hero__thumb-arrow--next"
              aria-label="Next destination"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* ── 02. SMART DESTINATION FINDER (SEARCH & FILTERS) ──────── */}
      <section className="dest-finder-sec" id="finder-section">
        <div className="dest-container">
          <div className="dest-finder-card">
            {/* Finder Header Row */}
            <div className="dest-finder-header">
              <div className="dest-finder-title-wrap">
                <Search size={22} className="dest-finder-title-icon" />
                <div>
                  <h2 className="dest-finder-h2">Find Your Perfect Destination</h2>
                  <p className="dest-finder-p">
                    Search, filter and discover destinations that match your travel plans.
                  </p>
                </div>
              </div>

              {/* View Switcher: Grid View | Map View */}
              <div className="dest-view-switcher" role="tablist" aria-label="Layout view mode">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`dest-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                >
                  <Grid size={15} />
                  <span>Grid View</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('map')}
                  className={`dest-view-btn ${viewMode === 'map' ? 'active' : ''}`}
                >
                  <Map size={15} />
                  <span>Map View</span>
                </button>
              </div>
            </div>

            {/* Live Search Input & Autocomplete */}
            <div className="dest-search-input-wrap" ref={searchContainerRef}>
              <Search size={17} className="dest-search-input-icon" />
              <input
                type="text"
                placeholder="Search destination, beach, temple, hill station or attraction..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="dest-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="dest-search-clear-btn"
                >
                  <X size={15} />
                </button>
              )}

              {/* Autocomplete Dropdown */}
              {isSearchFocused && searchSuggestions.length > 0 && (
                <div className="dest-autocomplete-popover">
                  <div className="dest-autocomplete-heading">SUGGESTED DESTINATIONS & ATTRACTIONS</div>
                  {searchSuggestions.map((sug, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setSearchQuery(sug.title)
                        setIsSearchFocused(false)
                        navigate(`/destinations/${sug.slug}`)
                      }}
                      className="dest-autocomplete-item"
                    >
                      <span className={`dest-autocomplete-tag ${sug.type}`}>
                        {sug.type === 'destination' ? 'Destination' : 'Attraction'}
                      </span>
                      <div className="dest-autocomplete-texts">
                        <strong>{sug.title}</strong>
                        <span>{sug.subtitle}</span>
                      </div>
                      <ArrowRight size={13} className="dest-autocomplete-arrow" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 5 Filter Selects Row */}
            <form onSubmit={handleSearchSubmit} className="dest-filters-row">
              {/* Field 1: From Starting Location */}
              <div className="dest-filter-field">
                <label className="dest-filter-label">From</label>
                <div className="dest-select-wrap">
                  <MapPin size={15} className="dest-field-icon" />
                  <select
                    value={startingLocation}
                    onChange={(e) => setStartingLocation(e.target.value)}
                    className="dest-select"
                  >
                    <option value="Mangalore">Mangalore</option>
                    <option value="Udupi">Udupi</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Mysore">Mysore</option>
                    <option value="Goa">Goa</option>
                  </select>
                </div>
              </div>

              {/* Field 2: Travel Experience */}
              <div className="dest-filter-field">
                <label className="dest-filter-label">Travel Experience</label>
                <div className="dest-select-wrap">
                  <Waves size={15} className="dest-field-icon" />
                  <select
                    value={selectedExperience}
                    onChange={(e) => setSelectedExperience(e.target.value)}
                    className="dest-select"
                  >
                    <option value="all">All Experiences</option>
                    <option value="Beaches">Beaches & Coastal</option>
                    <option value="Hill Stations">Hill Stations</option>
                    <option value="Nature">Nature & Wildlife</option>
                    <option value="Pilgrimage">Spiritual & Temples</option>
                    <option value="Heritage">Heritage & Culture</option>
                    <option value="Adventure">Adventure & Treks</option>
                    <option value="Family">Family Getaways</option>
                    <option value="Romantic">Romantic Escapes</option>
                  </select>
                </div>
              </div>

              {/* Field 3: Trip Duration */}
              <div className="dest-filter-field">
                <label className="dest-filter-label">Trip Duration</label>
                <div className="dest-select-wrap">
                  <Calendar size={15} className="dest-field-icon" />
                  <select
                    value={selectedDuration}
                    onChange={(e) => setSelectedDuration(e.target.value)}
                    className="dest-select"
                  >
                    <option value="all">Any Duration</option>
                    <option value="1-day">1 Day</option>
                    <option value="2-3-days">2 – 3 Days</option>
                    <option value="4-5-days">4 – 5 Days</option>
                    <option value="extended">6 Days & Above</option>
                  </select>
                </div>
              </div>

              {/* Field 4: Travelling With */}
              <div className="dest-filter-field">
                <label className="dest-filter-label">Travelling With</label>
                <div className="dest-select-wrap">
                  <Users size={15} className="dest-field-icon" />
                  <select
                    value={selectedTravellers}
                    onChange={(e) => setSelectedTravellers(e.target.value)}
                    className="dest-select"
                  >
                    <option value="all">Anyone</option>
                    <option value="Solo">Solo Traveller</option>
                    <option value="Couple">Couple</option>
                    <option value="Family">Family</option>
                    <option value="Friends">Friends Group</option>
                    <option value="Senior Citizens">Senior Citizens</option>
                  </select>
                </div>
              </div>

              {/* Field 5: Budget */}
              <div className="dest-filter-field">
                <label className="dest-filter-label">Budget</label>
                <div className="dest-select-wrap">
                  <Coins size={15} className="dest-field-icon" />
                  <select
                    value={selectedBudget}
                    onChange={(e) => setSelectedBudget(e.target.value)}
                    className="dest-select"
                  >
                    <option value="all">Any Budget</option>
                    <option value="Budget Friendly">Budget Friendly</option>
                    <option value="Mid-range">Mid-range</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="dest-filter-action">
                <button type="submit" className="dest-finder-submit-btn">
                  <span>Search Destinations</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>

            {/* Popular Search Shortcut Chips */}
            <div className="dest-popular-chips-wrap">
              <span className="dest-popular-label">Popular Searches:</span>
              <div className="dest-chips-list">
                {[
                  { label: 'Beaches near Mangalore', exp: 'Beaches' },
                  { label: 'Udupi trip', q: 'Udupi' },
                  { label: 'Gokarna getaway', q: 'Gokarna' },
                  { label: '2-day trips', dur: '2-3-days' },
                  { label: 'Couple destinations', trav: 'Couple' },
                  { label: 'Weekend escapes', dur: '2-3-days' }
                ].map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (chip.q) setSearchQuery(chip.q)
                      if (chip.exp) setSelectedExperience(chip.exp)
                      if (chip.dur) setSelectedDuration(chip.dur)
                      if (chip.trav) setSelectedTravellers(chip.trav)
                      syncParams({
                        q: chip.q || searchQuery,
                        experience: chip.exp || selectedExperience,
                        duration: chip.dur || selectedDuration,
                        travellers: chip.trav || selectedTravellers
                      })
                    }}
                    className="dest-popular-chip"
                  >
                    {chip.label}
                  </button>
                ))}

                {(searchQuery || selectedExperience !== 'all' || selectedDuration !== 'all' || selectedTravellers !== 'all' || selectedBudget !== 'all') && (
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="dest-clear-filters-link"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. EXPLORE BY EXPERIENCE SECTION (6 CARDS) ─────────── */}
      <section className="dest-experience-sec" aria-label="Explore Destinations by Experience">
        <div className="dest-container">
          <div className="dest-sec-head">
            <h2 className="dest-sec-title">Explore by Experience</h2>
            <button
              type="button"
              onClick={() => {
                setSelectedExperience('all')
                const el = document.getElementById('results-section')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="dest-view-all-link"
            >
              <span>View All Experiences</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="dest-experience-grid">
            {EXPERIENCE_CATEGORIES.map((exp) => (
              <div
                key={exp.id}
                onClick={() => {
                  setSelectedExperience(exp.title)
                  syncParams({ experience: exp.title })
                  const el = document.getElementById('results-section')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`dest-experience-card ${selectedExperience.includes(exp.id) ? 'active' : ''}`}
                role="button"
                tabIndex={0}
              >
                <img src={exp.image} alt={exp.title} className="dest-experience-img" />
                <div className="dest-experience-overlay" />
                <div className="dest-experience-content">
                  <span className="dest-experience-title">{exp.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04. RESULTS: HANDPICKED DESTINATIONS FROM MANGALORE ─── */}
      <section className="dest-results-sec" id="results-section">
        <div className="dest-container">
          <div className="dest-sec-head">
            <div>
              <span className="dest-eyebrow-accent">— TOP RECOMMENDED DESTINATIONS</span>
              <h2 className="dest-sec-title">Handpicked Destinations from Mangalore</h2>
              <p className="dest-sec-subtitle">
                Curated getaways for beaches, nature, culture and relaxation.
              </p>
            </div>

            <div className="dest-results-meta">
              <span className="dest-count-badge">
                {filteredDestinations.length} Destinations Available
              </span>
            </div>
          </div>

          {/* VIEW MODE: MAP VIEW */}
          {viewMode === 'map' ? (
            <div className="dest-map-view-wrapper">
              <iframe
                title="Coastal Karnataka Destinations Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  filteredDestinations.length === 1
                    ? `${filteredDestinations[0].name}, Karnataka`
                    : 'Mangaluru, Udupi, Coorg, Karnataka'
                )}&t=&z=8&ie=UTF8&iwloc=&output=embed`}
                className="dest-leaflet-map-canvas"
                style={{ border: 0, width: '100%', height: '100%', minHeight: '520px' }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            /* VIEW MODE: GRID VIEW (4 PER ROW) */
            <div className="dest-cards-grid">
              {filteredDestinations.length === 0 ? (
                <div className="dest-empty-state">
                  <AlertCircle size={36} />
                  <h3>No matching destinations found</h3>
                  <p>Try clearing filters or searching for "Udupi", "Coorg", "Beaches" or "Gokarna".</p>
                  <button onClick={handleClearFilters} className="dest-btn dest-btn--gold">
                    Reset All Filters
                  </button>
                </div>
              ) : (
                filteredDestinations.map((dest) => {
                  const isFav = favourites.includes(dest.slug)
                  const isCompared = comparedSlugs.includes(dest.slug)

                  return (
                    <article key={dest.id} className="dest-card-item">
                      {/* Media Thumbnail */}
                      <div className="dest-card-item__media">
                        <Link to={`/destinations/${dest.slug}`}>
                          <img
                            src={dest.image}
                            alt={`${dest.name} - ${dest.subtitle}`}
                            className="dest-card-item__img"
                            loading="lazy"
                          />
                        </Link>

                        {/* Top Badges */}
                        <div className="dest-card-item__top-badges">
                          {dest.badge && (
                            <span className="dest-badge-pill">★ {dest.badge}</span>
                          )}
                          <button
                            type="button"
                            onClick={(e) => handleToggleFav(dest.slug, e)}
                            className={`dest-card-fav-btn ${isFav ? 'is-fav' : ''}`}
                            aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
                          >
                            <Heart size={15} fill={isFav ? '#E3B341' : 'none'} />
                          </button>
                        </div>

                        {/* Compare Selection Pill */}
                        <button
                          type="button"
                          onClick={(e) => handleToggleCompare(dest.slug, e)}
                          className={`dest-card-compare-pill ${isCompared ? 'selected' : ''}`}
                        >
                          <Scale size={12} />
                          <span>{isCompared ? 'Compared' : 'Compare'}</span>
                        </button>
                      </div>

                      {/* Card Content Body */}
                      <div className="dest-card-item__body">
                        <div className="dest-card-item__distance">
                          <MapPin size={12} />
                          <span>{dest.distanceFromMangalore}</span>
                        </div>

                        <h3 className="dest-card-item__name">
                          <Link to={`/destinations/${dest.slug}`}>{dest.name}</Link>
                        </h3>

                        <p className="dest-card-item__desc">{dest.shortDesc}</p>

                        {/* Duration & Travelling With Meta Chips */}
                        <div className="dest-card-item__meta-row">
                          <div className="dest-card-meta-pill">
                            <Calendar size={12} />
                            <span>{dest.duration}</span>
                          </div>
                          <div className="dest-card-meta-pill">
                            <Users size={12} />
                            <span>{dest.travellingWith?.[0] || 'Couple'}</span>
                          </div>
                        </div>

                        {/* Dual Action Buttons: View Details & View Packages */}
                        <div className="dest-card-item__actions">
                          <Link
                            to={`/destinations/${dest.slug}`}
                            className="dest-card-btn dest-card-btn--primary"
                          >
                            <span>View Details</span>
                          </Link>
                          <Link
                            to={`/packages?destination=${encodeURIComponent(dest.shortName || dest.name)}`}
                            className="dest-card-btn dest-card-btn--outline"
                          >
                            <span>View Packages</span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  )
                })
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── 05. SIDE-BY-SIDE UTILITY CARDS (EXPLORE ON MAP & COMPARE) */}
      <section className="dest-utilities-sec">
        <div className="dest-container dest-utilities-grid">
          {/* Card Left: Explore on Map */}
          <div className="dest-util-card dest-util-card--map">
            <div className="dest-util-card__top">
              <div className="dest-util-icon-box">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="dest-util-title">Explore on Map</h3>
                <p className="dest-util-sub">
                  Visualize destinations, distances and plan your multi-day trip from Mangalore.
                </p>
              </div>
            </div>

            {/* Graphic Map Preview with Real Landmarks */}
            <div
              className="dest-map-preview-mock"
              onClick={() => {
                setViewMode('map')
                const el = document.getElementById('results-section')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              role="button"
              tabIndex={0}
            >
              <svg viewBox="0 0 500 130" fill="none" className="dest-map-mock-svg">
                <rect width="500" height="130" fill="#E8F1EC" rx="10" />
                <path d="M0,90 Q150,70 300,105 T500,80 L500,130 L0,130 Z" fill="#D3E5DC" opacity="0.6" />
                <path d="M-20,45 Q200,60 520,35" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
                <path d="M90,-10 L130,140" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
                <path d="M330,-10 L310,140" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
                <path d="M40,25 L210,105" stroke="#CCE0D5" strokeWidth="3" />
                <path d="M220,18 L410,90" stroke="#CCE0D5" strokeWidth="3" />

                {/* Mangalore Hub */}
                <g transform="translate(170, 75)">
                  <circle cx="0" cy="0" r="10" fill="#DC2626" />
                  <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
                  <text x="14" y="4" fill="#073B35" fontSize="11" fontWeight="bold">Mangalore</text>
                </g>

                {/* Udupi 60km */}
                <g transform="translate(180, 28)">
                  <circle cx="0" cy="0" r="8" fill="#D4AF55" />
                  <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
                  <text x="12" y="3" fill="#073B35" fontSize="10" fontWeight="600">Udupi (60 km)</text>
                </g>

                {/* Maravanthe 114km */}
                <g transform="translate(290, 68)">
                  <circle cx="0" cy="0" r="8" fill="#D4AF55" />
                  <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
                  <text x="12" y="3" fill="#073B35" fontSize="10" fontWeight="600">Maravanthe (114 km)</text>
                </g>

                {/* Bekal 139km */}
                <g transform="translate(160, 112)">
                  <circle cx="0" cy="0" r="8" fill="#D4AF55" />
                  <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
                  <text x="12" y="3" fill="#073B35" fontSize="10" fontWeight="600">Bekal (139 km)</text>
                </g>

                {/* Gokarna 230km */}
                <g transform="translate(140, 12)">
                  <circle cx="0" cy="0" r="8" fill="#073B35" />
                  <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
                  <text x="12" y="2" fill="#073B35" fontSize="10" fontWeight="600">Gokarna (230 km)</text>
                </g>
              </svg>
            </div>

            <button
              type="button"
              onClick={() => {
                setViewMode('map')
                const el = document.getElementById('results-section')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="dest-btn dest-btn--gold dest-btn--full"
            >
              <span>Open Interactive Map</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Card Right: Compare Destinations */}
          <div className="dest-util-card dest-util-card--compare">
            <div className="dest-util-card__top">
              <div className="dest-util-icon-box">
                <Scale size={22} />
              </div>
              <div>
                <h3 className="dest-util-title">Compare Destinations</h3>
                <p className="dest-util-sub">
                  Not sure where to go? Compare up to 3 destinations and choose the best fit.
                </p>
              </div>
            </div>

            {/* Compare Destination Previews */}
            <div className="dest-compare-preview-strip">
              {comparedDestinations.length === 0 ? (
                <div className="dest-compare-empty">
                  <span>Click "Compare" on any destination cards above to preview them here.</span>
                </div>
              ) : (
                comparedDestinations.map((d, i) => (
                  <div key={d.slug} className="dest-compare-mini-slot">
                    <img src={d.image} alt={d.name} className="dest-compare-mini-img" />
                    <span className="dest-compare-mini-name">{d.shortName || d.name}</span>
                    {i < comparedDestinations.length - 1 && (
                      <span className="dest-compare-vs-badge">VS</span>
                    )}
                  </div>
                ))
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsCompareModalOpen(true)}
              disabled={comparedDestinations.length === 0}
              className="dest-btn dest-btn--gold dest-btn--full"
            >
              <span>Compare Now ({comparedDestinations.length})</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ── 06. TWO-COLUMN LOWER SECTION: DURATION & SEASONAL ───── */}
      <section className="dest-duration-seasonal-sec">
        <div className="dest-container dest-two-col-grid">
          {/* Column 1: Plan by Trip Duration */}
          <div className="dest-sub-block">
            <div className="dest-sub-head">
              <Clock size={18} className="dest-sub-head-icon" />
              <div>
                <h3 className="dest-sub-title">Plan by Trip Duration</h3>
                <p className="dest-sub-desc">Choose from ready travel ideas based on your available time.</p>
              </div>
            </div>

            <div className="dest-preset-cards-grid">
              {TRIP_DURATION_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => {
                    setSelectedDuration(preset.durationKey)
                    syncParams({ duration: preset.durationKey })
                    const el = document.getElementById('results-section')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="dest-preset-card"
                  role="button"
                  tabIndex={0}
                >
                  <img src={preset.image} alt={preset.title} className="dest-preset-img" />
                  <div className="dest-preset-overlay" />
                  <div className="dest-preset-content">
                    <div className="dest-preset-text">
                      <h4>{preset.title}</h4>
                      <p>{preset.subtitle}</p>
                    </div>
                    <div className="dest-preset-arrow">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Seasonal Escapes */}
          <div className="dest-sub-block">
            <div className="dest-sub-head">
              <Leaf size={18} className="dest-sub-head-icon" />
              <div>
                <h3 className="dest-sub-title">Seasonal Escapes</h3>
                <p className="dest-sub-desc">Discover the best destinations for every season.</p>
              </div>
            </div>

            <div className="dest-preset-cards-grid">
              {SEASONAL_ESCAPES_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => {
                    setSelectedExperience('all')
                    const el = document.getElementById('results-section')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="dest-preset-card"
                  role="button"
                  tabIndex={0}
                >
                  <img src={preset.image} alt={preset.title} className="dest-preset-img" />
                  <div className="dest-preset-overlay" />
                  <div className="dest-preset-content">
                    <div className="dest-preset-text">
                      <h4>{preset.title}</h4>
                      <p>{preset.subtitle}</p>
                    </div>
                    <div className="dest-preset-arrow">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 07. DESTINATION UPDATES & TRAVEL ALERTS ──────────────── */}
      <section className="dest-alerts-sec" aria-label="Destination Travel Alerts">
        <div className="dest-container">
          <div className="dest-alerts-banner">
            <div className="dest-alerts-banner__header">
              <div className="dest-alerts-icon-box">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="dest-alerts-title">Destination Updates</h3>
                <p className="dest-alerts-sub">
                  Latest travel alerts, seasonal information and important updates.
                </p>
              </div>
            </div>

            <div className="dest-alerts-pills-row">
              {travelAlerts.map((alt) => (
                <div key={alt.id} className="dest-alert-pill">
                  <span className="dest-alert-check">✓</span>
                  <span className="dest-alert-text">
                    <strong>{alt.title}</strong> ({alt.updatedAgo})
                  </span>
                </div>
              ))}
            </div>

            <Link to="/travel-journal" className="dest-alerts-link">
              <span>View All Updates</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 08. FREQUENTLY ASKED QUESTIONS ACCORDION ────────────── */}
      <section className="dest-faqs-sec">
        <div className="dest-container">
          <div className="dest-faqs-wrap">
            <div className="dest-faqs-header">
              <HelpCircle size={22} className="dest-faqs-icon" />
              <div>
                <h3 className="dest-faqs-h3">Frequently Asked Questions</h3>
                <p className="dest-faqs-sub">Quick answers to help you plan better.</p>
              </div>
            </div>

            <div className="dest-faqs-list">
              {[
                {
                  q: 'What are the best beach destinations to visit from Mangalore?',
                  a: 'Panambur and Tannirbhavi beaches are right within Mangalore city. Udupi & Malpe Beach (60 km) are famous for water sports and St. Mary’s volcanic island. Further north, Maravanthe (114 km) offers a highway drive between sea and river, and Gokarna (230 km) is celebrated for its secluded cliff coves.'
                },
                {
                  q: 'Which destinations are ideal for a 2 – 3 day trip?',
                  a: 'Udupi & Kapu, Coorg, Chikmagalur, Bekal, and Gokarna are all ideal for 2 to 3-day getaways with comfortable chauffeur-driven car transfers and verified beachfront or plantation resorts.'
                },
                {
                  q: 'How can I book a tour package for these destinations?',
                  a: 'You can click "View Packages" on any destination card to see curated packages, use our online trip planner, or submit the customized enquiry form below for instant WhatsApp quotes.'
                }
              ].map((faq, idx) => {
                const isOpen = openFaqIndex === idx
                return (
                  <div key={idx} className={`dest-faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="dest-faq-question"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown size={18} className="dest-faq-arrow" />
                    </button>
                    {isOpen && (
                      <div className="dest-faq-answer">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 09. CLOSING CTA: YOUR NEXT GETAWAY AWAITS ───────────── */}
      <section className="dest-closing-cta-sec">
        <div className="dest-container">
          <div className="dest-closing-cta-card">
            <div className="dest-closing-cta-text">
              <h2 className="dest-closing-cta-h2">Your Next Getaway Awaits.</h2>
              <p className="dest-closing-cta-p">
                Tell us your travel plans and we’ll create a personalized itinerary with the best
                destinations, stays and experiences.
              </p>
            </div>

            <div className="dest-closing-cta-btns">
              <Link to="/packages#customize-package" className="dest-btn dest-btn--gold">
                <span>Plan Your Trip</span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/packages" className="dest-btn dest-btn--outline">
                <span>Explore Our Packages</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. MODAL: DESTINATION COMPARISON ─────────────────────── */}
      {isCompareModalOpen && (
        <div
          className="dest-modal-backdrop"
          onClick={() => setIsCompareModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="dest-modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="dest-modal-header">
              <div>
                <h3 className="dest-modal-title">Compare Destinations</h3>
                <p className="dest-modal-sub">Side-by-side comparison of selected destinations</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCompareModalOpen(false)}
                className="dest-modal-close-btn"
              >
                <X size={20} />
              </button>
            </div>

            <div className="dest-comparison-table-wrap">
              <table className="dest-comparison-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    {comparedDestinations.map((d) => (
                      <th key={d.slug}>
                        <div className="compare-header-cell">
                          <img src={d.image} alt={d.name} className="compare-col-img" />
                          <strong>{d.name}</strong>
                          <button
                            type="button"
                            onClick={() => {
                              destinationService.removeFromCompare(d.slug)
                              setComparedSlugs(destinationService.getComparisonList())
                            }}
                            className="compare-remove-btn"
                          >
                            Remove
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Distance from Mangalore</strong></td>
                    {comparedDestinations.map((d) => (
                      <td key={d.slug}>{d.distanceFromMangalore}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>Recommended Duration</strong></td>
                    {comparedDestinations.map((d) => (
                      <td key={d.slug}>{d.duration}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>Primary Experience</strong></td>
                    {comparedDestinations.map((d) => (
                      <td key={d.slug}>{d.travelExperience}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>Best Time to Visit</strong></td>
                    {comparedDestinations.map((d) => (
                      <td key={d.slug}>{d.bestTime}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>Suitable Travellers</strong></td>
                    {comparedDestinations.map((d) => (
                      <td key={d.slug}>{d.travellingWith?.join(', ') || 'Couple, Family'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>Indicative Budget</strong></td>
                    {comparedDestinations.map((d) => (
                      <td key={d.slug}>{d.budget}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>Main Attractions</strong></td>
                    {comparedDestinations.map((d) => (
                      <td key={d.slug}>
                        {d.attractions ? d.attractions.map((a) => a.name).join(', ') : d.highlights?.slice(0, 3).join(', ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>Actions</strong></td>
                    {comparedDestinations.map((d) => (
                      <td key={d.slug}>
                        <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
                          <Link
                            to={`/destinations/${d.slug}`}
                            className="dest-btn dest-btn--gold"
                            style={{ padding: '6px 12px', fontSize: '12px' }}
                          >
                            View Details
                          </Link>
                          <Link
                            to={`/packages?destination=${encodeURIComponent(d.shortName || d.name)}`}
                            className="dest-btn dest-btn--outline"
                            style={{ padding: '6px 12px', fontSize: '12px', color: '#073B35', borderColor: '#073B35' }}
                          >
                            View Packages
                          </Link>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── Global Footer ────────────────────────────────────────── */}
      <SiteFooter />
    </div>
  )
}