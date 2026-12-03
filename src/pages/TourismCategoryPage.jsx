import { useState, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Clock,
  Sparkles,
  HelpCircle,
  Compass,
  CheckCircle2,
  Calendar
} from 'lucide-react'
import { tourismCategories, mangaloreAttractions } from '../data/mangaloreTourismData'
import './TourismPages.css'

export default function TourismCategoryPage() {
  const { categorySlug } = useParams()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  // Find category data
  const category = useMemo(() => {
    return tourismCategories.find((c) => c.slug === categorySlug) || tourismCategories[0]
  }, [categorySlug])

  // Find attractions belonging to this category
  const categoryAttractions = useMemo(() => {
    return mangaloreAttractions.filter((item) => {
      const isCat = item.category === categorySlug || item.category === category.id
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.overview.toLowerCase().includes(searchQuery.toLowerCase())
      return isCat && matchesSearch
    })
  }, [categorySlug, category.id, searchQuery])

  return (
    <div className="tourism-page">
      {/* ── Top Header / Breadcrumbs Bar ────────────────────────── */}
      <div className="tourism-topbar">
        <div className="tourism-container tourism-topbar__inner">
          <Link to="/explore-mangalore" className="tourism-back-link">
            <ArrowLeft size={16} />
            <span>All Categories</span>
          </Link>

          <nav className="tourism-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="tourism-breadcrumbs__sep">/</span>
            <Link to="/explore-mangalore">Explore Mangalore</Link>
            <span className="tourism-breadcrumbs__sep">/</span>
            <span className="tourism-breadcrumbs__current">{category.title}</span>
          </nav>
        </div>
      </div>

      {/* ── Category Hero Banner ────────────────────────────────── */}
      <header className="tourism-hero tourism-hero--category">
        <div className="tourism-hero__bg">
          <img
            src={category.image}
            alt={category.imageAlt || category.title}
            className="tourism-hero__img"
          />
          <div className="tourism-hero__overlay" />
        </div>

        <div className="tourism-container tourism-hero__content">
          <div className="tourism-eyebrow">
            <Sparkles size={14} />
            <span>MANGALORE TOURISM DIRECTORY</span>
          </div>

          <h1 className="tourism-hero__h1">
            {category.title}
            <span className="tourism-hero__h1-sub">{category.tagline}</span>
          </h1>

          <p className="tourism-hero__desc">{category.fullDescription}</p>

          {/* Quick Stats Pills */}
          <div className="tourism-hero__stats">
            <span className="tourism-stat-pill">
              <Compass size={14} />
              <span>{category.attractionCount}+ Documented Attractions</span>
            </span>
            <span className="tourism-stat-pill">
              <Calendar size={14} />
              <span>Best Season: October – March</span>
            </span>
          </div>
        </div>
      </header>

      {/* ── Main Content Area: Attractions Directory ────────────── */}
      <main className="tourism-container tourism-main">
        {/* Section Header & Search */}
        <div className="tourism-section-header">
          <div>
            <h2 className="tourism-section-h2">Documented {category.title} in Mangalore</h2>
            <p className="tourism-section-sub">
              Verified locations, visitor timings, entry details and photography.
            </p>
          </div>

          <div className="tourism-inline-search">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${category.title.toLowerCase()}...`}
              className="tourism-inline-search__input"
            />
          </div>
        </div>

        {/* Attractions Grid */}
        <div className="tourism-attractions-grid">
          {categoryAttractions.length > 0 ? (
            categoryAttractions.map((attraction) => (
              <article key={attraction.id} className="attraction-card">
                <div className="attraction-card__media">
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="attraction-card__img"
                    loading="lazy"
                  />
                  <span className="attraction-card__badge">{category.title}</span>
                </div>

                <div className="attraction-card__body">
                  <div className="attraction-card__meta">
                    <span className="attraction-card__loc">
                      <MapPin size={13} />
                      <span>{attraction.location}</span>
                    </span>
                    <span className="attraction-card__time">
                      <Clock size={13} />
                      <span>{attraction.timings.split(';')[0]}</span>
                    </span>
                  </div>

                  <h3 className="attraction-card__title">{attraction.name}</h3>
                  <p className="attraction-card__tagline">{attraction.tagline}</p>
                  <p className="attraction-card__desc">{attraction.overview}</p>

                  {/* Highlights Checklist */}
                  <div className="attraction-card__highlights">
                    {attraction.thingsToDo.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="attraction-card__highlight-item">
                        <CheckCircle2 size={13} className="attraction-card__check" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Card Action Link */}
                  <div className="attraction-card__footer">
                    <Link
                      to={`/explore-mangalore/${categorySlug}/${attraction.slug}`}
                      className="attraction-card__link"
                    >
                      <span>Explore Complete Guide & Details</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="tourism-empty">
              <Compass size={40} className="tourism-empty__icon" />
              <h3 className="tourism-empty__title">More attractions coming soon</h3>
              <p className="tourism-empty__desc">
                We are actively documenting verified attractions and heritage sites for this
                category.
              </p>
              <Link to="/explore-mangalore" className="tourism-empty__reset">
                Browse All Categories
              </Link>
            </div>
          )}
        </div>

        {/* Category FAQs */}
        {category.popularSpots && (
          <div className="tourism-faq-section">
            <div className="tourism-faq-header">
              <HelpCircle size={20} className="tourism-faq-icon" />
              <h2 className="tourism-section-h2">Frequently Asked Questions</h2>
            </div>
            <div className="tourism-faq-list">
              <details className="tourism-faq-item" open>
                <summary className="tourism-faq-q">
                  What are the top must-visit spots in {category.title}?
                </summary>
                <div className="tourism-faq-a">
                  The primary highlights include {category.popularSpots.slice(0, 4).join(', ')}.
                  Each destination offers unique regional heritage and verified visitor
                  accessibility.
                </div>
              </details>
              <details className="tourism-faq-item">
                <summary className="tourism-faq-q">
                  Can MangaloreTravells arrange guided visits or private transport?
                </summary>
                <div className="tourism-faq-a">
                  Yes, our customized tour packages and city taxi fleet provide seamless pickup from
                  any hotel, airport, or railway station in Mangalore with experienced local
                  chauffeurs.
                </div>
              </details>
            </div>
          </div>
        )}

        {/* Related Tour Packages CTA */}
        <div className="tourism-cta-banner">
          <div className="tourism-cta-banner__content">
            <span className="tourism-cta-banner__eyebrow">CURATED TRAVEL PACKAGES</span>
            <h2 className="tourism-cta-banner__title">
              Plan Your Mangalore Sightseeing Tour
            </h2>
            <p className="tourism-cta-banner__desc">
              Experience the best of {category.title} with our private day excursions and customized
              multi-day packages.
            </p>
          </div>
          <div className="tourism-cta-banner__action">
            <Link to="/#packages" className="tourism-cta-banner__btn">
              <span>Explore Tour Packages</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
