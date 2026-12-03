import { useMemo, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Compass,
  ArrowRight,
  MapPin,
  Sparkles,
  Camera,
  Leaf,
  ShoppingBag,
  Theater,
  Search,
  X,
  Image as ImageIcon,
  CheckCircle2,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import './ExploreInterestPage.css'

const ICON_MAP = {
  Theater,
  Compass,
  Leaf,
  ShoppingBag,
  Camera,
  Sparkles,
}

export default function ExploreInterestPage() {
  const { interestSlug } = useParams()
  const [selectedSubcategory, setSelectedSubcategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const interest = useMemo(() => {
    return (
      exploreMangaloreService.getInterestBySlug(interestSlug) ||
      exploreMangaloreService.getInterests()[0]
    )
  }, [interestSlug])

  const allInterests = exploreMangaloreService.getInterests()

  // Reset filters when switching between interest categories
  useEffect(() => {
    setSelectedSubcategory('All')
    setSearchQuery('')
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${interest.title} | Explore Dakshina Kannada — MangaloreTravells`
  }, [interest])

  // Get deduplicated category-specific listings
  const categoryListings = useMemo(() => {
    return exploreMangaloreService.getInterestListings(interest.slug)
  }, [interest.slug])

  // Compute subcategory counts
  const subcategoryCounts = useMemo(() => {
    const counts = { All: categoryListings.length }
    for (const sub of interest.subcategories || []) {
      if (sub === 'All') continue
      counts[sub] = categoryListings.filter(
        (item) => (item.displaySubcategory || item.subcategory) === sub
      ).length
    }
    return counts
  }, [categoryListings, interest.subcategories])

  // Apply subcategory and search filters
  const filteredListings = useMemo(() => {
    return categoryListings.filter((item) => {
      const sub = item.displaySubcategory || item.subcategory
      const matchesSub =
        selectedSubcategory === 'All' || sub === selectedSubcategory
      const q = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.locality && item.locality.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (sub && sub.toLowerCase().includes(q))
      return matchesSub && matchesSearch
    })
  }, [categoryListings, selectedSubcategory, searchQuery])

  const InterestIcon = ICON_MAP[interest.icon] || Compass

  return (
    <div className="interest-page">
      <Navbar />

      {/* ── Breadcrumb Bar ────────────────────────────────────────── */}
      <div className="interest-topbar">
        <div className="interest-container">
          <nav className="interest-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">/</span>
            <span className="current">{interest.title}</span>
          </nav>
        </div>
      </div>

      {/* ── Interest Hero ─────────────────────────────────────────── */}
      <header className="interest-hero">
        <div className="interest-hero__bg">
          <img
            src={interest.heroImage || interest.image}
            alt={interest.title}
            className="interest-hero__img"
          />
          <div className="interest-hero__overlay" />
        </div>

        <div className="interest-container interest-hero__content">
          <div className="interest-eyebrow">
            <InterestIcon size={14} />
            <span>EXPLORE BY INTEREST • DAKSHINA KANNADA</span>
          </div>

          <h1 className="interest-title">{interest.title}</h1>
          <p className="interest-subtitle">{interest.subtitle}</p>
          <p className="interest-overview">{interest.description}</p>
        </div>
      </header>

      {/* ── Filter & Search Bar ───────────────────────────────────── */}
      <section className="interest-controls-sec">
        <div className="interest-container">
          <div className="interest-controls-row">
            {/* Subcategory Chips */}
            <div
              className="interest-chips-wrap"
              role="tablist"
              aria-label={`${interest.title} subcategories`}
            >
              {(interest.subcategories || ['All']).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  role="tab"
                  aria-selected={selectedSubcategory === sub}
                  className={`interest-chip ${
                    selectedSubcategory === sub ? 'active' : ''
                  }`}
                  onClick={() => setSelectedSubcategory(sub)}
                >
                  <span>{sub}</span>
                  <span className="interest-chip-count">
                    {subcategoryCounts[sub] ?? 0}
                  </span>
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="interest-search-box">
              <Search size={16} className="interest-search-ico" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search in ${interest.title}...`}
                aria-label={`Search in ${interest.title}`}
                className="interest-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="interest-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Listings Grid ─────────────────────────────────────────── */}
      <main className="interest-container interest-main-sec">
        <div className="interest-sec-head">
          <h2 className="interest-sec-title">
            {selectedSubcategory === 'All'
              ? `${interest.title} in Dakshina Kannada`
              : selectedSubcategory}
          </h2>
          <span className="interest-sec-count">
            Showing {filteredListings.length} of {categoryListings.length}{' '}
            {categoryListings.length === 1 ? 'listing' : 'listings'}
          </span>
        </div>

        {filteredListings.length === 0 ? (
          <div className="interest-empty-state">
            <Compass size={32} />
            <h3>No matching listings found</h3>
            <p>
              Try clearing your search or selecting a different subcategory in{' '}
              {interest.title}.
            </p>
            <button
              type="button"
              className="interest-reset-btn"
              onClick={() => {
                setSelectedSubcategory('All')
                setSearchQuery('')
              }}
            >
              Show All {interest.title}
            </button>
          </div>
        ) : (
          <div className="interest-cards-grid">
            {filteredListings.map((item) => {
              const subLabel = item.displaySubcategory || item.subcategory
              return (
                <article key={item.id} className="interest-listing-card">
                  <Link
                    to={`/places/${item.slug}`}
                    state={{
                      fromInterest: interest.slug,
                      fromInterestTitle: interest.title,
                    }}
                    className="interest-card-media"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="interest-card-img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="interest-card-placeholder">
                        <div className="placeholder-pattern" />
                        <div className="placeholder-center">
                          <div className="placeholder-icon-ring">
                            <InterestIcon size={24} />
                          </div>
                          <span className="placeholder-place-type">
                            {subLabel}
                          </span>
                          <span className="placeholder-note">
                            <ImageIcon size={12} />
                            <span>Official photo awaited</span>
                          </span>
                        </div>
                      </div>
                    )}
                    <span className="interest-card-tag">{subLabel}</span>
                    {item.isVerified && (
                      <span
                        className="interest-card-verified"
                        title="Verified Dakshina Kannada listing"
                      >
                        <CheckCircle2 size={12} />
                        <span>Verified</span>
                      </span>
                    )}
                  </Link>

                  <div className="interest-card-content">
                    <h3 className="interest-card-title">
                      <Link
                        to={`/places/${item.slug}`}
                        state={{
                          fromInterest: interest.slug,
                          fromInterestTitle: interest.title,
                        }}
                      >
                        {item.name}
                      </Link>
                    </h3>

                    <div className="interest-card-meta">
                      <MapPin size={14} className="meta-pin" />
                      <span>{item.locality}</span>
                    </div>

                    <p className="interest-card-desc">{item.description}</p>

                    <div className="interest-card-footer">
                      <span className="interest-card-district">
                        {item.district || 'Dakshina Kannada'}
                      </span>
                      <Link
                        to={`/places/${item.slug}`}
                        state={{
                          fromInterest: interest.slug,
                          fromInterestTitle: interest.title,
                        }}
                        className="interest-card-cta"
                      >
                        <span>View Details</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* ── Related Interests Strip (Other 5 Interests) ───────────── */}
        <section className="other-interests-sec">
          <h3 className="other-interests-title">Explore Other Interests</h3>
          <div className="other-interests-grid">
            {allInterests
              .filter((i) => i.slug !== interest.slug)
              .map((item) => {
                const OtherIcon = ICON_MAP[item.icon] || Compass
                return (
                  <Link
                    key={item.id}
                    to={`/explore-mangalore/interest/${item.slug}`}
                    className="other-interest-pill-card"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="other-interest-img"
                      loading="lazy"
                    />
                    <div className="other-interest-overlay" />
                    <div className="other-interest-info">
                      <div className="other-interest-title-row">
                        <OtherIcon size={14} />
                        <h4>{item.title}</h4>
                      </div>
                      <span>{item.subtitle}</span>
                    </div>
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
