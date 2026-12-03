// ============================================================================
// ExploreCategoryPage.jsx — Strict Reference-Based Category Listing Experience
// Matches Approved Reference B (Beaches Mockup) with dynamic master data
// ============================================================================

import { useState, useMemo, useEffect } from 'react'
import { useParams, Link, useSearchParams } from 'react-router-dom'
import {
  Search,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Compass,
  X
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import ExploreListingCard from '../components/explore/ExploreListingCard'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import realPanamburBeachImg from '../assets/real_panambur_beach.jpg'
import './ExploreCategoryPage.css'

export default function ExploreCategoryPage() {
  const { categorySlug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()

  // State driven cleanly by URL query params so filter state persists across Back/Forward
  const [selectedTaluk, setSelectedTaluk] = useState(() => searchParams.get('taluk') || 'all')
  const [selectedSubcategory, setSelectedSubcategory] = useState(() => searchParams.get('sub') || 'all')
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '')
  const [sortBy, setSortBy] = useState('popular') // 'popular' | 'rating' | 'name'
  const [currentPage, setCurrentPage] = useState(1)
  const [savedPlaces, setSavedPlaces] = useState([])
  const itemsPerPage = 6

  // Update URL search params cleanly when a filter changes
  const updateFilterState = (updates) => {
    const nextTaluk = updates.taluk !== undefined ? updates.taluk : selectedTaluk
    const nextSub = updates.sub !== undefined ? updates.sub : selectedSubcategory
    const nextQ = updates.q !== undefined ? updates.q : searchQuery

    if (updates.taluk !== undefined) setSelectedTaluk(nextTaluk)
    if (updates.sub !== undefined) setSelectedSubcategory(nextSub)
    if (updates.q !== undefined) setSearchQuery(nextQ)
    setCurrentPage(1)

    const next = new URLSearchParams()
    if (nextTaluk && nextTaluk !== 'all') next.set('taluk', nextTaluk)
    if (nextSub && nextSub !== 'all') next.set('sub', nextSub)
    if (nextQ && nextQ.trim()) next.set('q', nextQ.trim())
    setSearchParams(next, { replace: true })
  }

  // Keep state synced when URL query params or category changes (e.g. direct URL load or Back)
  useEffect(() => {
    setSelectedTaluk(searchParams.get('taluk') || 'all')
    setSelectedSubcategory(searchParams.get('sub') || 'all')
    setSearchQuery(searchParams.get('q') || '')
    setCurrentPage(1)
  }, [categorySlug, searchParams])

  // Load category
  const category = useMemo(() => {
    return exploreMangaloreService.getCategoryBySlug(categorySlug) || {
      id: categorySlug || 'beaches',
      slug: categorySlug || 'beaches',
      title: 'Beaches',
      tagline: 'Golden Sands, Arabian Sea Views & Water Sports',
      eyebrow: 'EXPLORE DAKSHINA KANNADA',
      description: 'From vibrant family beaches like Panambur to serene coastal stretches at Mulki and Sasihithlu, explore the best beaches across Dakshina Kannada.',
      image: realPanamburBeachImg,
      filterChips: ['Popular Beaches', 'Surfing & Water Sports', 'Family Friendly', 'Sunset Beaches', 'Quiet & Scenic']
    }
  }, [categorySlug])

  // Taluks of Dakshina Kannada
  const taluks = useMemo(() => {
    return exploreMangaloreService.getTaluks()
  }, [])

  // Base listings in this category (unfiltered count)
  const baseCategoryListings = useMemo(() => {
    return exploreMangaloreService.getListingsByCategory(categorySlug)
  }, [categorySlug])

  // Dynamic filter chips from category or tags
  const filterChips = useMemo(() => {
    if (category.filterChips && category.filterChips.length > 0) {
      return category.filterChips
    }
    // Extract unique badges or tags
    const badges = new Set()
    baseCategoryListings.forEach(l => {
      if (l.badge) badges.add(l.badge)
    })
    return Array.from(badges).slice(0, 5)
  }, [category, baseCategoryListings])

  // Filter listings
  const filteredListings = useMemo(() => {
    return exploreMangaloreService.filterListings({
      categorySlug,
      taluk: selectedTaluk,
      subcategory: selectedSubcategory,
      searchQuery,
      sortBy
    })
  }, [categorySlug, selectedTaluk, selectedSubcategory, searchQuery, sortBy])

  // Pagination calculations
  const totalItems = filteredListings.length
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedListings = useMemo(() => {
    return filteredListings.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredListings, startIndex, itemsPerPage])

  // Load saved places from localStorage
  useEffect(() => {
    setSavedPlaces(exploreMangaloreService.getFavourites())
  }, [])

  // Scroll to top and update title when category changes (preserving URL query filters)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${category.title} | Explore Dakshina Kannada | MangaloreTravells`
  }, [categorySlug, category.title])

  // Handlers
  const handleToggleSave = (placeId) => {
    const updated = exploreMangaloreService.toggleFavourite(placeId)
    setSavedPlaces(updated)
  }

  // Related categories
  const allCategories = exploreMangaloreService.getCategories()
  const relatedCategories = useMemo(() => {
    const priority = ['beaches', 'temples-and-churches', 'food-and-dining', 'culture-and-heritage', 'transport', 'healthcare']
    return allCategories
      .filter(c => c.slug !== categorySlug && c.slug !== 'all')
      .sort((a, b) => {
        const aIdx = priority.indexOf(a.slug)
        const bIdx = priority.indexOf(b.slug)
        return (aIdx === -1 ? 99 : aIdx) - (bIdx === -1 ? 99 : bIdx)
      })
      .slice(0, 4)
  }, [allCategories, categorySlug])

  return (
    <div className="cat-page-root">
      <Navbar />

      {/* ── BREADCRUMB BAR ────────────────────────────────────────── */}
      <div className="cat-breadcrumb-strip">
        <div className="cat-container">
          <nav className="cat-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">&gt;</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">&gt;</span>
            <span className="current">{category.title}</span>
          </nav>
        </div>
      </div>

      {/* ── CATEGORY HERO ─────────────────────────────────────────── */}
      <header className="cat-hero-banner">
        <div className="cat-hero-media">
          <img
            src={category.image}
            alt={category.title}
            className="cat-hero-media__img"
          />
          <div className="cat-hero-media__overlay" />
        </div>

        <div className="cat-container cat-hero-content">
          <span className="cat-hero-eyebrow">
            {category.eyebrow || 'EXPLORE DAKSHINA KANNADA'}
          </span>

          <h1 className="cat-hero-title">{category.title}</h1>
          <p className="cat-hero-subtitle">{category.tagline}</p>
          <p className="cat-hero-desc">{category.description}</p>

          <div className="cat-hero-actions-row">
            <Link to={`/explore-mangalore/map?category=${category.slug}`} className="cat-hero-btn-gold">
              <MapPin size={15} />
              <span>View on District Map</span>
            </Link>
            <span className="cat-hero-count-pill">
              {filteredListings.length} {category.title} Found
            </span>
          </div>
        </div>
      </header>

      {/* ── FILTER & SEARCH CONTROLS BAR ──────────────────────────── */}
      <section className="cat-controls-section">
        <div className="cat-container">
          <div className="cat-search-filter-card">
            {/* Search Input */}
            <div className="cat-search-box">
              <Search size={17} className="search-ico" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => updateFilterState({ q: e.target.value })}
                placeholder={`Search ${category.title.toLowerCase()} by name, location or activity...`}
                aria-label="Search places"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={() => updateFilterState({ q: '' })}
                  title="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Taluk Filter Dropdown */}
            <div className="cat-select-box">
              <select
                value={selectedTaluk}
                onChange={(e) => updateFilterState({ taluk: e.target.value })}
                aria-label="Filter by Taluk"
              >
                <option value="all">All Taluks</option>
                {taluks.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Subcategory / Types Dropdown */}
            <div className="cat-select-box">
              <select
                value={selectedSubcategory}
                onChange={(e) => updateFilterState({ sub: e.target.value })}
                aria-label="Filter by Type"
              >
                <option value="all">All Types</option>
                {filterChips.map((chip, idx) => (
                  <option key={idx} value={chip}>{chip}</option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="cat-select-box">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort listings"
              >
                <option value="popular">Sort: Popular</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="name">Sort: Name (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Category-Specific Filter Chips Row */}
          <div className="cat-chips-strip">
            <button
              type="button"
              className={`cat-chip-btn ${selectedSubcategory === 'all' ? 'cat-chip-btn--active' : ''}`}
              onClick={() => updateFilterState({ sub: 'all' })}
            >
              All {category.title} ({baseCategoryListings.length})
            </button>

            {filterChips.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                className={`cat-chip-btn ${selectedSubcategory === chip ? 'cat-chip-btn--active' : ''}`}
                onClick={() => updateFilterState({ sub: selectedSubcategory === chip ? 'all' : chip })}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── LISTING CARDS GRID (3 Columns Desktop) ────────────────── */}
      <main className="cat-listings-section">
        <div className="cat-container">
          {paginatedListings.length > 0 ? (
            <div className="cat-cards-grid">
              {paginatedListings.map((place) => (
                <ExploreListingCard
                  key={place.id || place.slug}
                  place={place}
                  isSaved={savedPlaces.includes(place.id)}
                  onToggleSave={handleToggleSave}
                  categoryIcon={category.icon}
                />
              ))}
            </div>
          ) : (
            <div className="cat-no-results-box">
              <Compass size={44} className="no-res-ico" />
              <h3>No places found in this view</h3>
              <p>We could not find any {category.title.toLowerCase()} matching your selected filters or search terms.</p>
              <div className="cat-no-results-actions">
                <button
                  type="button"
                  className="cat-reset-filters-btn"
                  onClick={() => {
                    setSelectedTaluk('all')
                    setSelectedSubcategory('all')
                    setSearchQuery('')
                    setCurrentPage(1)
                  }}
                >
                  Reset All Filters
                </button>
                <Link to="/explore/contribute?type=add" className="cat-suggest-place-btn">
                  + Suggest a Place
                </Link>
              </div>
            </div>
          )}

          {/* ── PAGINATION CONTROLS ───────────────────────────────── */}
          {totalItems > itemsPerPage && (
            <div className="cat-pagination-bar">
              <span className="cat-pagination-count">
                Showing {startIndex + 1} – {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} {category.title.toLowerCase()}
              </span>

              <nav className="cat-pagination-nav" aria-label="Pagination">
                <button
                  type="button"
                  className="cat-page-btn arrow"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    className={`cat-page-btn ${currentPage === pageNum ? 'cat-page-btn--active' : ''}`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  type="button"
                  className="cat-page-btn arrow"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </button>
              </nav>
            </div>
          )}
        </div>
      </main>

      {/* ── EXPLORE RELATED CATEGORIES (Photo Pills) ─────────────── */}
      <section className="cat-related-section">
        <div className="cat-container">
          <h3 className="cat-related-title">Explore Related Categories</h3>

          <div className="cat-related-grid">
            {relatedCategories.map((relCat) => (
              <Link
                key={relCat.id || relCat.slug}
                to={`/explore/${relCat.slug}`}
                className="cat-related-card"
              >
                <img src={relCat.image} alt={relCat.title} className="cat-related-card__bg" />
                <div className="cat-related-card__overlay" />
                <div className="cat-related-card__content">
                  <span className="cat-related-card__name">{relCat.title}</span>
                  <ArrowRight size={16} className="rel-arrow" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
