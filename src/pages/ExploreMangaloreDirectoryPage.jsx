import { useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin,
  Waves,
  Landmark,
  Utensils,
  Church,
  Leaf,
  Compass,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Bus,
  HeartPulse,
  Hotel,
  ShieldAlert,
  Calendar,
  Camera,
  Coffee,
  Fish,
  Theater,
  Trees,
  Users
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import './ExploreMangaloreDirectoryPage.css'

const ICON_MAP = {
  Waves,
  Landmark,
  Utensils,
  Church,
  Leaf,
  MapPin,
  ShoppingBag,
  Bus,
  HeartPulse,
  Hotel,
  ShieldAlert,
  Calendar,
  Camera,
  Coffee,
  Fish,
  Sparkles,
  Theater,
  Trees,
  Users,
  Compass
}

export default function ExploreMangaloreDirectoryPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'All Categories in Mangalore | Explore Mangalore'
  }, [])

  // Valid categories from database (exclude any self-linking 'all' directory card)
  const validCategories = useMemo(() => {
    return exploreMangaloreService
      .getCategories()
      .filter((c) => c && c.slug !== 'all' && c.id !== 'all')
  }, [])

  // Dynamic published listing counts per category
  const categoryListingCounts = useMemo(() => {
    const counts = {}
    validCategories.forEach((cat) => {
      const matched = exploreMangaloreService.getListingsByCategory(cat.slug)
      counts[cat.slug] = matched.length
    })
    return counts
  }, [validCategories])

  return (
    <div className="directory-page">
      <Navbar />

      {/* Compact Breadcrumb */}
      <div className="dir-topbar">
        <div className="dir-container">
          <nav className="dir-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="dir-breadcrumbs-sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="dir-breadcrumbs-sep">/</span>
            <span className="dir-breadcrumbs-current" aria-current="page">All Categories</span>
          </nav>
        </div>
      </div>

      {/* Compact Editorial Introduction Header (180–220px on desktop) */}
      <header className="dir-hero">
        <div className="dir-container dir-hero__content">
          <h1 className="dir-title">All Categories in Mangalore</h1>
          <p className="dir-desc">
            Explore destinations, local experiences and essential visitor services across Mangaluru and Dakshina Kannada.
          </p>
        </div>
      </header>

      {/* Main Category Cards Grid */}
      <main className="dir-container dir-main-sec">
        <div className="dir-cards-grid">
          {validCategories.map((cat) => {
            const liveCount = categoryListingCounts[cat.slug] || 0
            const IconComp = ICON_MAP[cat.icon] || Compass

            return (
              <article key={cat.id || cat.slug} className="dir-card">
                <Link to={`/explore-mangalore/category/${cat.slug}`} className="dir-card__media">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="dir-card__img"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="dir-card__media-fallback">
                      <IconComp size={28} strokeWidth={1.7} />
                    </div>
                  )}
                  <span className="dir-card__icon-badge" aria-hidden="true">
                    <IconComp size={15} />
                  </span>
                </Link>

                <div className="dir-card__body">
                  <div className="dir-card__top-row">
                    <h2 className="dir-card__title">
                      <Link to={`/explore-mangalore/category/${cat.slug}`}>
                        {cat.title}
                      </Link>
                    </h2>
                    <span className="dir-card__count">
                      {liveCount} {liveCount === 1 ? 'Listing' : 'Listings'}
                    </span>
                  </div>

                  <p className="dir-card__desc">{cat.description}</p>

                  <Link
                    to={`/explore-mangalore/category/${cat.slug}`}
                    className="dir-card__action"
                  >
                    <span>Explore Category</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </main>

      {/* Community Contribution CTA */}
      <section className="dir-contrib-sec" aria-label="Suggest a Place">
        <div className="dir-container">
          <div className="dir-contrib-card">
            <div className="dir-contrib-text">
              <span className="dir-contrib-eyebrow">COMMUNITY CITY GUIDE</span>
              <h2>Know a place or specialty not listed here?</h2>
              <p>Contribute your local knowledge and help travellers discover Mangaluru and Dakshina Kannada.</p>
            </div>
            <Link to="/explore-mangalore/contribute" className="dir-contrib-btn">
              <span>Add a Place</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
