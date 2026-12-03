// ============================================================================
// ExploreVisitorServicesPage.jsx — Complete Visitor Help Centre Category Experience
// 12 Clickable Categories, Filter Chips, Real Dakshina Kannada Records,
// Search & Taluk Filters, and Individual Detail Page Links
// ============================================================================

import { useState, useMemo, useEffect } from 'react'
import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Compass,
  MapPin,
  Phone,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Navigation,
  Bus,
  Plane,
  Train,
  HeartPulse,
  Building2,
  GraduationCap,
  ShoppingBag,
  Car,
  ShieldAlert,
  Zap,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Info,
  Radio,
  FileText
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import {
  visitorHelpCategories,
  emergencyHelplines,
  getVisitorHelpCategory,
  getVisitorHelpPlacesByCategory,
  filterVisitorHelpPlaces
} from '../data/visitorHelpCenterData'
import './ExploreVisitorServicesPage.css'

const iconMap = {
  Bus,
  Navigation,
  Train,
  Plane,
  Anchor: Building2,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Building2,
  Car,
  ShieldCheck,
  Zap
}

const TALUKS_LIST = [
  'All Taluks',
  'Mangaluru',
  'Bantwal',
  'Puttur',
  'Sullia',
  'Belthangady',
  'Moodbidri',
  'Kadaba',
  'Ullal',
  'Mulki'
]

export default function ExploreVisitorServicesPage() {
  const { serviceId } = useParams()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  // State
  const [selectedSubcategory, setSelectedSubcategory] = useState('All')
  const [selectedTaluk, setSelectedTaluk] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 9

  // Resolve Category Definition
  const category = useMemo(() => {
    return getVisitorHelpCategory(serviceId)
  }, [serviceId])

  // All Places for this Category (unfiltered count)
  const allCategoryPlaces = useMemo(() => {
    return getVisitorHelpPlacesByCategory(category.id)
  }, [category.id])

  // Filtered Places
  const filteredPlaces = useMemo(() => {
    return filterVisitorHelpPlaces(category.id, {
      subCategory: selectedSubcategory,
      searchQuery,
      taluk: selectedTaluk
    })
  }, [category.id, selectedSubcategory, searchQuery, selectedTaluk])

  // Pagination
  const totalItems = filteredPlaces.length
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedPlaces = useMemo(() => {
    return filteredPlaces.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredPlaces, startIndex, itemsPerPage])

  // Subcategory Counts
  const subcategoryCounts = useMemo(() => {
    const counts = { All: allCategoryPlaces.length }
    allCategoryPlaces.forEach((p) => {
      if (p.subCategory) {
        counts[p.subCategory] = (counts[p.subCategory] || 0) + 1
      }
    })
    return counts
  }, [allCategoryPlaces])

  // Reset filters when category changes
  useEffect(() => {
    setSelectedSubcategory('All')
    setSelectedTaluk('all')
    setSearchQuery('')
    setCurrentPage(1)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${category.title} in Dakshina Kannada | Visitor Help Centre | MangaloreTravells`
  }, [category])

  const CategoryIcon = iconMap[category.icon] || Info

  return (
    <div className="visitor-service-page">
      <Navbar />

      {/* ── Breadcrumb Bar ────────────────────────────────────────── */}
      <div className="service-topbar">
        <div className="service-container">
          <nav className="service-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">/</span>
            <Link to="/explore#visitor-help-centre">Visitor Help Centre</Link>
            <span className="sep">/</span>
            <span className="current">{category.title}</span>
          </nav>
        </div>
      </div>

      {/* ── Hero Banner ───────────────────────────────────────────── */}
      <header className="service-hero">
        <div className="service-container service-hero__content">
          <div className="service-eyebrow">
            <CategoryIcon size={16} />
            <span>{category.bannerEyebrow || 'VISITOR HELP CENTRE & ESSENTIALS'}</span>
          </div>

          <h1 className="service-title">
            {category.title} <span className="service-subtitle">{category.subtitle}</span>
          </h1>
          <p className="service-summary">{category.bannerDesc || category.summary}</p>

          {/* Quick Stats Pills */}
          <div className="service-hero-pills">
            <span className="service-stat-badge">
              <CheckCircle2 size={13} /> {allCategoryPlaces.length} Verified Locations & Institutions
            </span>
            <span className="service-stat-badge">
              <ShieldCheck size={13} /> Official Dakshina Kannada Directory
            </span>
            <span className="service-stat-badge">
              <MapPin size={13} /> All 9 Taluks Covered
            </span>
          </div>
        </div>
      </header>

      {/* ── Emergency Helplines Quick Tap Bar (for Police & Safety) ── */}
      {category.id === 'police-and-safety' && (
        <section className="service-emergency-bar-sec">
          <div className="service-container">
            <div className="service-emergency-box">
              <div className="service-emergency-header">
                <ShieldAlert size={20} className="emergency-alert-icon" />
                <div>
                  <h3 className="emergency-box-title">Emergency Response Helplines (24/7 Toll-Free)</h3>
                  <p className="emergency-box-desc">Tap any number on mobile to connect immediately to official emergency services.</p>
                </div>
              </div>
              <div className="service-emergency-grid">
                {emergencyHelplines.map((hl) => (
                  <a
                    key={hl.number}
                    href={`tel:${hl.number}`}
                    className={`emergency-call-pill emergency-call-pill--${hl.priority.toLowerCase()}`}
                    title={`Call ${hl.label} (${hl.number})`}
                  >
                    <span className="emergency-call-num">{hl.number}</span>
                    <span className="emergency-call-label">{hl.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Special CTA for City Bus Route Search ──────────────────── */}
      {(category.id === 'city-bus-routes' || category.id === 'bus-stands') && (
        <section className="service-banner-sec">
          <div className="service-container">
            <div className="service-promo-box">
              <div className="service-promo-left">
                <Bus size={28} className="promo-icon" />
                <div>
                  <h3 className="promo-title">Looking for Exact City Bus Stops & Corridors?</h3>
                  <p className="promo-desc">
                    Search direct private and KSRTC city bus connectivity between State Bank, Bejai, Surathkal, Kadri, and Ullal.
                  </p>
                </div>
              </div>
              <Link to="/explore-mangalore/transport/bus-routes" className="promo-cta-btn">
                <span>Open City Bus Route Directory</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Filter & Search Controls Bar ──────────────────────────── */}
      <section className="service-controls-sec">
        <div className="service-container">
          <div className="service-controls-card">
            {/* Search Box */}
            <div className="service-search-box">
              <Search size={16} className="search-ico" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
                placeholder={`Search ${category.title.toLowerCase()} by name, address or locality...`}
                aria-label="Search listings"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={() => setSearchQuery('')}
                  title="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Taluk Filter Dropdown */}
            <div className="service-select-box">
              <select
                value={selectedTaluk}
                onChange={(e) => {
                  setSelectedTaluk(e.target.value)
                  setCurrentPage(1)
                }}
                aria-label="Filter by Taluk"
              >
                {TALUKS_LIST.map((t) => (
                  <option key={t} value={t === 'All Taluks' ? 'all' : t}>
                    {t === 'All Taluks' ? 'All 9 Taluks' : `${t} Taluk`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Subcategory Chips Row */}
          {category.subcategories && category.subcategories.length > 0 && (
            <div className="service-chips-row" role="tablist" aria-label="Subcategories">
              {category.subcategories.map((sub) => {
                const count = subcategoryCounts[sub] || 0
                const isActive = selectedSubcategory === sub
                return (
                  <button
                    key={sub}
                    type="button"
                    className={`service-chip-btn ${isActive ? 'service-chip-btn--active' : ''}`}
                    onClick={() => {
                      setSelectedSubcategory(sub)
                      setCurrentPage(1)
                    }}
                    role="tab"
                    aria-selected={isActive}
                  >
                    <span>{sub}</span>
                    <span className="chip-count">({count})</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── Main Listings Grid ────────────────────────────────────── */}
      <main className="service-container service-main-sec">
        <div className="service-results-meta">
          <span className="results-count-text">
            Showing <strong>{totalItems > 0 ? startIndex + 1 : 0} – {Math.min(startIndex + itemsPerPage, totalItems)}</strong> of <strong>{totalItems}</strong> {category.title.toLowerCase()}
          </span>
          {(selectedSubcategory !== 'All' || selectedTaluk !== 'all' || searchQuery) && (
            <button
              type="button"
              className="reset-filters-btn"
              onClick={() => {
                setSelectedSubcategory('All')
                setSelectedTaluk('all')
                setSearchQuery('')
                setCurrentPage(1)
              }}
            >
              Reset Filters
            </button>
          )}
        </div>

        {paginatedPlaces.length > 0 ? (
          <div className="service-cards-grid">
            {paginatedPlaces.map((place) => (
              <article key={place.id} className="service-place-card">
                {/* Card Top */}
                <div className="service-place-card__header">
                  <div className="service-place-card__badges">
                    <span className="place-subcat-badge">{place.subCategory}</span>
                    {place.verified && (
                      <span className="place-verified-badge" title="Official Verified Institution">
                        <CheckCircle2 size={11} /> Verified
                      </span>
                    )}
                  </div>
                  <h2 className="service-place-card__title">
                    <Link to={`/places/${place.slug}`}>{place.name}</Link>
                  </h2>
                  <div className="service-place-card__location">
                    <MapPin size={13} className="loc-ico" />
                    <span>{place.locality}, {place.taluk} Taluk</span>
                  </div>
                </div>

                {/* Card Description */}
                <p className="service-place-card__desc">{place.description}</p>

                {/* Card Key Meta Details */}
                <div className="service-place-card__meta">
                  {place.address && (
                    <div className="meta-item">
                      <span className="meta-label">Address:</span>
                      <span className="meta-val">{place.address}</span>
                    </div>
                  )}

                  {place.timings && (
                    <div className="meta-item">
                      <Clock size={13} className="meta-ico" />
                      <span className="meta-val">{place.timings}</span>
                    </div>
                  )}

                  {place.phone && (
                    <div className="meta-item">
                      <Phone size={13} className="meta-ico" />
                      <a href={`tel:${place.phone}`} className="meta-val meta-link">
                        {place.phone}
                      </a>
                    </div>
                  )}

                  {place.website && (
                    <div className="meta-item">
                      <ExternalLink size={13} className="meta-ico" />
                      <a
                        href={place.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="meta-val meta-link meta-link--external"
                      >
                        Official Website
                      </a>
                    </div>
                  )}

                  {place.flightStatusUrl && (
                    <div className="meta-item">
                      <Radio size={13} className="meta-ico" />
                      <a
                        href={place.flightStatusUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="meta-val meta-link meta-link--flight"
                      >
                        Live Flight Status Tracker
                      </a>
                    </div>
                  )}
                </div>

                {/* Feature Tags Row */}
                {place.tags && place.tags.length > 0 && (
                  <div className="service-place-card__tags">
                    {place.tags.slice(0, 3).map((tag, tIdx) => (
                      <span key={tIdx} className="place-feature-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Card Actions Footer */}
                <div className="service-place-card__footer">
                  <a
                    href={place.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-directions-link"
                    title="Get Directions in Google Maps"
                  >
                    <Navigation size={13} />
                    <span>Get Directions</span>
                  </a>

                  <Link to={`/places/${place.slug}`} className="service-detail-link">
                    <span>View Details</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="service-no-results-box">
            <Compass size={40} className="no-res-ico" />
            <h3>No matching places found</h3>
            <p>
              We could not find any {category.title.toLowerCase()} matching your selected search or taluk filter.
            </p>
            <button
              type="button"
              className="reset-filters-btn reset-filters-btn--lg"
              onClick={() => {
                setSelectedSubcategory('All')
                setSelectedTaluk('all')
                setSearchQuery('')
                setCurrentPage(1)
              }}
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* ── Pagination Bar ───────────────────────────────────────── */}
        {totalItems > itemsPerPage && (
          <div className="service-pagination-bar">
            <button
              type="button"
              className="service-page-arrow"
              disabled={currentPage === 1}
              onClick={() => {
                setCurrentPage((prev) => Math.max(1, prev - 1))
                window.scrollTo({ top: 350, behavior: 'smooth' })
              }}
              aria-label="Previous Page"
            >
              <ChevronLeft size={16} /> Prev
            </button>

            <div className="service-page-numbers">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`service-page-num ${currentPage === num ? 'service-page-num--active' : ''}`}
                  onClick={() => {
                    setCurrentPage(num)
                    window.scrollTo({ top: 350, behavior: 'smooth' })
                  }}
                >
                  {num}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="service-page-arrow"
              disabled={currentPage === totalPages}
              onClick={() => {
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                window.scrollTo({ top: 350, behavior: 'smooth' })
              }}
              aria-label="Next Page"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* ── Other Categories Navigation Strip ─────────────────────── */}
        <section className="other-services-sec">
          <h3 className="other-services-title">Explore Other Visitor Assistance Categories</h3>
          <p className="other-services-subtitle">
            Everything you need across transport, healthcare, education, shopping, banking and safety in Dakshina Kannada.
          </p>
          <div className="other-services-grid">
            {visitorHelpCategories
              .filter((c) => c.id !== category.id)
              .map((c) => {
                const Icon = iconMap[c.icon] || Info
                return (
                  <Link
                    key={c.id}
                    to={`/explore-mangalore/services/${c.id}`}
                    className="other-service-pill"
                  >
                    <div className="other-service-icon-wrap">
                      <Icon size={16} />
                    </div>
                    <div className="other-service-text">
                      <span className="other-service-name">{c.title}</span>
                      <span className="other-service-sub">{c.countLabel || `${c.itemCount || 10}+ places`}</span>
                    </div>
                    <ArrowRight size={13} className="other-service-arrow" />
                  </Link>
                )
              })}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
