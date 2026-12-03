import { useState, useMemo, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search,
  MapPin,
  Waves,
  Utensils,
  Landmark,
  Theater,
  ShoppingBag,
  Bus,
  HeartPulse,
  Hotel,
  LayoutGrid,
  ArrowRight,
  Compass,
  Sparkles,
  Camera,
  Leaf,
  Calendar,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  X,
  ExternalLink,
  ChevronRight,
  PlusCircle,
  HelpCircle,
  Navigation,
  TrainTrack,
  Plane,
  Ship,
  Building2,
  ParkingSquare,
  ShieldAlert,
  Wifi,
  Users,
  Edit3,
  Upload,
  Info,
  Train,
  Anchor,
  GraduationCap,
  Car,
  ShieldCheck,
  Zap
} from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import {
  quickCategories,
  discoverMangaloreCards,
  tasteOfMangaloreData,
  visitorHelpServices,
  exploreByInterestCards,
  upcomingEventsData,
  nearbyDestinationsList,
  mapPointsOfInterest,
  popularSearchShortcuts
} from '../data/mangaloreExploreData'
import discoverBeachSunsetImg from '../assets/discover-beach-sunset.jpg'
import coastalSunsetLandscapeImg from '../assets/coastal-sunset-landscape.jpg'
import clockTowerAerialImg from '../assets/mangalore-clock-tower-aerial.jpg'
import templeHeritageImg from '../assets/discover-temple-heritage.jpg'
import localSightseeingImg from '../assets/service-local-sightseeing.jpg'
import coastalLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import adventureNatureImg from '../assets/service-adventure-nature.jpg'
import coastalFortImg from '../assets/intro_coastal_fort_clean.jpg'
import cultureImg from '../assets/interest_culture.jpg'
import natureImg from '../assets/interest_nature.jpg'
import realDasaraKudroliImg from '../assets/real_dasara_kudroli.jpg'
import realStAloysiusChapelImg from '../assets/real_st_aloysius_chapel.jpg'
import realMurudeshwarImg from '../assets/real_murudeshwar.jpg'
import realCoorgHillsImg from '../assets/real_coorg_hills.jpg'
import waterfallCleanImg from '../assets/journal/waterfall_clean.jpg'
import { openPlanTripModal } from '../components/PlanTripModal'
import './ExploreMangalorePage.css'

// Dynamic icon mapper for categories and services
const iconMap = {
  MapPin,
  Waves,
  Utensils,
  Landmark,
  Theater,
  ShoppingBag,
  Bus,
  HeartPulse,
  Hotel,
  LayoutGrid,
  Compass,
  Camera,
  Leaf,
  Navigation,
  TrainTrack,
  Train,
  Plane,
  Anchor,
  Ship,
  GraduationCap,
  Building2,
  Car,
  ParkingSquare,
  ShieldCheck,
  ShieldAlert,
  Zap,
  Wifi,
  Users,
  Sparkles
}

export default function ExploreMangalorePage() {
  const navigate = useNavigate()

  // ── States ──────────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [isMobileScreen, setIsMobileScreen] = useState(false)
  const searchBoxRef = useRef(null)
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mt_recent_searches') || '["Panambur Beach", "Kudroli Temple", "Route 15"]')
    } catch {
      return ['Panambur Beach', 'Kudroli Temple']
    }
  })

  const [exploreCms] = useState(() => {
    try {
      const saved = localStorage.getItem('mt_explore_cms_v1')
      if (saved) return JSON.parse(saved)
    } catch {}
    return {
      heroEyebrow: 'EXPLORE DAKSHINA KANNADA DISTRICT & MANGALURU',
      heroTitle: 'Explore Mangalore',
      heroHeadline: 'The Coastal District of Culture, Flavours and Western Ghats Heritage',
      heroDesc: '',
      popularChips: ['Panambur Beach', 'KSRTC Bus Stand', 'Mangalore Buns', 'Hospitals', 'City Centre Mall'],
    }
  })

  // Inline Interactive Map Ref (Leaflet + OpenStreetMap when Google Maps API key is not configured)
  const miniMapContainerRef = useRef(null)
  const miniMapInstanceRef = useRef(null)
  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

  useEffect(() => {
    if (googleMapsApiKey || !miniMapContainerRef.current) return
    if (miniMapInstanceRef.current) {
      miniMapInstanceRef.current.remove()
      miniMapInstanceRef.current = null
    }
    try {
      const map = L.map(miniMapContainerRef.current, {
        center: [12.905, 74.842],
        zoom: 12,
        zoomControl: true,
        scrollWheelZoom: false,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap',
      }).addTo(map)

      const pinIcon = L.divIcon({
        className: 'mini-map-pin',
        html: '<div style="width:14px;height:14px;border-radius:50%;background:#073B35;border:2.5px solid #D4AF55;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      })

      ;(mapPointsOfInterest || []).slice(0, 6).forEach((pt) => {
        if (pt.lat && pt.lng) {
          L.marker([pt.lat, pt.lng], { icon: pinIcon })
            .addTo(map)
            .bindPopup(`<strong>${pt.name}</strong><br/><span style="font-size:11px">${pt.categoryLabel || ''}</span>`)
        }
      })

      miniMapInstanceRef.current = map
    } catch (err) {
      console.warn('Mini map initialization failed:', err)
    }

    return () => {
      if (miniMapInstanceRef.current) {
        miniMapInstanceRef.current.remove()
        miniMapInstanceRef.current = null
      }
    }
  }, [googleMapsApiKey])

  // Selected Service Drawer Modal State
  const [activeHelpService, setActiveHelpService] = useState(null)

  // Selected Food Dish Modal State
  const [activeFoodDish, setActiveFoodDish] = useState(null)

  // Interactive Map Modal State
  const [isMapModalOpen, setIsMapModalOpen] = useState(false)
  const [activeMapFilter, setActiveMapFilter] = useState('all')
  const [selectedMapPin, setSelectedMapPin] = useState(null)

  // Community Contribution Modal State
  const [isContributionModalOpen, setIsContributionModalOpen] = useState(false)
  const [contributionType, setContributionType] = useState('add') // 'add' or 'update'
  const [contributionForm, setContributionForm] = useState({
    name: '',
    mobile: '',
    category: 'Places to Visit',
    placeName: '',
    locality: '',
    description: '',
    address: '',
    consent: true
  })
  const [contributionSubmitted, setContributionSubmitted] = useState(false)
  const [submissionRef, setSubmissionRef] = useState('')

  // Scroll to top & SEO
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Explore Mangalore | City Directory & Complete Local Discovery Guide'

    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.name = 'description'
      document.head.appendChild(metaDesc)
    }
    metaDesc.content =
      'Comprehensive Mangalore city guide: beaches, famous food, historic temples, city bus routes, hospitals, emergency contacts and community recommendations.'

    const handleResize = () => setIsMobileScreen(window.innerWidth < 480)
    handleResize()
    window.addEventListener('resize', handleResize)

    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setIsSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // ── Search Logic & Autocomplete ─────────────────────────────────
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    return exploreMangaloreService.getAutocompleteSuggestions(searchQuery)
  }, [searchQuery])

  // Handle Search Submission
  const handleSearchSubmit = (e, queryOverride) => {
    if (e && e.preventDefault) e.preventDefault()
    const rawQ = queryOverride !== undefined ? queryOverride : searchQuery
    if (!rawQ || !rawQ.trim()) return

    const q = rawQ.trim()
    const updated = [q, ...recentSearches.filter((item) => item !== q)].slice(0, 5)
    setRecentSearches(updated)
    try {
      localStorage.setItem('mt_recent_searches', JSON.stringify(updated))
    } catch {}

    const suggestions = exploreMangaloreService.getAutocompleteSuggestions(q)
    if (suggestions.length > 0 && suggestions[0].url) {
      navigate(suggestions[0].url)
    } else {
      navigate(`/explore-mangalore/categories?search=${encodeURIComponent(q)}`)
    }
    setIsSearchFocused(false)
  }

  // Handle Search Result Click
  const handleSelectSearchResult = (result) => {
    if (result.url) {
      navigate(result.url)
    }
    setIsSearchFocused(false)
  }

  const handleClearRecents = () => {
    setRecentSearches([])
    localStorage.removeItem('mt_recent_searches')
  }

  // Handle Community Contribution Submission
  const handleContributionSubmit = (e) => {
    e.preventDefault()
    if (!contributionForm.name || !contributionForm.mobile || !contributionForm.placeName) {
      alert('Please fill in your name, contact mobile, and the place/update name.')
      return
    }

    if (contributionType === 'update') {
      const createdCorrection = exploreMangaloreService.addCorrection({
        listingTitle: contributionForm.placeName,
        proposedCorrection: contributionForm.description,
        contributorName: contributionForm.name,
        contactPhone: contributionForm.mobile,
        fieldToUpdate: 'Visitor Information'
      })
      setSubmissionRef(createdCorrection.refNumber)
      setContributionSubmitted(true)
    } else {
      const created = exploreMangaloreService.addSubmission({
        placeName: contributionForm.placeName,
        category: contributionForm.category,
        categorySlug: contributionForm.category.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        locality: contributionForm.locality,
        address: contributionForm.address,
        description: contributionForm.description,
        contributorName: contributionForm.name,
        contactPhone: contributionForm.mobile
      })
      setSubmissionRef(created.refNumber)
      setContributionSubmitted(true)
    }
  }

  const handleResetContribution = () => {
    setContributionSubmitted(false)
    setSubmissionRef('')
    setContributionForm({
      name: '',
      mobile: '',
      category: 'Places to Visit',
      placeName: '',
      locality: '',
      description: '',
      address: '',
      consent: true
    })
    setIsContributionModalOpen(false)
  }

  // Map Filtered Points
  const filteredMapPins = useMemo(() => {
    if (activeMapFilter === 'all') return mapPointsOfInterest
    return mapPointsOfInterest.filter((p) => p.category === activeMapFilter)
  }, [activeMapFilter])


  // ── Curated Suggested Itineraries (5 Compact Cards) ──────────────
  const curatedItineraries = [
    {
      id: 'coastal-mangalore-getaway',
      title: 'Coastal Getaway',
      duration: '1 Day',
      image: coastalSunsetLandscapeImg,
      imageAlt: 'Arabian Sea coastline and golden sunset along Mangalore beaches',
      stops: ['Panambur', 'Tannirbhavi'],
      desc: 'Beaches and a relaxing coastal experience.',
      link: '/explore-mangalore/itineraries/coastal-mangalore-getaway'
    },
    {
      id: 'heritage-culture-trail',
      title: 'Heritage & Culture',
      duration: '2 Days',
      image: realStAloysiusChapelImg,
      imageAlt: 'Historic St. Aloysius Chapel facade in Mangaluru',
      stops: ['St Aloysius', 'Moodabidri'],
      desc: 'Historic sites, art and spiritual heritage.',
      link: '/explore-mangalore/itineraries/heritage-culture-trail'
    },
    {
      id: 'nature-hills-escape',
      title: 'Nature & Hills Escape',
      duration: '3 Days',
      image: waterfallCleanImg,
      imageAlt: 'Lush green Western Ghats waterfall and forest landscape',
      stops: ['Bandaje', 'Gadaikallu'],
      desc: 'Waterfalls, hills and offbeat experiences.',
      link: '/explore-mangalore/itineraries/nature-hills-escape'
    },
    {
      id: 'coastal-heritage-trail',
      title: 'Coastal Heritage Trail',
      duration: '2 Days',
      image: coastalLighthouseImg,
      imageAlt: 'Surathkal coastal lighthouse and rocky shoreline',
      stops: ['Surathkal', 'Sultan Battery'],
      desc: 'Beaches, forts and heritage spots.',
      link: '/explore-mangalore/itineraries/coastal-heritage-trail'
    },
    {
      id: 'western-ghats-retreat',
      title: 'Western Ghats Retreat',
      duration: '3 Days',
      image: realCoorgHillsImg,
      imageAlt: 'Lush green Western Ghats hills and misty valleys',
      stops: ['Charmadi Ghat', 'Bisle'],
      desc: 'Scenic hills, viewpoints and nature trails.',
      link: '/explore-mangalore/itineraries/western-ghats-retreat'
    }
  ]

  // ── Nearby Destinations 2x2 Cards ────────────────────────────────
  const nearbyCards = [
    {
      name: 'Udupi & Malpe',
      district: 'Udupi District',
      slug: 'udupi-malpe',
      image: coastalLighthouseImg,
      alt: 'Udupi and Malpe coastal lighthouse shoreline',
    },
    {
      name: 'Bekal Fort',
      district: 'Kasaragod District',
      slug: 'bekal-fort',
      image: coastalFortImg,
      alt: 'Historic seaside stone ramparts of Bekal Fort',
    },
    {
      name: 'Murudeshwar',
      district: 'Uttara Kannada',
      slug: 'murudeshwar',
      image: realMurudeshwarImg,
      alt: 'Murudeshwara Shiva Statue overlooking the Arabian Sea',
    },
    {
      name: 'Coorg / Madikeri',
      district: 'Kodagu District',
      slug: 'coorg-madikeri',
      image: realCoorgHillsImg,
      alt: 'Misty green hills and valleys of Coorg, Karnataka',
    },
  ]

  return (
    <div className="explore-page">
      {/* ── Fixed Global Navigation ────────────────────────────── */}
      <Navbar />

      {/* ── 01. PANORAMIC HERO WITH UNIVERSAL SEARCH ───────────── */}
      <header className={`explore-hero ${isSearchFocused ? 'explore-hero--search-active' : ''}`} aria-label="Explore Mangalore City Guide">
        <div className="explore-hero__bg">
          <img
            src={clockTowerAerialImg}
            alt="Panoramic aerial view of Mangalore Clock Tower and coastal city center bathed in golden daylight"
            className="explore-hero__img"
            loading="eager"
          />
          <div className="explore-hero__overlay" />
        </div>

        <div className="explore-container explore-hero__container">
          <div className="explore-hero__content-col">
            {/* Eyebrow */}
            <div className="explore-hero__eyebrow">
              <span className="explore-hero__eyebrow-dash" aria-hidden="true" />
              <span>{exploreCms.heroEyebrow || 'EXPLORE DAKSHINA KANNADA DISTRICT & MANGALURU'}</span>
            </div>

            {/* Titles */}
            <div className="explore-hero__title-wrap">
              <h1 className="explore-hero__title">
                {exploreCms.heroTitle === 'Explore Mangalore' ? (
                  <>
                    Explore<br />Mangalore
                  </>
                ) : (
                  exploreCms.heroTitle || 'Explore Mangalore'
                )}
              </h1>
              <svg className="explore-hero__gold-underline" viewBox="0 0 150 10" fill="none" aria-hidden="true">
                <path d="M2 6C45 2 105 2 148 7" stroke="#E9B43D" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>

            <p className="explore-hero__headline">
              {exploreCms.heroHeadline || 'The Coastal District of Culture, Flavours and Western Ghats Heritage'}
            </p>

            <p className="explore-hero__desc">
              {exploreCms.heroDesc?.trim()
                ? exploreCms.heroDesc
                : `Discover ${exploreMangaloreService.getListings().length} verified destinations across all 9 taluks: pristine beaches, ancient temples, traditional cuisine, transport hubs, healthcare and local wonders.`}
            </p>

            {/* Universal Live Search Bar */}
            <div className="explore-hero__search-box" ref={searchBoxRef}>
              <form onSubmit={handleSearchSubmit} className="explore-search-bar" role="search">
                <Search size={19} className="explore-search-bar__icon" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setIsSearchFocused(false)
                  }}
                  placeholder={isMobileScreen ? 'Search places, food, buses...' : 'Search places, food, buses, hospitals, colleges...'}
                  className="explore-search-bar__input"
                  aria-label="Search Mangalore directory"
                />
                <button
                  type="submit"
                  className="explore-search-bar__submit"
                  aria-label="Execute search"
                >
                  <ArrowRight size={17} />
                </button>
              </form>

              {/* Autocomplete Dropdown */}
              {isSearchFocused && (
                <div className="explore-search-autocomplete" role="listbox">
                  {searchQuery.trim() ? (
                    searchResults.length > 0 ? (
                      <div className="explore-autocomplete-results">
                        <div className="explore-autocomplete-header">Suggested Listings & Services</div>
                        {searchResults.map((res, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleSelectSearchResult(res)}
                            className="explore-autocomplete-item"
                          >
                            <span className={`explore-autocomplete-badge explore-autocomplete-badge--${res.type}`}>
                              {res.type}
                            </span>
                            <div className="explore-autocomplete-text">
                              <strong>{res.title}</strong>
                              <span>{res.subtitle}</span>
                            </div>
                            <ChevronRight size={14} className="explore-autocomplete-arrow" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="explore-autocomplete-empty">
                        <p>No listings matching "{searchQuery}"</p>
                        <button
                          type="button"
                          onClick={() => {
                            setIsSearchFocused(false)
                            setIsContributionModalOpen(true)
                          }}
                          className="explore-autocomplete-add-link"
                        >
                          <PlusCircle size={14} /> Add this place to our directory
                        </button>
                      </div>
                    )
                  ) : (
                    <div className="explore-autocomplete-recents">
                      {recentSearches.length > 0 && (
                        <div className="explore-recents-group">
                          <div className="explore-recents-header">
                            <span>Recent Searches</span>
                            <button type="button" onClick={handleClearRecents} className="explore-recents-clear">
                              Clear
                            </button>
                          </div>
                          <div className="explore-recents-chips">
                            {recentSearches.map((rec, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={() => {
                                  setSearchQuery(rec)
                                  setIsSearchFocused(false)
                                }}
                                className="explore-recent-chip"
                              >
                                <Clock size={12} />
                                <span>{rec}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Popular Search Shortcuts (Pills) */}
              <div className="explore-popular-pills">
                <span className="explore-popular-label">Popular:</span>
                <div className="explore-popular-list">
                  {(Array.isArray(exploreCms.popularChips) && exploreCms.popularChips.length > 0
                    ? exploreCms.popularChips
                    : ['Panambur Beach', 'KSRTC Bus Stand', 'Mangalore Buns', 'Hospitals', 'City Centre Mall']
                  ).map((term, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setSearchQuery(term)
                        handleSearchSubmit(null, term)
                      }}
                      className="explore-popular-pill"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Shallow Asymmetric Curved Divider Transition connecting hero to cream background */}
        <div className="explore-hero__bottom-curve" aria-hidden="true">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="explore-hero__curve-svg">
            <path
              d="M0,0 C380,48 1060,56 1440,16 L1440,60 L0,60 Z"
              fill="#F5F0E7"
            />
            <path
              d="M860,50 Q1160,42 1440,16"
              stroke="#D4AF55"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.85"
            />
          </svg>
        </div>
      </header>

      {/* ── 02. ELEVATED QUICK CATEGORY STRIP (10 CARDS) ───────── */}
      <section className="explore-categories-section" id="categories-strip" aria-label="Quick Category Navigation">
        <div className="explore-container">
          <div className="explore-categories-grid" role="navigation" aria-label="Directory Categories">
            {quickCategories.map((cat) => {
              const Icon = iconMap[cat.icon] || MapPin
              if (cat.isSpecialCta) {
                return (
                  <Link
                    key={cat.id}
                    to="/explore/directory"
                    className="explore-cat-card explore-cat-card--all"
                  >
                    <Icon size={22} className="explore-cat-card__icon" />
                    <div className="explore-cat-card__label-row">
                      <span>{cat.label}</span>
                      <ArrowRight size={13} className="explore-cat-card__arrow" />
                    </div>
                  </Link>
                )
              }
              const targetSlug = cat.slug || 'places-to-visit'
              return (
                <Link
                  key={cat.id}
                  to={`/explore/category/${targetSlug}`}
                  className="explore-cat-card"
                >
                  <Icon size={22} className="explore-cat-card__icon" />
                  <span className="explore-cat-card__label">{cat.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 03. DISCOVER MANGALORE SECTION ─────────────────────── */}
      <section className="explore-discover-sec" id="discover-section" aria-label="Discover Mangalore Attractions">
        <div className="explore-container explore-discover-layout">
          {/* Left Editorial Intro */}
          <div className="explore-discover-intro">
            <div className="explore-discover-eyebrow-line">
              <span className="explore-vertical-gold-bar" aria-hidden="true" />
              <h2 className="explore-discover-h2">
                Discover<br />Mangalore
              </h2>
            </div>
            <p className="explore-discover-sub">
              From scenic beaches to historic landmarks, explore the best of Mangalore at a glance.
            </p>
            <Link
              to="/explore-mangalore/category/places-to-visit"
              className="explore-discover-cta-btn"
            >
              <span>Explore All Places</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Right 4 Photographic Cards */}
          <div className="explore-discover-grid">
            {discoverMangaloreCards.map((card) => (
              <div key={card.id} className="explore-discover-card">
                <Link to={`/explore-mangalore/place/${card.slug}`} className="explore-discover-card__media">
                  <img
                    src={card.image}
                    alt={`${card.name} - ${card.description}`}
                    className="explore-discover-card__img"
                    loading="lazy"
                  />
                </Link>
                <div className="explore-discover-card__body">
                  <div className="explore-discover-card__title-row">
                    <MapPin size={13} className="explore-discover-card__pin" />
                    <h3 className="explore-discover-card__title">
                      <Link to={`/explore-mangalore/place/${card.slug}`}>{card.name}</Link>
                    </h3>
                  </div>
                  <p className="explore-discover-card__desc">{card.description}</p>
                  <Link
                    to={`/explore-mangalore/place/${card.slug}`}
                    className="explore-discover-card__arrow-btn"
                    aria-label={`View ${card.name} details`}
                  >
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── 05. TASTE OF MANGALORE (LOCAL FLAVOURS BANNER) ─────── */}
      <section className="explore-taste-sec" aria-label="Taste of Mangalore Local Food">
        <div className="explore-container">
          <div className="explore-taste-banner">
            {/* Left Big Appetizing Dish Image */}
            <div className="explore-taste-left">
              <img
                src={tasteOfMangaloreData.heroDish.image}
                alt={tasteOfMangaloreData.heroDish.name}
                className="explore-taste-hero-img"
                loading="lazy"
              />
            </div>

            {/* Middle Content */}
            <div className="explore-taste-mid">
              <div className="explore-taste-eyebrow">
                <span className="explore-taste-dash" aria-hidden="true" />
                <span>{tasteOfMangaloreData.eyebrow}</span>
                <span className="explore-taste-dash" aria-hidden="true" />
              </div>
              <h2 className="explore-taste-title">{tasteOfMangaloreData.title}</h2>
              <p className="explore-taste-desc">{tasteOfMangaloreData.description}</p>
              <Link
                to="/explore-mangalore/food"
                className="explore-taste-cta-btn"
              >
                <span>Explore Mangalorean Cuisine</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Right 4 Circular Dish Previews */}
            <div className="explore-taste-dishes">
              {tasteOfMangaloreData.signatureDishes.map((dish) => (
                <Link
                  key={dish.id}
                  to={`/explore-mangalore/food/${dish.id}`}
                  className="explore-taste-dish-item"
                >
                  <div className="explore-taste-dish-circle">
                    <img src={dish.image} alt={dish.name} className="explore-dish-img" loading="lazy" />
                  </div>
                  <span className="explore-taste-dish-name">{dish.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 05. VISITOR HELP CENTRE (12 FUNCTIONAL CARDS) ───────── */}
      <section className="explore-help-sec" id="visitor-help-centre" aria-label="Visitor Help Centre">
        <div className="explore-container">
          {/* Header */}
          <div className="explore-help-header">
            <div>
              <span className="explore-help-eyebrow">— VISITOR HELP CENTRE —</span>
              <h2 className="explore-help-title">Everything You Need for a Hassle-Free Visit</h2>
              <p className="explore-help-desc">
                Find useful transport, healthcare, education, shopping, banking and essential services across Mangaluru and Dakshina Kannada.
              </p>
            </div>
            <div className="explore-help-badge">
              <Sparkles size={14} />
              <span>Quick Access</span>
            </div>
          </div>

          {/* 12 Functional Icon-Led Cards Grid */}
          <div className="explore-help-grid">
            {visitorHelpServices.map((service) => {
              const Icon = iconMap[service.icon] || Info
              const targetUrl = `/explore-mangalore/services/${service.id}`
              return (
                <Link
                  key={service.id}
                  to={targetUrl}
                  className="explore-help-card"
                >
                  <div className="explore-help-card__icon-box">
                    <Icon size={24} />
                  </div>
                  <div className="explore-help-card__content">
                    <h3 className="explore-help-card__title">{service.title}</h3>
                    <p className="explore-help-card__subtitle">{service.subtitle}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 06. EXPLORE BY INTEREST (6 PHOTOGRAPHIC CARDS) ─────── */}
      <section className="explore-interest-sec" aria-label="Explore Mangalore by Interest">
        <div className="explore-container">
          <div className="explore-interest-header">
            <h2 className="explore-interest-title">Explore by Interest</h2>
            <Link
              to="/explore/directory"
              className="explore-interest-more-link"
            >
              <span>Explore More</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="explore-interest-grid">
            {exploreByInterestCards.map((card) => {
              const Icon = iconMap[card.icon] || Compass
              return (
                <Link
                  key={card.id}
                  to={`/explore-mangalore/interest/${card.id}`}
                  className="explore-interest-card"
                >
                  <div className="explore-interest-card__media">
                    <img src={card.image} alt={card.title} className="explore-interest-img" loading="lazy" />
                    <div className="explore-interest-overlay" />
                    <div className="explore-interest-content">
                      <div className="explore-interest-title-row">
                        <Icon size={16} className="explore-interest-icon" />
                        <h3 className="explore-interest-name">{card.title}</h3>
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 07. EVENTS, INTERACTIVE MAP & NEARBY DESTINATIONS ────── */}
      <section className="explore-trio-sec" aria-label="Events, Map and Nearby Destinations">
        <div className="explore-container explore-trio-grid">
          {/* Card 1: Upcoming Events & Festivals (Featured Festival Overlay) */}
          <div className="explore-trio-card explore-trio-card--events-hero">
            <img
              src={realDasaraKudroliImg}
              alt="Kudroli Temple illuminated during Mangalore Dasara celebrations"
              className="explore-events-hero-bg"
              loading="lazy"
            />
            <div className="explore-events-hero-overlay" />
            <div className="explore-events-hero-content">
              <div className="explore-events-hero-icon">
                <Calendar size={24} />
              </div>
              <h3 className="explore-events-hero-title">
                Upcoming<br />Events &amp; Festivals
              </h3>
              <p className="explore-events-hero-desc">
                Be part of Mangaluru&apos;s vibrant cultural celebrations and traditional events.
              </p>
              <Link to="/explore-mangalore/events" className="explore-events-gold-cta">
                <span>View All Events</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Card 2: Explore on Map (Real Interactive Map) */}
          <div className="explore-trio-card explore-trio-card--map-live">
            <div className="explore-trio-header">
              <MapPin size={20} className="explore-trio-icon" />
              <div>
                <h3 className="explore-trio-title-serif">Explore on Map</h3>
                <p className="explore-trio-sub">
                  Find attractions, services and key locations across Mangaluru and Dakshina Kannada.
                </p>
              </div>
            </div>

            <div className="explore-live-map-box">
              <iframe
                title="Mangaluru Interactive Google Map"
                src="https://maps.google.com/maps?q=Mangaluru%2C+Dakshina+Kannada%2C+Karnataka&t=&z=12&ie=UTF8&iwloc=&output=embed"
                className="explore-live-map-frame"
                style={{ border: 0, width: '100%', height: '100%' }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="explore-map-card-footer">
              <Link to="/explore-mangalore/map" className="explore-map-open-btn">
                <ExternalLink size={14} />
                <span>Open City Map</span>
              </Link>
            </div>
          </div>

          {/* Card 3: Nearby Destinations (2x2 Image Grid) */}
          <div className="explore-trio-card explore-trio-card--nearby-grid">
            <div className="explore-trio-header">
              <MapPin size={20} className="explore-trio-icon" />
              <div>
                <h3 className="explore-trio-title-serif">Nearby Destinations</h3>
                <p className="explore-trio-sub">
                  Plan short getaways from Mangaluru to popular places in and around the region.
                </p>
              </div>
            </div>

            <div className="explore-nearby-2x2">
              {nearbyCards.map((dest) => (
                <Link
                  key={dest.slug}
                  to={`/explore-mangalore/nearby-destinations/${dest.slug}`}
                  className="explore-nearby-photo-card"
                >
                  <img
                    src={dest.image}
                    alt={dest.alt}
                    className="explore-nearby-photo-img"
                    loading="lazy"
                  />
                  <div className="explore-nearby-photo-overlay" />
                  <div className="explore-nearby-photo-label">
                    <MapPin size={13} className="explore-nearby-pin" />
                    <div>
                      <strong>{dest.name}</strong>
                      <span>{dest.district}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="explore-trio-footer explore-trio-footer--center">
              <Link to="/explore-mangalore/nearby-destinations" className="explore-trio-link">
                <span>Explore Nearby Places</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 08. SUGGESTED MANGALORE ITINERARIES ────────────────── */}
      <section className="explore-itineraries-sec" id="itineraries-section" aria-label="Curated Travel Itineraries">
        <div className="explore-container">
          <div className="explore-sec-header">
            <div className="explore-sec-header__left">
              <div className="explore-eyebrow">
                <span className="explore-eyebrow__dash" aria-hidden="true" />
                <span>PLANNED FOR YOU</span>
              </div>
              <h2 className="explore-sec-title">Suggested Mangalore Itineraries</h2>
              <p className="explore-sec-subtitle">
                Carefully planned travel experiences connecting beaches, heritage, nature and coastal highlights.
              </p>
            </div>
            <Link to="/explore-mangalore/itineraries" className="explore-view-all-pill">
              <span>View All Itineraries</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="explore-itineraries-grid">
            {curatedItineraries.map((itin) => (
              <article key={itin.id} className="explore-itinerary-photo-card">
                <div className="explore-itin-media">
                  <img
                    src={itin.image}
                    alt={itin.imageAlt}
                    className="explore-itin-img"
                    loading="lazy"
                  />
                  <span className="explore-itin-duration-badge">
                    <Calendar size={12} />
                    <span>{itin.duration}</span>
                  </span>
                </div>
                <div className="explore-itin-body">
                  <h3 className="explore-itin-title">{itin.title}</h3>
                  <p className="explore-itin-desc">{itin.desc}</p>
                  <div className="explore-itin-stops">
                    {itin.stops.map((stop, sIdx) => (
                      <span key={sIdx} className="explore-itin-stop">
                        <MapPin size={12} className="explore-itin-stop-pin" />
                        <span>{stop}</span>
                      </span>
                    ))}
                  </div>
                  <div className="explore-itin-footer">
                    <Link to={itin.link} className="explore-itin-cta-btn">
                      <span>Explore Itinerary</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 09. COMMUNITY CONTRIBUTION SECTION ─────────────────── */}
      <section className="explore-contrib-sec" aria-label="Community Contribution">
        <div className="explore-container">
          <div className="explore-contrib-banner">
            <div className="explore-contrib-icon-box">
              <Users size={30} />
            </div>
            <div className="explore-contrib-content">
              <h2 className="explore-contrib-title">Built by Locals. Discovered by Everyone.</h2>
              <p className="explore-contrib-desc">
                Know a great place, useful update or something we missed? Share it with our community
                and help others explore Mangalore better.
              </p>
            </div>
            <div className="explore-contrib-actions">
              <Link
                to="/explore-mangalore/contribute?type=add"
                className="explore-contrib-btn explore-contrib-btn--gold"
              >
                <span>Add a Listing</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/explore-mangalore/contribute?type=update"
                className="explore-contrib-btn explore-contrib-btn--outline"
              >
                <Edit3 size={15} />
                <span>Suggest an Update</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. FINAL CONVERSION BANNER ────────────────────────── */}
      <section className="explore-cta-sec" aria-label="Plan Your Mangalore Trip">
        <div className="explore-container">
          <div className="explore-cta-card">
            <h2 className="explore-cta-title">Let Us Help You Explore Mangalore.</h2>
            <p className="explore-cta-desc">
              Discover the city with personalised sightseeing tours, local transportation and
              thoughtfully planned travel experiences.
            </p>
            <div className="explore-cta-btns">
              <button
                type="button"
                onClick={() => openPlanTripModal({ destination: 'Mangaluru City & Beaches' })}
                className="explore-cta-btn-gold"
              >
                <span>Plan Your Trip</span>
                <ArrowRight size={15} />
              </button>
              <Link to="/contact" className="explore-cta-btn-outline">
                <span>Contact Our Local Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. MODAL: VISITOR HELP CENTRE DRAWER ───────────────── */}
      {activeHelpService && (
        <div className="explore-modal-backdrop" onClick={() => setActiveHelpService(null)} role="dialog" aria-modal="true">
          <div className="explore-modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="explore-modal-sheet__header">
              <div>
                <span className="explore-modal-eyebrow">VISITOR ASSISTANCE DIRECTORY</span>
                <h3 className="explore-modal-title">{activeHelpService.title}</h3>
                <p className="explore-modal-subtitle">{activeHelpService.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveHelpService(null)}
                className="explore-modal-close"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="explore-modal-sheet__body">
              {/* Specialized view for City Bus Routes */}
              {activeHelpService.id === 'city-buses' ? (
                <div className="explore-bus-routes-table">
                  <div className="explore-bus-routes-header">
                    <span>Route</span>
                    <span>Origin → Destination</span>
                    <span>Key Stops</span>
                    <span>Frequency</span>
                    <span>Approx Fare</span>
                  </div>
                  {activeHelpService.details.map((b, i) => (
                    <div key={i} className="explore-bus-route-row">
                      <div className="explore-bus-badge">{b.routeNumber}</div>
                      <div className="explore-bus-dest">
                        <strong>{b.origin}</strong> → <strong>{b.destination}</strong>
                      </div>
                      <div className="explore-bus-via">{b.via}</div>
                      <div className="explore-bus-freq">{b.frequency}</div>
                      <div className="explore-bus-fare">{b.approxFare}</div>
                    </div>
                  ))}
                </div>
              ) : (
                /* General details list */
                <div className="explore-service-details-list">
                  {activeHelpService.details.map((item, idx) => (
                    <div key={idx} className="explore-service-detail-item">
                      <div className="explore-service-detail-head">
                        <h4 className="explore-service-item-title">{item.name || item.service}</h4>
                        {item.number && (
                          <a href={`tel:${item.number.split('/')[0].trim()}`} className="explore-call-pill">
                            <Phone size={13} />
                            <span>{item.number}</span>
                          </a>
                        )}
                        {item.contact && (
                          <a href={`tel:${item.contact.replace(/[^0-9+]/g, '')}`} className="explore-call-pill">
                            <Phone size={13} />
                            <span>{item.contact}</span>
                          </a>
                        )}
                      </div>

                      {item.location && (
                        <p className="explore-service-item-loc">
                          <MapPin size={13} /> {item.location || item.address}
                        </p>
                      )}

                      {item.timings && (
                        <p className="explore-service-item-time">
                          <Clock size={13} /> {item.timings}
                        </p>
                      )}

                      {item.note && <p className="explore-service-item-note">{item.note}</p>}
                      {item.highlights && <p className="explore-service-item-note">{item.highlights}</p>}
                      {item.specialties && <p className="explore-service-item-spec">Specialties: {item.specialties}</p>}

                      {item.transfers && (
                        <div className="explore-transfers-box">
                          <strong>Airport Transfers:</strong>
                          <ul>
                            {item.transfers.map((t, ti) => (
                              <li key={ti}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="explore-modal-sheet__footer">
              <button
                type="button"
                onClick={() => setActiveHelpService(null)}
                className="explore-modal-btn-close"
              >
                Close Directory
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 11. MODAL: FOOD DISH DETAILS ───────────────────────── */}
      {activeFoodDish && (
        <div className="explore-modal-backdrop" onClick={() => setActiveFoodDish(null)} role="dialog" aria-modal="true">
          <div className="explore-modal-card explore-food-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setActiveFoodDish(null)}
              className="explore-modal-close"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <div className="explore-food-modal__media">
              <img src={activeFoodDish.modalImage || activeFoodDish.image} alt={activeFoodDish.name} className="explore-food-modal__img" />
              <span className="explore-food-modal__badge">{activeFoodDish.type}</span>
            </div>
            <div className="explore-food-modal__body">
              <h3 className="explore-food-modal__title">{activeFoodDish.name}</h3>
              <p className="explore-food-modal__desc">{activeFoodDish.description}</p>

              {activeFoodDish.ingredients && (
                <div className="explore-food-modal__ingredients">
                  <span className="explore-food-modal__subhead">Key Ingredients:</span>
                  <p>{activeFoodDish.ingredients}</p>
                </div>
              )}

              {activeFoodDish.pairing && (
                <div className="explore-food-modal__pairing">
                  <span className="explore-food-modal__subhead">Best Paired With:</span>
                  <p>{activeFoodDish.pairing}</p>
                </div>
              )}

              <div className="explore-food-modal__places">
                <Utensils size={16} className="explore-food-places-icon" />
                <div>
                  <strong>Iconic Places to Try:</strong>
                  <p>{activeFoodDish.famousAt}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveFoodDish(null)
                  const el = document.getElementById('visitor-help-centre')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="explore-food-modal__btn"
              >
                <span>Find Restaurants in Directory</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 12. MODAL: INTERACTIVE CITY MAP ─────────────────────── */}
      {isMapModalOpen && (
        <div className="explore-modal-backdrop" onClick={() => setIsMapModalOpen(false)} role="dialog" aria-modal="true">
          <div className="explore-modal-sheet explore-map-modal" onClick={(e) => e.stopPropagation()}>
            <div className="explore-modal-sheet__header">
              <div>
                <span className="explore-modal-eyebrow">INTERACTIVE CITY DISCOVERY</span>
                <h3 className="explore-modal-title">Mangalore City Map</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMapModalOpen(false)}
                className="explore-modal-close"
                aria-label="Close map"
              >
                <X size={20} />
              </button>
            </div>

            {/* Filter Chips */}
            <div className="explore-map-filter-chips">
              {[
                { id: 'all', label: 'All Places' },
                { id: 'beaches', label: 'Beaches' },
                { id: 'religious', label: 'Spiritual' },
                { id: 'places', label: 'Landmarks' },
                { id: 'healthcare', label: 'Hospitals' },
                { id: 'shopping', label: 'Shopping' },
                { id: 'transport', label: 'Transport Hubs' },
              ].map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setActiveMapFilter(chip.id)}
                  className={`explore-map-chip ${activeMapFilter === chip.id ? 'explore-map-chip--active' : ''}`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Map Frame & Points List */}
            <div className="explore-map-modal__layout">
              <div className="explore-map-modal__frame">
                <iframe
                  title="Mangalore Interactive City Map View"
                  src={`https://maps.google.com/maps?q=${
                    selectedMapPin
                      ? encodeURIComponent(`${selectedMapPin.name}, Mangalore, Karnataka`)
                      : 'Mangalore%2C+Karnataka%2C+India'
                  }&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  className="explore-map-full-iframe"
                />
              </div>

              {/* Sidebar Points List */}
              <div className="explore-map-pins-list">
                <h4>Points of Interest ({filteredMapPins.length})</h4>
                {filteredMapPins.map((pin) => (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setSelectedMapPin(pin)}
                    className={`explore-map-pin-card ${selectedMapPin?.id === pin.id ? 'explore-map-pin-card--active' : ''}`}
                  >
                    <div className="explore-pin-title-row">
                      <MapPin size={14} className="explore-pin-icon" />
                      <strong>{pin.name}</strong>
                    </div>
                    <span className="explore-pin-cat">{pin.categoryLabel}</span>
                    <p className="explore-pin-addr">{pin.address}</p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(`${pin.name}, Mangalore`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="explore-pin-dir-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Get Directions</span>
                      <ExternalLink size={12} />
                    </a>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 13. MODAL: COMMUNITY CONTRIBUTION / ADD LISTING ────── */}
      {isContributionModalOpen && (
        <div
          className="explore-modal-backdrop"
          onClick={() => setIsContributionModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="explore-modal-sheet explore-contrib-modal" onClick={(e) => e.stopPropagation()}>
            <div className="explore-modal-sheet__header">
              <div>
                <span className="explore-modal-eyebrow">COMMUNITY EMPOWERED DIRECTORY</span>
                <h3 className="explore-modal-title">
                  {contributionType === 'add' ? 'Add a New Place or Listing' : 'Suggest an Update or Correction'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsContributionModalOpen(false)}
                className="explore-modal-close"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="explore-modal-sheet__body">
              {contributionSubmitted ? (
                <div className="explore-contrib-success">
                  <CheckCircle2 size={48} className="explore-contrib-check" />
                  <h4>Thank You for Your Contribution!</h4>
                  <div className="explore-contrib-ref-badge">Submission Reference: {submissionRef}</div>
                  <p>
                    Your recommendation for <strong>{contributionForm.placeName}</strong> has been
                    submitted to our editorial moderators. Once verified for accuracy, it will be
                    published to the public city directory.
                  </p>
                  <button type="button" onClick={handleResetContribution} className="explore-contrib-btn-done">
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContributionSubmit} className="explore-contrib-form">
                  <div className="explore-contrib-form-grid">
                    <div className="explore-form-field">
                      <label className="explore-form-label">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={contributionForm.name}
                        onChange={(e) => setContributionForm({ ...contributionForm, name: e.target.value })}
                        placeholder="e.g. Gautham Pai"
                        className="explore-form-input"
                      />
                    </div>

                    <div className="explore-form-field">
                      <label className="explore-form-label">Contact Mobile *</label>
                      <input
                        type="tel"
                        required
                        value={contributionForm.mobile}
                        onChange={(e) => setContributionForm({ ...contributionForm, mobile: e.target.value })}
                        placeholder="e.g. +91 98765 43210"
                        className="explore-form-input"
                      />
                    </div>

                    <div className="explore-form-field">
                      <label className="explore-form-label">Category *</label>
                      <select
                        value={contributionForm.category}
                        onChange={(e) => setContributionForm({ ...contributionForm, category: e.target.value })}
                        className="explore-form-select"
                      >
                        <option>Places to Visit</option>
                        <option>Beaches</option>
                        <option>Food & Dining</option>
                        <option>Temples & Churches</option>
                        <option>Shopping & Markets</option>
                        <option>Transport & Bus Routes</option>
                        <option>Healthcare & Clinics</option>
                        <option>Stay & Hotels</option>
                        <option>Other Facility</option>
                      </select>
                    </div>

                    <div className="explore-form-field">
                      <label className="explore-form-label">Place or Listing Name *</label>
                      <input
                        type="text"
                        required
                        value={contributionForm.placeName}
                        onChange={(e) => setContributionForm({ ...contributionForm, placeName: e.target.value })}
                        placeholder="e.g. Giri Manja's Seafood or Route 27"
                        className="explore-form-input"
                      />
                    </div>

                    <div className="explore-form-field">
                      <label className="explore-form-label">Locality / Area *</label>
                      <input
                        type="text"
                        value={contributionForm.locality}
                        onChange={(e) => setContributionForm({ ...contributionForm, locality: e.target.value })}
                        placeholder="e.g. Car Street, Hampankatta, or Kadri"
                        className="explore-form-input"
                      />
                    </div>

                    <div className="explore-form-field">
                      <label className="explore-form-label">Address or Directions</label>
                      <input
                        type="text"
                        value={contributionForm.address}
                        onChange={(e) => setContributionForm({ ...contributionForm, address: e.target.value })}
                        placeholder="Near landmark or Google Maps link"
                        className="explore-form-input"
                      />
                    </div>

                    <div className="explore-form-field explore-form-field--full">
                      <label className="explore-form-label">Description & Highlights *</label>
                      <textarea
                        rows={3}
                        required
                        value={contributionForm.description}
                        onChange={(e) => setContributionForm({ ...contributionForm, description: e.target.value })}
                        placeholder="Tell us what makes this place special, famous dishes or timings..."
                        className="explore-form-textarea"
                      />
                    </div>

                    <div className="explore-form-field explore-form-field--full">
                      <div className="explore-upload-box">
                        <Upload size={22} className="explore-upload-icon" />
                        <span>Upload photo (JPG, PNG up to 5MB)</span>
                        <input type="file" accept="image/*" className="explore-file-input" />
                      </div>
                    </div>
                  </div>

                  <div className="explore-form-footer">
                    <button type="submit" className="explore-form-submit-btn">
                      <span>Submit for Verification</span>
                      <ArrowRight size={15} />
                    </button>
                    <span className="explore-form-privacy-note">
                      Submissions are moderated before publishing to ensure verified directory accuracy.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── 14. GLOBAL SITE FOOTER ──────────────────────────── */}
      <SiteFooter />
    </div>
  )
}
