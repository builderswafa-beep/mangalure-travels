import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Utensils,
  Search,
  Flame,
  MapPin,
  Star,
  ArrowRight,
  Sparkles,
  Info,
  CheckCircle2,
  Compass,
  Heart
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import tasteHeroImg from '../assets/dish_neer_dosa.jpg'
import './ExploreCuisinePage.css'

export default function ExploreCuisinePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [dietaryFilter, setDietaryFilter] = useState('all') // 'all' | 'veg' | 'seafood' | 'nonveg'

  const allDishes = useMemo(() => exploreMangaloreService.getDishes(), [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Taste of Mangalore | Authentic Coastal Cuisine, Seafood & Delicacies'
  }, [])

  // Categories list
  const categories = [
    { id: 'all', label: 'All Delicacies' },
    { id: 'breakfast', label: 'Breakfast & Breads' },
    { id: 'seafood', label: 'Seafood Specialities' },
    { id: 'chicken', label: 'Chicken & Meat Curries' },
    { id: 'vegetarian', label: 'Traditional Vegetarian' },
    { id: 'snacks', label: 'Teatime Snacks' },
    { id: 'sweets', label: 'Coastal Sweets & Desserts' },
    { id: 'beverages', label: 'Beverages & Coolers' }
  ]

  // Filtered dishes
  const filteredDishes = useMemo(() => {
    return allDishes.filter((dish) => {
      // Category filter
      let matchesCat = true
      if (selectedCategory === 'breakfast') {
        matchesCat = dish.type?.toLowerCase().includes('breakfast') || ['neer-dosa', 'mangalore-buns', 'moode', 'goli-baje'].includes(dish.slug)
      } else if (selectedCategory === 'seafood') {
        matchesCat = dish.classification?.toLowerCase().includes('seafood') || ['fish-pulimunchi', 'bangude-rava-fry', 'marwai-sukka', 'anjal-tawa-fry', 'crab-ghee-roast'].includes(dish.slug)
      } else if (selectedCategory === 'chicken') {
        matchesCat = dish.classification?.toLowerCase().includes('chicken') || dish.classification?.toLowerCase().includes('meat') || ['kori-gassi', 'chicken-ghee-roast', 'kori-rotti', 'kori-sukka'].includes(dish.slug)
      } else if (selectedCategory === 'vegetarian') {
        const isNonVeg = dish.classification?.toLowerCase().includes('non-veg') || dish.classification?.toLowerCase().includes('seafood') || dish.classification?.toLowerCase().includes('chicken')
        matchesCat = !isNonVeg && (dish.classification?.toLowerCase().includes('veg') || ['neer-dosa', 'mangalore-buns', 'goli-baje', 'dali-toy', 'pathrode', 'moode', 'gadbad-ice-cream'].includes(dish.slug))
      } else if (selectedCategory === 'snacks') {
        matchesCat = dish.type?.toLowerCase().includes('snack') || ['goli-baje', 'mangalore-buns', 'charmuri'].includes(dish.slug)
      } else if (selectedCategory === 'sweets') {
        matchesCat = dish.classification?.toLowerCase().includes('sweet') || ['gadbad-ice-cream', 'holige', 'halwa'].includes(dish.slug)
      } else if (selectedCategory === 'beverages') {
        matchesCat = dish.classification?.toLowerCase().includes('beverage') || ['kashaya', 'sol-kadi'].includes(dish.slug)
      }

      // Dietary filter
      let matchesDiet = true
      if (dietaryFilter === 'veg') {
        matchesDiet = dish.classification?.toLowerCase().includes('veg') && !dish.classification?.toLowerCase().includes('non-veg')
      } else if (dietaryFilter === 'seafood') {
        matchesDiet = dish.classification?.toLowerCase().includes('seafood')
      } else if (dietaryFilter === 'nonveg') {
        matchesDiet = dish.classification?.toLowerCase().includes('non-veg') || dish.classification?.toLowerCase().includes('chicken')
      }

      // Search query
      let matchesSearch = true
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim()
        matchesSearch =
          dish.name.toLowerCase().includes(q) ||
          (dish.kannadaName && dish.kannadaName.toLowerCase().includes(q)) ||
          (dish.tagline && dish.tagline.toLowerCase().includes(q)) ||
          (dish.culturalSignificance && dish.culturalSignificance.toLowerCase().includes(q)) ||
          (dish.ingredients && dish.ingredients.some((ing) => ing.toLowerCase().includes(q))) ||
          (dish.famousRestaurants && dish.famousRestaurants.some((r) => r.name.toLowerCase().includes(q)))
      }

      return matchesCat && matchesDiet && matchesSearch
    })
  }, [allDishes, selectedCategory, dietaryFilter, searchQuery])

  return (
    <div className="cuisine-page">
      <Navbar />

      {/* ── Breadcrumb Bar ────────────────────────────────────────── */}
      <div className="cuisine-topbar">
        <div className="cuisine-container">
          <nav className="cuisine-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">/</span>
            <span className="current">Taste of Mangalore</span>
          </nav>
        </div>
      </div>

      {/* ── Cuisine Hero Header ────────────────────────────────────── */}
      <header className="cuisine-hero">
        <div className="cuisine-hero__bg">
          <img src={tasteHeroImg} alt="Mangalorean Cuisine Feast" className="cuisine-hero__img" />
          <div className="cuisine-hero__overlay" />
        </div>

        <div className="cuisine-container cuisine-hero__content">
          <div className="cuisine-eyebrow">
            <Sparkles size={14} />
            <span>AUTHENTIC COASTAL FLAVOURS & CULINARY TRADITIONS</span>
          </div>

          <h1 className="cuisine-title">
            Taste of Mangalore
            <span className="cuisine-subtitle">Iconic Coastal Flavours, Seafood & Sacred Delicacies</span>
          </h1>

          <p className="cuisine-desc">
            Shaped by over two millennia of Arabian Sea maritime spice trade and nurtured by four distinct culinary traditions—Bunt, GSB Saraswat, Beary, and Roman Catholic—Mangalore offers India’s most aromatic and evocative coastal dining experience.
          </p>

          <div className="cuisine-hero-stats">
            <div className="cuisine-stat">
              <span className="num">{allDishes.length}</span>
              <span className="lbl">Iconic Dishes</span>
            </div>
            <div className="cuisine-stat-sep" />
            <div className="cuisine-stat">
              <span className="num">4</span>
              <span className="lbl">Culinary Traditions</span>
            </div>
            <div className="cuisine-stat-sep" />
            <div className="cuisine-stat">
              <span className="num">30+</span>
              <span className="lbl">Legendary Eateries</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Search & Filter Controls Strip ─────────────────────────── */}
      <section className="cuisine-controls-sec">
        <div className="cuisine-container">
          <div className="cuisine-controls-bar">
            {/* Search Box */}
            <div className="cuisine-search-box">
              <Search size={16} className="cuisine-search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, ingredients, restaurants (e.g. Neer Dosa, Ghee Roast, Anjal, Machali)..."
                aria-label="Search dishes"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="cuisine-search-clear"
                  onClick={() => setSearchQuery('')}
                >
                  Clear
                </button>
              )}
            </div>

            {/* Dietary Filter Segmented Control */}
            <div className="cuisine-diet-filter" role="group" aria-label="Dietary Preferences">
              <button
                type="button"
                className={`diet-btn ${dietaryFilter === 'all' ? 'diet-btn--active' : ''}`}
                onClick={() => setDietaryFilter('all')}
              >
                All Diets
              </button>
              <button
                type="button"
                className={`diet-btn diet-btn--veg ${dietaryFilter === 'veg' ? 'diet-btn--active' : ''}`}
                onClick={() => setDietaryFilter('veg')}
              >
                <span className="diet-dot diet-dot--veg" /> Pure Veg
              </button>
              <button
                type="button"
                className={`diet-btn diet-btn--seafood ${dietaryFilter === 'seafood' ? 'diet-btn--active' : ''}`}
                onClick={() => setDietaryFilter('seafood')}
              >
                <span className="diet-dot diet-dot--seafood" /> Seafood
              </button>
              <button
                type="button"
                className={`diet-btn diet-btn--nonveg ${dietaryFilter === 'nonveg' ? 'diet-btn--active' : ''}`}
                onClick={() => setDietaryFilter('nonveg')}
              >
                <span className="diet-dot diet-dot--nonveg" /> Chicken & Meat
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="cuisine-cat-pills" role="tablist">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`cuisine-pill ${selectedCategory === cat.id ? 'cuisine-pill--active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
                role="tab"
                aria-selected={selectedCategory === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dishes Grid ────────────────────────────────────────────── */}
      <main className="cuisine-container cuisine-main-sec">
        <div className="cuisine-results-header">
          <h2 className="cuisine-results-title">
            Showing {filteredDishes.length} Coastal Specialit{filteredDishes.length === 1 ? 'y' : 'ies'}
          </h2>
          <span className="cuisine-results-sub">Authentic recipes handpicked with local food historians</span>
        </div>

        {filteredDishes.length > 0 ? (
          <div className="cuisine-grid">
            {filteredDishes.map((dish) => (
              <article key={dish.id} className="cuisine-card">
                <Link to={`/explore-mangalore/food/${dish.slug}`} className="cuisine-card__media">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="cuisine-card__img"
                    loading="lazy"
                  />
                  <div className="cuisine-card__overlay-tags">
                    <span
                      className={`cuisine-card__badge ${
                        dish.classification.includes('Seafood')
                          ? 'badge-seafood'
                          : dish.classification.includes('Veg') && !dish.classification.includes('Non')
                          ? 'badge-veg'
                          : 'badge-nonveg'
                      }`}
                    >
                      {dish.classification}
                    </span>
                    {dish.spiceLevel && (
                      <span className="cuisine-spice-badge" title={`Spice Level: ${dish.spiceLevel}`}>
                        <Flame size={12} />
                        <span>{dish.spiceLevel}</span>
                      </span>
                    )}
                  </div>
                </Link>

                <div className="cuisine-card__content">
                  <div className="cuisine-card__header">
                    <div>
                      <h3 className="cuisine-card__name">
                        <Link to={`/explore-mangalore/food/${dish.slug}`}>{dish.name}</Link>
                      </h3>
                      {dish.kannadaName && (
                        <span className="cuisine-card__kannada">({dish.kannadaName})</span>
                      )}
                    </div>
                  </div>

                  <p className="cuisine-card__tagline">{dish.tagline}</p>

                  {dish.ingredients && (
                    <div className="cuisine-card__ingredients">
                      {dish.ingredients.slice(0, 3).map((ing, idx) => (
                        <span key={idx} className="ing-tag">
                          {ing}
                        </span>
                      ))}
                      {dish.ingredients.length > 3 && (
                        <span className="ing-more">+{dish.ingredients.length - 3}</span>
                      )}
                    </div>
                  )}

                  {dish.famousRestaurants && dish.famousRestaurants.length > 0 && (
                    <div className="cuisine-card__places">
                      <span className="places-label">Iconic Places to Try:</span>
                      <div className="places-list">
                        {dish.famousRestaurants.slice(0, 2).map((res, i) => (
                          <span key={i} className="place-item">
                            <MapPin size={11} /> {res.name} ({res.locality})
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="cuisine-card__footer">
                    <span className="cuisine-card__type">{dish.type}</span>
                    <Link to={`/explore-mangalore/food/${dish.slug}`} className="cuisine-card__cta">
                      <span>View Dish Guide</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="cuisine-empty-state">
            <Compass size={40} className="empty-icon" />
            <h3>No dishes found</h3>
            <p>We couldn't find any coastal dishes matching your current filters or search terms.</p>
            <button
              type="button"
              className="cuisine-reset-btn"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
                setDietaryFilter('all')
              }}
            >
              Reset All Filters
            </button>
          </div>
        )}
      </main>

      {/* ── Regional Culinary Heritage Section ──────────────────────── */}
      <section className="cuisine-traditions-sec">
        <div className="cuisine-container">
          <div className="cuisine-traditions-header">
            <span className="eyebrow">— THE FOUR PILLARS —</span>
            <h2 className="title">Mangalore's Multi-Cultural Culinary Heritage</h2>
            <p className="desc">
              Unlike homogeneous regional cuisines, Mangalorean food is a vibrant mosaic shaped by centuries of coexistence between different coastal communities.
            </p>
          </div>

          <div className="traditions-grid">
            <div className="tradition-card">
              <span className="tradition-num">01</span>
              <h3 className="tradition-title">Bunt Cuisine</h3>
              <p className="tradition-desc">
                Renowned for fiery red gravies simmered with Byadgi chillies, freshly ground spices, and pure desi ghee. Signature creations include the world-famous Chicken Ghee Roast, Kori Rotti, and Marwai (Clams) Sukka.
              </p>
              <div className="tradition-dishes">
                <span>Chicken Ghee Roast</span>
                <span>Kori Rotti</span>
                <span>Marwai Sukka</span>
              </div>
            </div>

            <div className="tradition-card">
              <span className="tradition-num">02</span>
              <h3 className="tradition-title">GSB Saraswat Cuisine</h3>
              <p className="tradition-desc">
                Celebrates the bounty of the Arabian Sea and Western Ghats without onion or garlic in temple cuisine, yet masters tangy fish curries using kokum, teppal (Sichuan pepper), and cold-pressed coconut oil.
              </p>
              <div className="tradition-dishes">
                <span>Fish Pulimunchi</span>
                <span>Dali Toy</span>
                <span>Bangude Rava Fry</span>
              </div>
            </div>

            <div className="tradition-card">
              <span className="tradition-num">03</span>
              <h3 className="tradition-title">Mangalorean Catholic Cuisine</h3>
              <p className="tradition-desc">
                Infused with Portuguese coastal trade influences, featuring fermented toddy rice cakes (Sanna), rich vinegar-spiced gravies (Pork Bafat, Sorpotel), and delicate coconut-milk stews.
              </p>
              <div className="tradition-dishes">
                <span>Sanna</span>
                <span>Dukra Maas</span>
                <span>Pork Bafat</span>
              </div>
            </div>

            <div className="tradition-card">
              <span className="tradition-num">04</span>
              <h3 className="tradition-title">Beary Cuisine</h3>
              <p className="tradition-desc">
                Deeply rooted in Arab maritime trade relations with coastal Tulunadu. Signature dishes include delicately fragrant Jeerakasala rice Mutton Biryani, paper-thin Neer Dosa, and crispy mutti kori.
              </p>
              <div className="tradition-dishes">
                <span>Neer Dosa</span>
                <span>Beary Mutton Biryani</span>
                <span>Chicken Sukka</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Community Culinary CTA ─────────────────────────────────── */}
      <section className="cuisine-cta-sec">
        <div className="cuisine-container">
          <div className="cuisine-cta-banner">
            <div>
              <h3 className="cuisine-cta-title">Know an Unmissable Mangalorean Eatery?</h3>
              <p className="cuisine-cta-desc">
                Have a family-run mess, seaside shack or iconic coastal dish we should feature? Submit your recommendation to our food editors.
              </p>
            </div>
            <Link
              to="/explore-mangalore/contribute?type=food"
              className="cuisine-cta-btn"
            >
              <span>+ Suggest a Dish or Eatery</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
