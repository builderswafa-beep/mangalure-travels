import { useState, useMemo, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Clock,
  Filter,
  X,
  ChevronDown,
  ChevronUp,
  Heart,
  ArrowRight,
  Phone,
  MessageCircle,
  HelpCircle,
  CheckCircle2,
  SlidersHorizontal,
  Compass,
  Bed,
  Car,
  Utensils,
  Eye,
  Scale,
  Sparkles,
  Mountain,
  Waves,
  Landmark,
  Palmtree,
  Church,
  Footprints,
  CalendarDays,
  LayoutGrid,
  Check,
  Send,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import {
  packagesData,
  packageCategories,
  availableDestinations,
  availableDurations,
  availableInclusions,
  availableTravelStyles,
  tourPackageFaqs,
  getAllPackages
} from '../data/packagesData'
import bekalFortImg from '../assets/bekal-fort.jpg'
import mangaloreLighthouseImg from '../assets/mangalore-lighthouse-bg.jpg'
import realPanamburImg from '../assets/real_panambur_beach.jpg'
import realKudroliImg from '../assets/real_kudroli_temple.jpg'
import realSultanBatteryImg from '../assets/real_sultan_battery.jpg'
import clockTowerImg from '../assets/mangalore-clock-tower-aerial.jpg'
import udupiMalpeImg from '../assets/nearby/udupi-malpe.webp'
import gokarnaOmBeachImg from '../assets/nearby/gokarna-om-beach.jpg'
import coorgRajasSeatImg from '../assets/nearby/coorg-rajas-seat-alt.webp'
import chikmagalurMullayanagiriImg from '../assets/nearby/chikmagalur-mullayanagiri.jpg'
import murudeshwarStatueImg from '../assets/nearby/murudeshwar-statue.webp'
import './PackagesPage.css'

// Icon map for dynamic category rendering
const categoryIcons = {
  LayoutGrid,
  Palmtree,
  Mountain,
  Landmark,
  Church,
  Users,
  Heart,
  Footprints,
  CalendarDays,
  Sparkles,
  Waves
}

export default function PackagesPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search])
  const urlDestination = searchParams.get('destination') || searchParams.get('dest') || ''

  // ── 01. ALL INVENTORY (INCLUDING RUNTIME ADMIN/LOCALSTORAGE PACKAGES) ──
  const allInventory = useMemo(() => getAllPackages(), [])

  // ── 02. SEARCH BAR STATES ──────────────────────────────────────────
  const [searchDestination, setSearchDestination] = useState(urlDestination || 'all')
  const [searchDate, setSearchDate] = useState('')
  const [searchTravellers, setSearchTravellers] = useState({ adults: 2, children: 0 })
  const [isTravellerDropdownOpen, setIsTravellerDropdownOpen] = useState(false)
  const [searchDuration, setSearchDuration] = useState('all')

  // ── 03. CATEGORY FILTER STATE ──────────────────────────────────────
  const [activeCategory, setActiveCategory] = useState('all')

  // ── 04. SIDEBAR FILTER STATES ──────────────────────────────────────
  const [selectedDestinations, setSelectedDestinations] = useState(urlDestination ? [urlDestination] : [])
  const [selectedDurations, setSelectedDurations] = useState([])
  const [maxBudget, setMaxBudget] = useState(10000)
  const [selectedInclusions, setSelectedInclusions] = useState([])
  const [selectedStyles, setSelectedStyles] = useState([])

  // Synchronize URL query changes dynamically
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const d = params.get('destination') || params.get('dest')
    if (d) {
      setSearchDestination(d)
      setSelectedDestinations([d])
    }
  }, [location.search])

  // Sidebar collapsible accordion state
  const [openFilterGroups, setOpenFilterGroups] = useState({
    destination: true,
    duration: true,
    budget: true,
    inclusions: true,
    style: true
  })

  // ── 05. SORTING STATE ──────────────────────────────────────────────
  const [sortBy, setSortBy] = useState('popular') // popular, price-asc, price-desc, duration-asc, duration-desc, rating

  // ── 06. WISHLIST STATE (SYNCHRONIZED WITH LOCALSTORAGE) ─────────────
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mt_wishlist_packages') || '[]')
    } catch {
      return []
    }
  })

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      try {
        localStorage.setItem('mt_wishlist_packages', JSON.stringify(next))
      } catch {}
      return next
    })
  }

  // ── 07. COMPARISON STATE (MAX 3 PACKAGES) ──────────────────────────
  const [compareList, setCompareList] = useState([])
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false)

  const toggleCompare = (pkg) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === pkg.id)
      if (exists) {
        return prev.filter((p) => p.id !== pkg.id)
      }
      if (prev.length >= 3) {
        alert('You can compare a maximum of 3 packages at a time.')
        return prev
      }
      return [...prev, pkg]
    })
  }

  const removeCompare = (id) => {
    setCompareList((prev) => prev.filter((p) => p.id !== id))
  }

  // ── 08. MODALS STATE (ENQUIRY & MOBILE FILTERS) ─────────────────────
  const [enquiryPackage, setEnquiryPackage] = useState(null)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false)
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    phone: '',
    email: '',
    dates: '',
    guests: '2 Guests',
    message: ''
  })
  const [enquirySubmitted, setEnquirySubmitted] = useState(false)

  // ── 09. TRIP PLANNER STATE (CUSTOMIZE YOUR PACKAGE) ─────────────────
  const [plannerStep, setPlannerStep] = useState(1)
  const [plannerSelectedDests, setPlannerSelectedDests] = useState(['Mangalore'])
  const [plannerDetails, setPlannerDetails] = useState({
    dates: '',
    days: 3,
    adults: 2,
    children: 0,
    pickup: 'Mangalore Airport (IXE)',
    budget: 'Comfort / Mid-Range (₹3,000 - ₹5,000/day)',
    hotelTier: '3-Star Premium Hotel',
    vehicleType: 'Private AC Sedan',
    name: '',
    phone: '',
    specialNotes: ''
  })
  const [plannerSubmitted, setPlannerSubmitted] = useState(false)
  const [plannerRef, setPlannerRef] = useState('')

  // ── 10. FAQ ACCORDION STATE ────────────────────────────────────────
  const [openFaq, setOpenFaq] = useState(0)

  // Scroll to top & set Page Title
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Mangalore Tour Packages & Custom Trips | MangaloreTravells'

    // If navigated with URL hash #customize-package
    if (location.hash === '#customize-package') {
      setTimeout(() => {
        const el = document.getElementById('customize-package')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 200)
    }
  }, [location.hash])

  // Click outside listener for traveller dropdown
  const travellerRef = useRef(null)
  useEffect(() => {
    function handleClickOutside(event) {
      if (travellerRef.current && !travellerRef.current.contains(event.target)) {
        setIsTravellerDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // ── 11. FILTERING & SORTING LOGIC ──────────────────────────────────
  const filteredPackages = useMemo(() => {
    let result = [...allInventory]

    // Top Search Bar Destination
    if (searchDestination !== 'all') {
      result = result.filter((pkg) =>
        pkg.destinationsList.some((d) => d.toLowerCase().includes(searchDestination.toLowerCase()))
      )
    }

    // Top Search Bar Duration
    if (searchDuration !== 'all') {
      result = result.filter((pkg) => pkg.durationGroup === searchDuration)
    }

    // Category Filter
    if (activeCategory !== 'all') {
      if (activeCategory === 'customized-tours') {
        result = result.filter((pkg) => pkg.isCustomizable)
      } else {
        result = result.filter(
          (pkg) => pkg.categories && pkg.categories.includes(activeCategory)
        )
      }
    }

    // Sidebar: Destinations Filter
    if (selectedDestinations.length > 0) {
      result = result.filter((pkg) =>
        selectedDestinations.some((sd) =>
          pkg.destinationsList.some((d) => d.toLowerCase() === sd.toLowerCase())
        )
      )
    }

    // Sidebar: Durations Filter
    if (selectedDurations.length > 0) {
      result = result.filter((pkg) => selectedDurations.includes(pkg.durationGroup))
    }

    // Sidebar: Budget Slider Filter
    result = result.filter((pkg) => pkg.price <= maxBudget)

    // Sidebar: Inclusions Filter
    if (selectedInclusions.length > 0) {
      result = result.filter((pkg) =>
        selectedInclusions.every((inc) => {
          if (inc === 'hotel') return pkg.inclusions.includes('Hotel Stay')
          if (inc === 'transport') return pkg.inclusions.includes('AC Transportation')
          if (inc === 'meals') return pkg.inclusions.some((i) => i.toLowerCase().includes('meal') || i.toLowerCase().includes('breakfast'))
          if (inc === 'sightseeing') return pkg.inclusions.includes('Sightseeing')
          if (inc === 'activity') return pkg.highlights.some((h) => h.toLowerCase().includes('sports') || h.toLowerCase().includes('trek'))
          return true
        })
      )
    }

    // Sidebar: Travel Style Filter
    if (selectedStyles.length > 0) {
      result = result.filter((pkg) =>
        selectedStyles.some((st) =>
          pkg.travelStyle.some((s) => s.toLowerCase().includes(st.toLowerCase()))
        )
      )
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'duration-asc') {
      result.sort((a, b) => a.durationDays - b.durationDays)
    } else if (sortBy === 'duration-desc') {
      result.sort((a, b) => b.durationDays - a.durationDays)
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating)
    } else {
      // Default: Most Popular / Featured first
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [
    allInventory,
    searchDestination,
    searchDuration,
    activeCategory,
    selectedDestinations,
    selectedDurations,
    maxBudget,
    selectedInclusions,
    selectedStyles,
    sortBy
  ])

  // Clear all filters
  const handleClearAllFilters = () => {
    setSearchDestination('all')
    setSearchDuration('all')
    setActiveCategory('all')
    setSelectedDestinations([])
    setSelectedDurations([])
    setMaxBudget(10000)
    setSelectedInclusions([])
    setSelectedStyles([])
  }

  // Active filter tags for the toolbar chips
  const activeFilterChips = useMemo(() => {
    const chips = []
    if (searchDestination !== 'all') {
      chips.push({ id: `dest-search-${searchDestination}`, label: `Destination: ${searchDestination}`, clear: () => setSearchDestination('all') })
    }
    if (activeCategory !== 'all') {
      const cat = packageCategories.find((c) => c.id === activeCategory)
      chips.push({ id: `cat-${activeCategory}`, label: `Category: ${cat?.label || activeCategory}`, clear: () => setActiveCategory('all') })
    }
    selectedDestinations.forEach((d) => {
      chips.push({ id: `dest-${d}`, label: d, clear: () => setSelectedDestinations((prev) => prev.filter((item) => item !== d)) })
    })
    selectedDurations.forEach((durId) => {
      const dur = availableDurations.find((d) => d.id === durId)
      chips.push({ id: `dur-${durId}`, label: dur?.label || durId, clear: () => setSelectedDurations((prev) => prev.filter((item) => item !== durId)) })
    })
    if (maxBudget < 10000) {
      chips.push({ id: 'budget', label: `Under ₹${maxBudget.toLocaleString('en-IN')}`, clear: () => setMaxBudget(10000) })
    }
    selectedInclusions.forEach((inc) => {
      const item = availableInclusions.find((i) => i.id === inc)
      chips.push({ id: `inc-${inc}`, label: item?.label || inc, clear: () => setSelectedInclusions((prev) => prev.filter((i) => i !== inc)) })
    })
    selectedStyles.forEach((st) => {
      const item = availableTravelStyles.find((s) => s.id === st)
      chips.push({ id: `style-${st}`, label: item?.label || st, clear: () => setSelectedStyles((prev) => prev.filter((s) => s !== st)) })
    })
    return chips
  }, [searchDestination, activeCategory, selectedDestinations, selectedDurations, maxBudget, selectedInclusions, selectedStyles])

  // Handle Enquiry Submission
  const handleEnquirySubmit = (e) => {
    e.preventDefault()
    if (!enquiryForm.name || !enquiryForm.phone) {
      alert('Please provide your name and phone number.')
      return
    }

    const submission = {
      id: 'MT-ENQ-' + Math.floor(100000 + Math.random() * 900000),
      packageTitle: enquiryPackage ? enquiryPackage.title : 'General Tour Enquiry',
      packageSlug: enquiryPackage ? enquiryPackage.slug : '',
      ...enquiryForm,
      submittedAt: new Date().toISOString()
    }

    try {
      const existing = JSON.parse(localStorage.getItem('mt_package_enquiries') || '[]')
      existing.unshift(submission)
      localStorage.setItem('mt_package_enquiries', JSON.stringify(existing.slice(0, 30)))
    } catch {}

    setEnquirySubmitted(true)
  }

  // Handle Trip Planner Submission
  const handlePlannerSubmit = (e) => {
    e.preventDefault()
    if (!plannerDetails.name || !plannerDetails.phone) {
      alert('Please provide your contact name and phone number.')
      return
    }

    const ref = 'MT-CUSTOM-' + Math.floor(100000 + Math.random() * 900000)
    const tripRequest = {
      id: ref,
      destinations: plannerSelectedDests,
      ...plannerDetails,
      status: 'Received - Travel Coordinator Assigned',
      submittedAt: new Date().toISOString()
    }

    try {
      const existing = JSON.parse(localStorage.getItem('mt_custom_trip_requests') || '[]')
      existing.unshift(tripRequest)
      localStorage.setItem('mt_custom_trip_requests', JSON.stringify(existing.slice(0, 30)))
    } catch {}

    setPlannerRef(ref)
    setPlannerSubmitted(true)
  }

  return (
    <div className="packages-page">
      {/* ── Fixed Navigation Bar ───────────────────────────────── */}
      <Navbar />

      {/* ── 01. CINEMATIC DESTINATION COLLAGE HERO ──────────────── */}
      <header className="pkg-hero" aria-label="Tour Packages in Mangalore & Beyond">
        <div className="pkg-hero__inner pkg-container">
          {/* Left Column: Heading & Editorial Copy */}
          <div className="pkg-hero__content">
            <div className="pkg-hero__eyebrow">
              <span className="pkg-hero__dash" aria-hidden="true" />
              <span>CURATED ITINERARIES & BESPOKE TRAVEL</span>
              <span className="pkg-hero__dash" aria-hidden="true" />
            </div>

            <h1 className="pkg-hero__title">
              Tour Packages in <br />
              <span className="pkg-hero__title-italic">Mangalore & Beyond</span>
            </h1>

            <p className="pkg-hero__desc">
              Discover affordable coastal holidays, scenic hill retreats, spiritual journeys and
              personalized travel experiences across Karnataka.
            </p>

            <div className="pkg-hero__experience-line">
              <span>Beaches</span>
              <span className="pkg-hero__dot" aria-hidden="true">•</span>
              <span>Temples</span>
              <span className="pkg-hero__dot" aria-hidden="true">•</span>
              <span>Heritage</span>
              <span className="pkg-hero__dot" aria-hidden="true">•</span>
              <span>Hills</span>
              <span className="pkg-hero__dot" aria-hidden="true">•</span>
              <span>Culture</span>
              <span className="pkg-hero__dot" aria-hidden="true">•</span>
              <span>Coastal Escapes</span>
            </div>
          </div>

          {/* Right Column: Editorial Multi-Photo Montage Collage */}
          <div className="pkg-hero__collage" aria-hidden="true">
            {/* Main Dominant Coastal Photo */}
            <div className="pkg-hero__collage-item pkg-hero__collage-item--main">
              <img
                src={mangaloreLighthouseImg}
                alt="Kaup and Mangalore coastal lighthouse with emerald sea"
                className="pkg-hero__img"
              />
              <div className="pkg-hero__collage-label">
                <MapPin size={11} />
                <span>Kaup Lighthouse</span>
              </div>
            </div>

            {/* Top Right: Kudroli Temple Gopuram */}
            <div className="pkg-hero__collage-item pkg-hero__collage-item--temple">
              <img
                src={realKudroliImg}
                alt="Kudroli Gokarnanatheshwara Temple grand Dravidian gopuram"
                className="pkg-hero__img"
              />
              <div className="pkg-hero__collage-label">
                <Landmark size={11} />
                <span>Kudroli Temple</span>
              </div>
            </div>

            {/* Mid Right: Sultan Battery Fort */}
            <div className="pkg-hero__collage-item pkg-hero__collage-item--fort">
              <img
                src={realSultanBatteryImg}
                alt="Historic coastal stone fortress overlooking Arabian Sea"
                className="pkg-hero__img"
              />
              <div className="pkg-hero__collage-label">
                <Compass size={11} />
                <span>Historic Fort</span>
              </div>
            </div>

            {/* Far Right: Mangalore Clock Tower */}
            <div className="pkg-hero__collage-item pkg-hero__collage-item--tower">
              <img
                src={clockTowerImg}
                alt="Mangalore City Clock Tower aerial view"
                className="pkg-hero__img"
              />
              <div className="pkg-hero__collage-label">
                <Clock size={11} />
                <span>Clock Tower</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── 02. INTERACTIVE PACKAGE SEARCH BAR (FLOATING STRIP) ─── */}
      <section className="pkg-search-section" aria-label="Quick Package Finder">
        <div className="pkg-container">
          <div className="pkg-search-card" role="search">
            {/* Field 1: Destination */}
            <div className="pkg-search-field">
              <div className="pkg-search-field__icon">
                <MapPin size={18} />
              </div>
              <div className="pkg-search-field__content">
                <label htmlFor="search-dest" className="pkg-search-field__label">Destination</label>
                <select
                  id="search-dest"
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                  className="pkg-search-field__select"
                >
                  <option value="all">Choose destination</option>
                  {availableDestinations.map((d) => (
                    <option key={d.name} value={d.name}>{d.name} ({d.count})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pkg-search-divider" aria-hidden="true" />

            {/* Field 2: Travel Dates */}
            <div className="pkg-search-field">
              <div className="pkg-search-field__icon">
                <Calendar size={18} />
              </div>
              <div className="pkg-search-field__content">
                <label htmlFor="search-date" className="pkg-search-field__label">Travel Dates</label>
                <input
                  id="search-date"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                  className="pkg-search-field__input"
                />
              </div>
            </div>

            <div className="pkg-search-divider" aria-hidden="true" />

            {/* Field 3: Travellers Dropdown */}
            <div className="pkg-search-field pkg-search-field--travellers" ref={travellerRef}>
              <div className="pkg-search-field__icon">
                <Users size={18} />
              </div>
              <div
                className="pkg-search-field__content"
                onClick={() => setIsTravellerDropdownOpen((prev) => !prev)}
                role="button"
                tabIndex={0}
              >
                <span className="pkg-search-field__label">Travellers</span>
                <span className="pkg-search-field__value">
                  {searchTravellers.adults} Adults{searchTravellers.children > 0 ? `, ${searchTravellers.children} Kids` : ''}
                </span>
              </div>

              {/* Popup controls */}
              {isTravellerDropdownOpen && (
                <div className="pkg-traveller-popup">
                  <div className="pkg-traveller-row">
                    <div>
                      <strong>Adults</strong>
                      <span>Age 12+</span>
                    </div>
                    <div className="pkg-counter-ctrl">
                      <button
                        type="button"
                        onClick={() => setSearchTravellers((prev) => ({ ...prev, adults: Math.max(1, prev.adults - 1) }))}
                      >
                        -
                      </button>
                      <span>{searchTravellers.adults}</span>
                      <button
                        type="button"
                        onClick={() => setSearchTravellers((prev) => ({ ...prev, adults: Math.min(15, prev.adults + 1) }))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="pkg-traveller-row">
                    <div>
                      <strong>Children</strong>
                      <span>Ages 3-11</span>
                    </div>
                    <div className="pkg-counter-ctrl">
                      <button
                        type="button"
                        onClick={() => setSearchTravellers((prev) => ({ ...prev, children: Math.max(0, prev.children - 1) }))}
                      >
                        -
                      </button>
                      <span>{searchTravellers.children}</span>
                      <button
                        type="button"
                        onClick={() => setSearchTravellers((prev) => ({ ...prev, children: Math.min(10, prev.children + 1) }))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsTravellerDropdownOpen(false)}
                    className="pkg-traveller-apply-btn"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>

            <div className="pkg-search-divider" aria-hidden="true" />

            {/* Field 4: Duration */}
            <div className="pkg-search-field">
              <div className="pkg-search-field__icon">
                <Clock size={18} />
              </div>
              <div className="pkg-search-field__content">
                <label htmlFor="search-duration" className="pkg-search-field__label">Duration</label>
                <select
                  id="search-duration"
                  value={searchDuration}
                  onChange={(e) => setSearchDuration(e.target.value)}
                  className="pkg-search-field__select"
                >
                  <option value="all">Any duration</option>
                  <option value="1-day">1 Day</option>
                  <option value="2-days">2 Days / 1 Night</option>
                  <option value="3-days">3 Days / 2 Nights</option>
                  <option value="4-days-plus">4 Days & Above</option>
                </select>
              </div>
            </div>

            {/* Action Button */}
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('packages-results-section')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="pkg-search-btn"
              aria-label="Search Packages"
            >
              <span>Search Packages</span>
              <Search size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ── 03. HORIZONTAL TRAVEL CATEGORY NAVIGATION STRIP ────── */}
      <section className="pkg-categories-sec" aria-label="Package Categories">
        <div className="pkg-container">
          <div className="pkg-categories-strip" role="tablist">
            {packageCategories.map((cat) => {
              const Icon = categoryIcons[cat.icon] || Sparkles
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat.id)
                    const el = document.getElementById('packages-results-section')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className={`pkg-cat-pill ${isActive ? 'pkg-cat-pill--active' : ''}`}
                >
                  <Icon size={16} className="pkg-cat-pill__icon" />
                  <span className="pkg-cat-pill__label">{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 04. MAIN PACKAGE DISCOVERY SECTION (TWO COLUMNS) ───── */}
      <section className="pkg-main-section" id="packages-results-section" aria-label="Available Tour Packages">
        <div className="pkg-container pkg-main-layout">
          {/* ── LEFT SIDEBAR: FILTERS ───────────────────────────── */}
          <aside className="pkg-sidebar" aria-label="Filter Tour Packages">
            <div className="pkg-sidebar-card">
              <div className="pkg-sidebar-header">
                <div className="pkg-sidebar-title-row">
                  <Filter size={18} className="pkg-sidebar-icon" />
                  <h3 className="pkg-sidebar-title">Filter Packages</h3>
                </div>
                {activeFilterChips.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAllFilters}
                    className="pkg-sidebar-clear-btn"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Filter Group 1: Destination */}
              <div className="pkg-filter-group">
                <button
                  type="button"
                  onClick={() => setOpenFilterGroups((p) => ({ ...p, destination: !p.destination }))}
                  className="pkg-filter-group-header"
                >
                  <span>Destination</span>
                  {openFilterGroups.destination ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {openFilterGroups.destination && (
                  <div className="pkg-filter-options-list">
                    {availableDestinations.map((d) => {
                      const isChecked = selectedDestinations.includes(d.name)
                      return (
                        <label key={d.name} className="pkg-checkbox-label">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedDestinations((prev) => [...prev, d.name])
                              } else {
                                setSelectedDestinations((prev) => prev.filter((item) => item !== d.name))
                              }
                            }}
                            className="pkg-checkbox-input"
                          />
                          <span className="pkg-checkbox-custom" />
                          <span className="pkg-checkbox-text">{d.name}</span>
                          <span className="pkg-checkbox-count">({d.count})</span>
                        </label>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Filter Group 2: Duration */}
              <div className="pkg-filter-group">
                <button
                  type="button"
                  onClick={() => setOpenFilterGroups((p) => ({ ...p, duration: !p.duration }))}
                  className="pkg-filter-group-header"
                >
                  <span>Duration</span>
                  {openFilterGroups.duration ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {openFilterGroups.duration && (
                  <div className="pkg-filter-options-list">
                    {availableDurations.map((dur) => {
                      const isChecked = selectedDurations.includes(dur.id)
                      return (
                        <label key={dur.id} className="pkg-checkbox-label">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedDurations((prev) => [...prev, dur.id])
                              } else {
                                setSelectedDurations((prev) => prev.filter((item) => item !== dur.id))
                              }
                            }}
                            className="pkg-checkbox-input"
                          />
                          <span className="pkg-checkbox-custom" />
                          <span className="pkg-checkbox-text">{dur.label}</span>
                          <span className="pkg-checkbox-count">({dur.count})</span>
                        </label>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Filter Group 3: Budget Range Slider */}
              <div className="pkg-filter-group">
                <button
                  type="button"
                  onClick={() => setOpenFilterGroups((p) => ({ ...p, budget: !p.budget }))}
                  className="pkg-filter-group-header"
                >
                  <span>Budget (Per Person)</span>
                  {openFilterGroups.budget ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {openFilterGroups.budget && (
                  <div className="pkg-budget-range-box">
                    <input
                      type="range"
                      min="999"
                      max="10000"
                      step="250"
                      value={maxBudget}
                      onChange={(e) => setMaxBudget(Number(e.target.value))}
                      className="pkg-range-slider"
                      aria-label="Filter packages by maximum price"
                    />
                    <div className="pkg-budget-labels">
                      <span>₹999</span>
                      <strong>Up to ₹{maxBudget.toLocaleString('en-IN')}{maxBudget >= 10000 ? '+' : ''}</strong>
                      <span>₹10,000+</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Filter Group 4: Inclusions */}
              <div className="pkg-filter-group">
                <button
                  type="button"
                  onClick={() => setOpenFilterGroups((p) => ({ ...p, inclusions: !p.inclusions }))}
                  className="pkg-filter-group-header"
                >
                  <span>Inclusions</span>
                  {openFilterGroups.inclusions ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {openFilterGroups.inclusions && (
                  <div className="pkg-filter-options-list">
                    {availableInclusions.map((inc) => {
                      const isChecked = selectedInclusions.includes(inc.id)
                      return (
                        <label key={inc.id} className="pkg-checkbox-label">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedInclusions((prev) => [...prev, inc.id])
                              } else {
                                setSelectedInclusions((prev) => prev.filter((item) => item !== inc.id))
                              }
                            }}
                            className="pkg-checkbox-input"
                          />
                          <span className="pkg-checkbox-custom" />
                          <span className="pkg-checkbox-text">{inc.label}</span>
                        </label>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Filter Group 5: Travel Style */}
              <div className="pkg-filter-group">
                <button
                  type="button"
                  onClick={() => setOpenFilterGroups((p) => ({ ...p, style: !p.style }))}
                  className="pkg-filter-group-header"
                >
                  <span>Travel Style</span>
                  {openFilterGroups.style ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {openFilterGroups.style && (
                  <div className="pkg-filter-options-list">
                    {availableTravelStyles.map((st) => {
                      const isChecked = selectedStyles.includes(st.id)
                      return (
                        <label key={st.id} className="pkg-checkbox-label">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedStyles((prev) => [...prev, st.id])
                              } else {
                                setSelectedStyles((prev) => prev.filter((item) => item !== st.id))
                              }
                            }}
                            className="pkg-checkbox-input"
                          />
                          <span className="pkg-checkbox-custom" />
                          <span className="pkg-checkbox-text">{st.label}</span>
                        </label>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Apply Filters Button */}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('packages-results-section')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="pkg-sidebar-apply-btn"
              >
                Apply Filters
              </button>
            </div>
          </aside>

          {/* ── RIGHT COLUMN: TOOLBAR & PACKAGES GRID ───────────── */}
          <main className="pkg-content-area">
            {/* Results Toolbar */}
            <div className="pkg-results-toolbar">
              <div>
                <h2 className="pkg-results-heading">Our Tour Packages</h2>
                <p className="pkg-results-subheading">
                  Explore our most popular and best-value packages in and around Mangalore.
                </p>
              </div>

              <div className="pkg-toolbar-actions">
                <span className="pkg-count-badge">
                  <strong>{filteredPackages.length}</strong> Packages Found
                </span>

                {/* Mobile Filter Button */}
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="pkg-mobile-filter-trigger"
                >
                  <SlidersHorizontal size={16} />
                  <span>Filters</span>
                </button>

                {/* Sort Dropdown */}
                <div className="pkg-sort-wrapper">
                  <label htmlFor="pkg-sort-select" className="pkg-sort-label">Sort by:</label>
                  <select
                    id="pkg-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="pkg-sort-select"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="duration-asc">Shortest Duration</option>
                    <option value="duration-desc">Longest Duration</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Filter Chips Strip */}
            {activeFilterChips.length > 0 && (
              <div className="pkg-active-chips-strip">
                <span className="pkg-active-chips-label">Active Filters:</span>
                <div className="pkg-chips-list">
                  {activeFilterChips.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={chip.clear}
                      className="pkg-filter-chip"
                      aria-label={`Remove filter: ${chip.label}`}
                    >
                      <span>{chip.label}</span>
                      <X size={12} />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleClearAllFilters}
                    className="pkg-clear-all-chip"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}

            {/* Packages Grid */}
            {filteredPackages.length > 0 ? (
              <div className="pkg-grid">
                {filteredPackages.map((pkg) => {
                  const isWishlisted = wishlist.includes(pkg.id)
                  const isCompared = compareList.some((p) => p.id === pkg.id)

                  return (
                    <article
                      key={pkg.id}
                      className="pkg-card"
                      style={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/packages/${pkg.slug}`)}
                    >
                      {/* Media Header */}
                      <div className="pkg-card__media">
                        <img
                          src={pkg.image}
                          alt={pkg.title}
                          className="pkg-card__img"
                          loading="lazy"
                        />
                        <span className="pkg-card__badge">{pkg.badge}</span>

                        {/* Wishlist Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleWishlist(pkg.id)
                          }}
                          className={`pkg-card__wishlist-btn ${isWishlisted ? 'pkg-card__wishlist-btn--active' : ''}`}
                          aria-label={isWishlisted ? `Remove ${pkg.title} from wishlist` : `Save ${pkg.title} to wishlist`}
                        >
                          <Heart size={16} fill={isWishlisted ? '#E74C3C' : 'none'} color={isWishlisted ? '#E74C3C' : '#FFFFFF'} />
                        </button>
                      </div>

                      {/* Card Content Body */}
                      <div className="pkg-card__body">
                        <h3 className="pkg-card__title">
                          <Link to={`/packages/${pkg.slug}`}>{pkg.title}</Link>
                        </h3>

                        {/* Meta Row */}
                        <div className="pkg-card__meta-row">
                          <span className="pkg-card__meta-item">
                            <Clock size={14} />
                            <span>{pkg.duration}</span>
                          </span>
                          <span className="pkg-card__meta-sep">•</span>
                          <span className="pkg-card__meta-item">
                            <MapPin size={14} />
                            <span>{pkg.destination}</span>
                          </span>
                        </div>

                        {/* Short Description */}
                        <p className="pkg-card__desc">{pkg.description}</p>

                        {/* Key Inclusions Strip (4 Icons) */}
                        <div className="pkg-card__inclusions-strip">
                          <div className="pkg-inclusion-item" title="Hotel Stay Included">
                            <Bed size={15} />
                            <span>Stay</span>
                          </div>
                          <div className="pkg-inclusion-item" title="Chauffeur Transport Included">
                            <Car size={15} />
                            <span>Transfers</span>
                          </div>
                          <div className="pkg-inclusion-item" title="Complimentary Breakfast / Meals Included">
                            <Utensils size={15} />
                            <span>Meals</span>
                          </div>
                          <div className="pkg-inclusion-item" title="Guided Sightseeing Included">
                            <Compass size={15} />
                            <span>Sightseeing</span>
                          </div>
                        </div>

                        {/* Pricing Line */}
                        <div className="pkg-card__price-row">
                          <div className="pkg-card__price-box">
                            <span className="pkg-card__from-label">From</span>
                            <span className="pkg-card__price">₹{pkg.price.toLocaleString('en-IN')}</span>
                            <span className="pkg-card__unit">{pkg.pricingUnit}</span>
                            {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                              <span className="pkg-card__original-price">₹{pkg.originalPrice.toLocaleString('en-IN')}</span>
                            )}
                          </div>

                          {/* Compare Checkbox */}
                          <label
                            className="pkg-card__compare-toggle"
                            title="Add to side-by-side comparison"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <input
                              type="checkbox"
                              checked={isCompared}
                              onChange={() => toggleCompare(pkg)}
                            />
                            <span className="pkg-card__compare-label">Compare</span>
                          </label>
                        </div>

                        {/* Action Buttons Row */}
                        <div className="pkg-card__actions">
                          <Link
                            to={`/packages/${pkg.slug}`}
                            className="pkg-card__btn-view"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>View Package</span>
                            <ArrowRight size={14} />
                          </Link>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              setEnquiryPackage(pkg)
                              setEnquirySubmitted(false)
                            }}
                            className="pkg-card__btn-enquire"
                          >
                            Enquire
                          </button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            ) : (
              /* Helpful Empty State */
              <div className="pkg-empty-state">
                <Compass size={48} className="pkg-empty-icon" />
                <h3 className="pkg-empty-title">No Matching Packages Found</h3>
                <p className="pkg-empty-desc">
                  We couldn't find any packages matching your exact filter combination.
                  You can clear your filters or request a bespoke custom itinerary designed around your schedule.
                </p>
                <div className="pkg-empty-actions">
                  <button
                    type="button"
                    onClick={handleClearAllFilters}
                    className="pkg-empty-btn-clear"
                  >
                    <RefreshCw size={14} />
                    <span>Clear All Filters</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('customize-package')
                      if (el) el.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="pkg-empty-btn-custom"
                  >
                    <span>Design a Custom Itinerary</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </section>

      {/* ── 05. FLOATING COMPARISON BAR (WHEN 1-3 PACKAGES SELECTED) */}
      {compareList.length > 0 && (
        <div className="pkg-compare-bar" role="region" aria-label="Package Comparison Tray">
          <div className="pkg-container pkg-compare-bar__inner">
            <div className="pkg-compare-bar__title-box">
              <Scale size={18} className="pkg-compare-bar__icon" />
              <span>Compare Packages ({compareList.length} Selected)</span>
            </div>

            <div className="pkg-compare-bar__items">
              {compareList.map((pkg) => (
                <div key={pkg.id} className="pkg-compare-chip">
                  <img src={pkg.image} alt={pkg.title} className="pkg-compare-chip__thumb" />
                  <span className="pkg-compare-chip__name">{pkg.title}</span>
                  <button
                    type="button"
                    onClick={() => removeCompare(pkg.id)}
                    className="pkg-compare-chip__remove"
                    aria-label={`Remove ${pkg.title} from comparison`}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>

            <div className="pkg-compare-bar__actions">
              <button
                type="button"
                onClick={() => setIsCompareModalOpen(true)}
                className="pkg-compare-bar__btn-compare"
              >
                <span>Compare Now</span>
                <ArrowRight size={14} />
              </button>

              <button
                type="button"
                onClick={() => setCompareList([])}
                className="pkg-compare-bar__btn-clear"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 06. PERSONALIZED TRAVEL ASSISTANCE STRIP ────────────── */}
      <section className="pkg-assistance-sec" aria-label="Personalized Travel Assistance">
        <div className="pkg-container">
          <div className="pkg-assistance-card">
            <div className="pkg-assistance-left">
              <div className="pkg-assistance-headphone-box">
                <Phone size={24} />
              </div>
              <div>
                <span className="pkg-assistance-eyebrow">NEED HELP CHOOSING?</span>
                <h3 className="pkg-assistance-title">Get Personalized Travel Assistance</h3>
                <p className="pkg-assistance-desc">
                  Talk to our local travel experts for the best package, exclusive deals and custom plans.
                </p>
              </div>
            </div>

            <div className="pkg-assistance-right">
              {/* Call Us Link */}
              <a href="tel:+918242497890" className="pkg-assist-contact-pill">
                <Phone size={16} />
                <div>
                  <span className="pkg-assist-sub">Call Us</span>
                  <strong className="pkg-assist-main">+91 824 249 7890</strong>
                </div>
              </a>

              {/* Request Callback Trigger */}
              <button
                type="button"
                onClick={() => setIsCallbackModalOpen(true)}
                className="pkg-assist-contact-pill pkg-assist-contact-pill--btn"
              >
                <Clock size={16} />
                <div>
                  <span className="pkg-assist-sub">Request a Callback</span>
                  <strong className="pkg-assist-main">We'll call you at your convenience</strong>
                </div>
              </button>

              {/* Talk to an Expert Gold Button */}
              <button
                type="button"
                onClick={() => setIsCallbackModalOpen(true)}
                className="pkg-assist-btn-expert"
              >
                <span>Talk to an Expert</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 07. CUSTOMIZE YOUR PACKAGE (TWO-COLUMN SECTION) ────── */}
      <section className="pkg-customize-sec" id="customize-package" aria-label="Customize Your Tour Package">
        <div className="pkg-container pkg-customize-layout">
          {/* Left Column: Heading & Editorial Copy */}
          <div className="pkg-customize-intro">
            <span className="pkg-customize-eyebrow">CUSTOMIZE YOUR PACKAGE</span>
            <h2 className="pkg-customize-heading">Plan Your Perfect Trip</h2>
            <p className="pkg-customize-desc">
              Build your own itinerary, choose destinations, duration, hotels, and experiences —
              our local travel coordinators will take care of every detail.
            </p>

            <div className="pkg-customize-usps">
              <div className="pkg-usp-item">
                <CheckCircle2 size={18} className="pkg-usp-icon" />
                <span>100% Flexible Timings & Custom Stops</span>
              </div>
              <div className="pkg-usp-item">
                <CheckCircle2 size={18} className="pkg-usp-icon" />
                <span>Private Chauffeur-Driven AC Vehicles</span>
              </div>
              <div className="pkg-usp-item">
                <CheckCircle2 size={18} className="pkg-usp-icon" />
                <span>Transparent Quotes with Zero Hidden Charges</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Multi-Step Planner Wizard */}
          <div className="pkg-planner-box">
            {/* Step Indicators */}
            <div className="pkg-planner-stepper" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={plannerStep === 1}
                onClick={() => setPlannerStep(1)}
                className={`pkg-step-btn ${plannerStep === 1 ? 'pkg-step-btn--active' : plannerStep > 1 ? 'pkg-step-btn--done' : ''}`}
              >
                <span className="pkg-step-num">1</span>
                <span>Choose Destinations</span>
              </button>
              <span className="pkg-step-line" aria-hidden="true" />
              <button
                type="button"
                role="tab"
                aria-selected={plannerStep === 2}
                onClick={() => setPlannerStep(2)}
                className={`pkg-step-btn ${plannerStep === 2 ? 'pkg-step-btn--active' : plannerStep > 2 ? 'pkg-step-btn--done' : ''}`}
              >
                <span className="pkg-step-num">2</span>
                <span>Travel Details</span>
              </button>
              <span className="pkg-step-line" aria-hidden="true" />
              <button
                type="button"
                role="tab"
                aria-selected={plannerStep === 3}
                onClick={() => setPlannerStep(3)}
                className={`pkg-step-btn ${plannerStep === 3 ? 'pkg-step-btn--active' : ''}`}
              >
                <span className="pkg-step-num">3</span>
                <span>Preferences</span>
              </button>
            </div>

            {/* Step 1: Destination Selection */}
            {plannerStep === 1 && (
              <div className="pkg-step-panel">
                <p className="pkg-step-subtitle">Select one or more destinations to include in your trip:</p>
                <div className="pkg-dest-select-grid">
                  {[
                    { name: 'Mangalore', img: realPanamburImg },
                    { name: 'Udupi', img: udupiMalpeImg },
                    { name: 'Gokarna', img: gokarnaOmBeachImg },
                    { name: 'Coorg', img: coorgRajasSeatImg },
                    { name: 'Chikmagalur', img: chikmagalurMullayanagiriImg },
                    { name: 'Murudeshwar', img: murudeshwarStatueImg },
                  ].map((dest) => {
                    const isSelected = plannerSelectedDests.includes(dest.name)
                    return (
                      <div
                        key={dest.name}
                        onClick={() => {
                          setPlannerSelectedDests((prev) =>
                            prev.includes(dest.name)
                              ? prev.length > 1 ? prev.filter((d) => d !== dest.name) : prev
                              : [...prev, dest.name]
                          )
                        }}
                        className={`pkg-dest-card ${isSelected ? 'pkg-dest-card--selected' : ''}`}
                        role="checkbox"
                        aria-checked={isSelected}
                        tabIndex={0}
                      >
                        <img src={dest.img} alt={dest.name} className="pkg-dest-card__img" />
                        <div className="pkg-dest-card__overlay" />
                        <div className="pkg-dest-card__info">
                          <span className="pkg-dest-card__name">{dest.name}</span>
                          <span className={`pkg-dest-card__check ${isSelected ? 'pkg-dest-card__check--active' : ''}`}>
                            <Check size={12} />
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="pkg-step-actions">
                  <button
                    type="button"
                    onClick={() => setPlannerStep(2)}
                    className="pkg-step-btn-next"
                  >
                    <span>Continue to Travel Details</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Travel Details */}
            {plannerStep === 2 && (
              <div className="pkg-step-panel">
                <div className="pkg-planner-form-grid">
                  <div className="pkg-form-field">
                    <label>Approx Travel Date</label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={plannerDetails.dates}
                      onChange={(e) => setPlannerDetails({ ...plannerDetails, dates: e.target.value })}
                    />
                  </div>

                  <div className="pkg-form-field">
                    <label>Trip Duration (Days)</label>
                    <select
                      value={plannerDetails.days}
                      onChange={(e) => setPlannerDetails({ ...plannerDetails, days: Number(e.target.value) })}
                    >
                      <option value={1}>1 Day (Express Tour)</option>
                      <option value={2}>2 Days / 1 Night</option>
                      <option value={3}>3 Days / 2 Nights</option>
                      <option value={4}>4 Days / 3 Nights</option>
                      <option value={5}>5 Days / 4 Nights</option>
                      <option value={6}>6+ Days (Grand Circuit)</option>
                    </select>
                  </div>

                  <div className="pkg-form-field">
                    <label>Adults (12+ Yrs)</label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={plannerDetails.adults}
                      onChange={(e) => setPlannerDetails({ ...plannerDetails, adults: Number(e.target.value) })}
                    />
                  </div>

                  <div className="pkg-form-field">
                    <label>Children (Under 12 Yrs)</label>
                    <input
                      type="number"
                      min="0"
                      max="15"
                      value={plannerDetails.children}
                      onChange={(e) => setPlannerDetails({ ...plannerDetails, children: Number(e.target.value) })}
                    />
                  </div>

                  <div className="pkg-form-field pkg-form-field--full">
                    <label>Pickup & Drop-off Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Mangalore Airport / Central Railway / Hotel"
                      value={plannerDetails.pickup}
                      onChange={(e) => setPlannerDetails({ ...plannerDetails, pickup: e.target.value })}
                    />
                  </div>
                </div>

                <div className="pkg-step-actions">
                  <button
                    type="button"
                    onClick={() => setPlannerStep(1)}
                    className="pkg-step-btn-back"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlannerStep(3)}
                    className="pkg-step-btn-next"
                  >
                    <span>Continue to Preferences</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Preferences & Contact */}
            {plannerStep === 3 && (
              <div className="pkg-step-panel">
                {plannerSubmitted ? (
                  <div className="pkg-planner-success">
                    <CheckCircle2 size={44} className="pkg-planner-success__icon" />
                    <h3 className="pkg-planner-success__title">Trip Request Received!</h3>
                    <div className="pkg-planner-ref-badge">Tracking Ref: {plannerRef}</div>
                    <p className="pkg-planner-success__desc">
                      Thank you, {plannerDetails.name}! Our senior Karnataka travel coordinator will
                      curate a custom itinerary for <strong>{plannerSelectedDests.join(', ')}</strong> and
                      call/WhatsApp you at <strong>{plannerDetails.phone}</strong> within 30 minutes with confirmed pricing.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPlannerSubmitted(false)
                        setPlannerStep(1)
                      }}
                      className="pkg-planner-btn-done"
                    >
                      Plan Another Journey
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePlannerSubmit}>
                    <div className="pkg-planner-form-grid">
                      <div className="pkg-form-field">
                        <label>Hotel Category Preference</label>
                        <select
                          value={plannerDetails.hotelTier}
                          onChange={(e) => setPlannerDetails({ ...plannerDetails, hotelTier: e.target.value })}
                        >
                          <option>Budget Comfortable AC (₹1,500 - ₹2,500/night)</option>
                          <option>3-Star Premium Hotel</option>
                          <option>Boutique Coffee Estate Homestay</option>
                          <option>4-Star / 5-Star Luxury Resort</option>
                        </select>
                      </div>

                      <div className="pkg-form-field">
                        <label>Preferred Vehicle</label>
                        <select
                          value={plannerDetails.vehicleType}
                          onChange={(e) => setPlannerDetails({ ...plannerDetails, vehicleType: e.target.value })}
                        >
                          <option>Private AC Sedan (Dzire / Etios - 1-3 Pax)</option>
                          <option>Private AC Ertiga (3-5 Pax)</option>
                          <option>Private AC Innova Crysta (5-6 Pax)</option>
                          <option>AC Tempo Traveller (12-16 Pax)</option>
                        </select>
                      </div>

                      <div className="pkg-form-field">
                        <label>Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ramesh Hegde"
                          value={plannerDetails.name}
                          onChange={(e) => setPlannerDetails({ ...plannerDetails, name: e.target.value })}
                        />
                      </div>

                      <div className="pkg-form-field">
                        <label>Mobile Number (for Quote & WhatsApp) *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={plannerDetails.phone}
                          onChange={(e) => setPlannerDetails({ ...plannerDetails, phone: e.target.value })}
                        />
                      </div>

                      <div className="pkg-form-field pkg-form-field--full">
                        <label>Any Special Interests or Requirements</label>
                        <textarea
                          rows={2}
                          placeholder="e.g. Traveling with elderly parents, need ground floor rooms, interested in water sports or temple sevas..."
                          value={plannerDetails.specialNotes}
                          onChange={(e) => setPlannerDetails({ ...plannerDetails, specialNotes: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="pkg-step-actions">
                      <button
                        type="button"
                        onClick={() => setPlannerStep(2)}
                        className="pkg-step-btn-back"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="pkg-step-btn-submit"
                      >
                        <Send size={15} />
                        <span>Create My Trip Request</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 08. HOW BOOKING WORKS (4-STEP STRIP) ───────────────── */}
      <section className="pkg-how-it-works-sec" aria-label="How Booking Works">
        <div className="pkg-container">
          <div className="pkg-how-header">
            <h2 className="pkg-how-title">How Booking Works</h2>
            <p className="pkg-how-subtitle">A simple, transparent and hassle-free process.</p>
          </div>

          <div className="pkg-how-grid">
            <div className="pkg-how-card">
              <div className="pkg-how-num-box">
                <span className="pkg-how-num">1</span>
                <LayoutGrid size={20} className="pkg-how-icon" />
              </div>
              <h3 className="pkg-how-card-title">Choose a Package</h3>
              <p className="pkg-how-card-desc">
                Select from our curated tours or customize your own personal itinerary.
              </p>
            </div>

            <div className="pkg-how-connector" aria-hidden="true" />

            <div className="pkg-how-card">
              <div className="pkg-how-num-box">
                <span className="pkg-how-num">2</span>
                <CalendarDays size={20} className="pkg-how-icon" />
              </div>
              <h3 className="pkg-how-card-title">Get a Quote</h3>
              <p className="pkg-how-card-desc">
                Receive a detailed day-wise itinerary and confirmed transparent pricing.
              </p>
            </div>

            <div className="pkg-how-connector" aria-hidden="true" />

            <div className="pkg-how-card">
              <div className="pkg-how-num-box">
                <span className="pkg-how-num">3</span>
                <CheckCircle2 size={20} className="pkg-how-icon" />
              </div>
              <h3 className="pkg-how-card-title">Confirm & Pay</h3>
              <p className="pkg-how-card-desc">
                Book securely with flexible advance payment options and instant confirmation.
              </p>
            </div>

            <div className="pkg-how-connector" aria-hidden="true" />

            <div className="pkg-how-card">
              <div className="pkg-how-num-box">
                <span className="pkg-how-num">4</span>
                <Compass size={20} className="pkg-how-icon" />
              </div>
              <h3 className="pkg-how-card-title">Travel & Enjoy</h3>
              <p className="pkg-how-card-desc">
                Relax and explore with private vehicle, verified hotels, and our 24/7 support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 09. FREQUENTLY ASKED QUESTIONS (ACCORDION) ─────────── */}
      <section className="pkg-faq-sec" aria-label="Frequently Asked Questions">
        <div className="pkg-container pkg-faq-layout">
          <div className="pkg-faq-left">
            <span className="pkg-faq-eyebrow">COMMON QUERIES</span>
            <h2 className="pkg-faq-title">Frequently Asked Questions</h2>
            <p className="pkg-faq-desc">
              Everything you need to know about our tour packages, inclusions, vehicle types and booking conditions.
            </p>
            <div className="pkg-faq-support-box">
              <HelpCircle size={24} className="pkg-faq-support-icon" />
              <div>
                <strong>Have more questions?</strong>
                <p>Speak directly with our local coastal team anytime.</p>
                <a href="tel:+918242497890" className="pkg-faq-phone-link">+91 824 249 7890</a>
              </div>
            </div>
          </div>

          <div className="pkg-faq-accordion">
            {tourPackageFaqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className={`pkg-faq-item ${isOpen ? 'pkg-faq-item--open' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="pkg-faq-question-btn"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="pkg-faq-toggle-icon">{isOpen ? '-' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="pkg-faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 10. FINAL CONVERSION BANNER ────────────────────────── */}
      <section className="pkg-final-cta-sec" aria-label="Ready to Explore Mangalore & Beyond">
        <div className="pkg-container">
          <div className="pkg-final-cta-card">
            <div className="pkg-final-cta-overlay" />
            <div className="pkg-final-cta-content">
              <h2 className="pkg-final-cta-title">Ready to Explore Mangalore & Beyond?</h2>
              <p className="pkg-final-cta-desc">
                Book your tour package today or let us design a custom itinerary for you.
              </p>
              <div className="pkg-final-cta-buttons">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('packages-results-section')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="pkg-btn-gold"
                >
                  <span>Book a Package Now</span>
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('customize-package')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="pkg-btn-outline-white"
                >
                  <span>Request a Custom Plan</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. MODAL: PACKAGE ENQUIRY ──────────────────────────── */}
      {enquiryPackage && (
        <div className="pkg-modal-backdrop" onClick={() => setEnquiryPackage(null)} role="dialog" aria-modal="true">
          <div className="pkg-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setEnquiryPackage(null)}
              className="pkg-modal-close"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {enquirySubmitted ? (
              <div className="pkg-enquiry-success">
                <CheckCircle2 size={48} className="pkg-enquiry-success__icon" />
                <h3 className="pkg-enquiry-success__title">Enquiry Sent Successfully!</h3>
                <p className="pkg-enquiry-success__desc">
                  Thank you! Our tour coordinator will connect with you on <strong>{enquiryForm.phone}</strong> shortly
                  with complete details and booking assistance for <strong>{enquiryPackage.title}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setEnquiryPackage(null)}
                  className="pkg-enquiry-success__btn"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <span className="pkg-modal-eyebrow">TOUR ENQUIRY & BOOKING</span>
                <h3 className="pkg-modal-title">{enquiryPackage.title}</h3>
                <p className="pkg-modal-subtitle">
                  {enquiryPackage.duration} • {enquiryPackage.destination} • From ₹{enquiryPackage.price.toLocaleString('en-IN')} {enquiryPackage.pricingUnit}
                </p>

                <form onSubmit={handleEnquirySubmit} className="pkg-modal-form">
                  <div className="pkg-form-field">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={enquiryForm.name}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                    />
                  </div>

                  <div className="pkg-form-field">
                    <label>Mobile Number (with WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={enquiryForm.phone}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                    />
                  </div>

                  <div className="pkg-form-field">
                    <label>Expected Travel Date</label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={enquiryForm.dates}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, dates: e.target.value })}
                    />
                  </div>

                  <div className="pkg-form-field">
                    <label>Number of Guests</label>
                    <select
                      value={enquiryForm.guests}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, guests: e.target.value })}
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3-4 Guests</option>
                      <option>5-8 Guests (Family)</option>
                      <option>9+ Guests (Group)</option>
                    </select>
                  </div>

                  <div className="pkg-form-field pkg-form-field--full">
                    <label>Any Specific Questions or Customization</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Airport pickup required, vegetarian meals only, hotel preference..."
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="pkg-modal-submit-btn">
                    <Send size={15} />
                    <span>Send Package Enquiry</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── 12. MODAL: SIDE-BY-SIDE COMPARISON ──────────────────── */}
      {isCompareModalOpen && (
        <div className="pkg-modal-backdrop" onClick={() => setIsCompareModalOpen(false)} role="dialog" aria-modal="true">
          <div className="pkg-compare-modal" onClick={(e) => e.stopPropagation()}>
            <div className="pkg-compare-modal__header">
              <div>
                <span className="pkg-modal-eyebrow">PACKAGE EVALUATION</span>
                <h3 className="pkg-modal-title">Compare Selected Packages</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCompareModalOpen(false)}
                className="pkg-modal-close"
                aria-label="Close comparison"
              >
                <X size={20} />
              </button>
            </div>

            <div className="pkg-compare-modal__body">
              <div className="pkg-compare-table">
                {/* Header Row: Package Cards */}
                <div className="pkg-compare-row pkg-compare-row--head">
                  <div className="pkg-compare-label-cell">Package</div>
                  {compareList.map((pkg) => (
                    <div key={pkg.id} className="pkg-compare-val-cell pkg-compare-val-cell--head">
                      <img src={pkg.image} alt={pkg.title} className="pkg-compare-table-img" />
                      <h4>{pkg.title}</h4>
                      <strong className="pkg-compare-table-price">₹{pkg.price.toLocaleString('en-IN')} {pkg.pricingUnit}</strong>
                    </div>
                  ))}
                </div>

                {/* Duration */}
                <div className="pkg-compare-row">
                  <div className="pkg-compare-label-cell">Duration</div>
                  {compareList.map((pkg) => (
                    <div key={pkg.id} className="pkg-compare-val-cell">{pkg.duration}</div>
                  ))}
                </div>

                {/* Destination */}
                <div className="pkg-compare-row">
                  <div className="pkg-compare-label-cell">Destinations</div>
                  {compareList.map((pkg) => (
                    <div key={pkg.id} className="pkg-compare-val-cell">{pkg.destinationsList.join(', ')}</div>
                  ))}
                </div>

                {/* Places Covered */}
                <div className="pkg-compare-row">
                  <div className="pkg-compare-label-cell">Key Places Covered</div>
                  {compareList.map((pkg) => (
                    <div key={pkg.id} className="pkg-compare-val-cell">
                      <ul className="pkg-compare-places-list">
                        {pkg.placesCovered.map((p, idx) => (
                          <li key={idx}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Inclusions */}
                <div className="pkg-compare-row">
                  <div className="pkg-compare-label-cell">Inclusions</div>
                  {compareList.map((pkg) => (
                    <div key={pkg.id} className="pkg-compare-val-cell">
                      {pkg.inclusions.join(' • ')}
                    </div>
                  ))}
                </div>

                {/* Accommodation */}
                <div className="pkg-compare-row">
                  <div className="pkg-compare-label-cell">Accommodation</div>
                  {compareList.map((pkg) => (
                    <div key={pkg.id} className="pkg-compare-val-cell">{pkg.hotelInfo}</div>
                  ))}
                </div>

                {/* Transportation */}
                <div className="pkg-compare-row">
                  <div className="pkg-compare-label-cell">Transportation</div>
                  {compareList.map((pkg) => (
                    <div key={pkg.id} className="pkg-compare-val-cell">{pkg.transportInfo}</div>
                  ))}
                </div>

                {/* Action CTA */}
                <div className="pkg-compare-row pkg-compare-row--foot">
                  <div className="pkg-compare-label-cell">Action</div>
                  {compareList.map((pkg) => (
                    <div key={pkg.id} className="pkg-compare-val-cell">
                      <Link
                        to={`/packages/${pkg.slug}`}
                        onClick={() => setIsCompareModalOpen(false)}
                        className="pkg-compare-view-link"
                      >
                        View Full Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setIsCompareModalOpen(false)
                          setEnquiryPackage(pkg)
                        }}
                        className="pkg-compare-enq-btn"
                      >
                        Enquire
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 13. MODAL: REQUEST A CALLBACK ───────────────────────── */}
      {isCallbackModalOpen && (
        <div className="pkg-modal-backdrop" onClick={() => setIsCallbackModalOpen(false)} role="dialog" aria-modal="true">
          <div className="pkg-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setIsCallbackModalOpen(false)}
              className="pkg-modal-close"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <span className="pkg-modal-eyebrow">LOCAL EXPERT ASSISTANCE</span>
            <h3 className="pkg-modal-title">Request a Travel Callback</h3>
            <p className="pkg-modal-subtitle">
              Leave your contact details and our Mangalore travel coordinator will call you back within 15 minutes.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                alert('Thank you! A local travel coordinator will call you shortly.')
                setIsCallbackModalOpen(false)
              }}
              className="pkg-modal-form"
            >
              <div className="pkg-form-field">
                <label>Your Name *</label>
                <input type="text" required placeholder="Full Name" />
              </div>
              <div className="pkg-form-field">
                <label>Phone / WhatsApp Number *</label>
                <input type="tel" required placeholder="+91 98765 43210" />
              </div>
              <div className="pkg-form-field pkg-form-field--full">
                <label>Preferred Time to Call</label>
                <select>
                  <option>Immediately (Within 15 mins)</option>
                  <option>Morning (9:00 AM - 12:00 PM)</option>
                  <option>Afternoon (12:00 PM - 4:00 PM)</option>
                  <option>Evening (4:00 PM - 8:00 PM)</option>
                </select>
              </div>
              <button type="submit" className="pkg-modal-submit-btn">
                <Phone size={15} />
                <span>Confirm Callback Request</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── 14. MOBILE ACCESSIBLE FILTER DRAWER ─────────────────── */}
      {isMobileFilterOpen && (
        <div className="pkg-modal-backdrop" onClick={() => setIsMobileFilterOpen(false)} role="dialog" aria-modal="true">
          <div className="pkg-filter-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="pkg-filter-drawer__header">
              <h3>Filters ({filteredPackages.length} Packages)</h3>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="pkg-modal-close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="pkg-filter-drawer__body">
              {/* Destination Filter */}
              <div className="pkg-drawer-sec">
                <h4>Destination</h4>
                <div className="pkg-drawer-options">
                  {availableDestinations.map((d) => (
                    <label key={d.name} className="pkg-drawer-option">
                      <input
                        type="checkbox"
                        checked={selectedDestinations.includes(d.name)}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedDestinations((p) => [...p, d.name])
                          else setSelectedDestinations((p) => p.filter((x) => x !== d.name))
                        }}
                      />
                      <span>{d.name} ({d.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Duration Filter */}
              <div className="pkg-drawer-sec">
                <h4>Duration</h4>
                <div className="pkg-drawer-options">
                  {availableDurations.map((dur) => (
                    <label key={dur.id} className="pkg-drawer-option">
                      <input
                        type="checkbox"
                        checked={selectedDurations.includes(dur.id)}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedDurations((p) => [...p, dur.id])
                          else setSelectedDurations((p) => p.filter((x) => x !== dur.id))
                        }}
                      />
                      <span>{dur.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Budget Filter */}
              <div className="pkg-drawer-sec">
                <h4>Max Budget: ₹{maxBudget.toLocaleString('en-IN')}</h4>
                <input
                  type="range"
                  min="999"
                  max="10000"
                  step="250"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="pkg-range-slider"
                />
              </div>
            </div>

            <div className="pkg-filter-drawer__footer">
              <button
                type="button"
                onClick={handleClearAllFilters}
                className="pkg-drawer-btn-clear"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="pkg-drawer-btn-apply"
              >
                Show {filteredPackages.length} Packages
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 15. GLOBAL FOOTER ───────────────────────────────────── */}
      <SiteFooter />
    </div>
  )
}
