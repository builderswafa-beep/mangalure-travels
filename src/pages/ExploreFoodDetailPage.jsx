import { useState, useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Utensils,
  MapPin,
  Star,
  CheckCircle2,
  Clock,
  Sparkles,
  Info
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import './ExploreFoodDetailPage.css'

export default function ExploreFoodDetailPage() {
  const { dishSlug } = useParams()

  const dish = useMemo(() => {
    return (
      exploreMangaloreService.getDishBySlug(dishSlug) ||
      exploreMangaloreService.getDishes()[0]
    )
  }, [dishSlug])

  const allDishes = exploreMangaloreService.getDishes()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${dish.name} | Authentic Mangalore Culinary Guide`
  }, [dish])

  return (
    <div className="food-detail-page">
      <Navbar />

      {/* ── Breadcrumb Bar ────────────────────────────────────────── */}
      <div className="food-topbar">
        <div className="food-container">
          <nav className="food-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">/</span>
            <Link to="/explore-mangalore/food">Mangalorean Cuisine</Link>
            <span className="sep">/</span>
            <span className="current">{dish.name}</span>
          </nav>
        </div>
      </div>

      <div className="food-container food-main-layout">
        {/* ── Left Content Column ─────────────────────────────────── */}
        <div className="food-content-col">
          {/* Header Title & Tags */}
          <header className="food-header">
            <div className="food-header__tags">
              <span className="food-type-pill">{dish.type}</span>
              <span
                className={`food-class-pill ${
                  dish.classification.includes('Non') ? 'food-class-pill--nonveg' : 'food-class-pill--veg'
                }`}
              >
                ● {dish.classification}
              </span>
              <span className="food-heritage-pill">
                <Sparkles size={12} /> Authentic Coastal Heritage
              </span>
            </div>

            <h1 className="food-title">
              {dish.name}
              {dish.kannadaName && <span className="kannada-name">({dish.kannadaName})</span>}
            </h1>
            <p className="food-tagline">{dish.tagline}</p>
          </header>

          {/* Dish Hero Photograph */}
          <div className="food-hero-media">
            <img
              src={dish.modalImage || dish.heroImage || dish.image}
              alt={dish.name}
              className="food-hero-img"
              loading="eager"
            />
          </div>

          {/* Cultural Significance & Heritage */}
          <section className="food-section">
            <h3 className="food-section-title">Cultural Heritage & Origin</h3>
            <p className="food-lead-text">{dish.culturalSignificance}</p>
            {dish.origin && (
              <div className="food-origin-badge">
                <Info size={16} />
                <span><strong>Origin:</strong> {dish.origin}</span>
              </div>
            )}
          </section>

          {/* Key Ingredients & Allergens */}
          <section className="food-section">
            <h3 className="food-section-title">Authentic Recipe Ingredients</h3>
            <div className="ingredients-grid">
              {dish.ingredients.map((ing, idx) => (
                <div key={idx} className="ingredient-item">
                  <CheckCircle2 size={15} className="ingredient-check" />
                  <span>{ing}</span>
                </div>
              ))}
            </div>

            {dish.allergens && (
              <div className="allergen-box">
                <strong>Dietary & Allergen Information:</strong> {dish.allergens}
              </div>
            )}
          </section>

          {/* Traditional Pairing */}
          {dish.pairingDescription && (
            <section className="food-section food-pairing-box">
              <h3 className="food-section-title">
                <Utensils size={18} className="pairing-icon" />
                <span>Classic Coastal Pairings</span>
              </h3>
              <p className="pairing-text">{dish.pairingDescription}</p>
            </section>
          )}

          {/* Top Places to Try in Mangalore */}
          <section className="food-section">
            <h3 className="food-section-title">Where to Try the Best {dish.name} in Mangalore</h3>
            <p className="food-subtext">
              Handpicked and verified by Mangalore residents, these iconic culinary institutions serve {dish.name} prepared according to time-tested coastal recipes:
            </p>

            <div className="restaurants-list">
              {dish.famousRestaurants.map((res, i) => (
                <div key={i} className="restaurant-card">
                  <div className="restaurant-card__left">
                    <span className="res-rank">0{i + 1}</span>
                    <div>
                      <h4 className="res-name">{res.name}</h4>
                      <div className="res-meta">
                        <MapPin size={13} />
                        <span>{res.locality}</span>
                      </div>
                    </div>
                  </div>

                  <div className="restaurant-card__right">
                    <span className="res-price">{res.price}</span>
                    <div className="res-rating">
                      <Star size={13} fill="#D4AF55" color="#D4AF55" />
                      <span>{res.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ── Right Sidebar Column ────────────────────────────────── */}
        <aside className="food-sidebar-col">
          <div className="food-sidebar-card">
            <h3 className="sidebar-card-title">Explore Related Dishes</h3>
            <div className="related-dishes-list">
              {allDishes
                .filter((d) => d.slug !== dish.slug)
                .map((d) => (
                  <Link key={d.id} to={`/explore-mangalore/food/${d.slug}`} className="related-dish-item">
                    <img src={d.image} alt={d.name} className="related-dish-thumb" />
                    <div className="related-dish-info">
                      <h4>{d.name}</h4>
                      <span className="related-dish-tag">{d.type}</span>
                    </div>
                    <ArrowRight size={14} className="related-dish-arrow" />
                  </Link>
                ))}
            </div>

            <Link to="/explore-mangalore/food" className="food-view-all-cta">
              <Utensils size={15} />
              <span>Explore All Mangalorean Dishes</span>
            </Link>
          </div>
        </aside>
      </div>

      <SiteFooter />
    </div>
  )
}
