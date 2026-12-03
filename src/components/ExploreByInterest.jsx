import {
  MapPin,
  Church,
  Moon,
  Sparkles,
  Compass,
  Sailboat,
  ShoppingBag,
  HeartPulse,
  Navigation,
  ArrowRight
} from 'lucide-react'

const interestItems = [
  { title: 'Churches & Cathedrals', slug: 'churches', icon: Church },
  { title: 'Mosques & Dargahs', slug: 'mosques', icon: Moon },
  { title: 'Festivals & Events', slug: 'festivals', icon: Sparkles },
  { title: 'Sports & Adventure', slug: 'sports-adventure', icon: Compass },
  { title: 'Rivers & Backwaters', slug: 'rivers-backwaters', icon: Sailboat },
  { title: 'Shopping & Markets', slug: 'shopping', icon: ShoppingBag },
  { title: 'Wellness & Ayurveda', slug: 'wellness-ayurveda', icon: HeartPulse },
  { title: 'Nearby Getaways', slug: 'nearby-getaways', icon: Navigation }
]

export default function ExploreByInterest({ onNavigate, onToggleShowAll }) {
  const handleItemClick = (slug, e) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate(`/explore-mangalore/${slug}`)
    } else {
      window.location.hash = `#/explore-mangalore/${slug}`
    }
  }

  const handleViewAll = (e) => {
    e.preventDefault()
    if (onToggleShowAll) {
      onToggleShowAll()
    } else if (onNavigate) {
      onNavigate('/explore-mangalore')
    }
  }

  return (
    <aside className="explore-by-interest" aria-label="Explore Mangalore by Interest">
      {/* Header */}
      <div className="explore-by-interest__header">
        <span className="explore-by-interest__header-icon" aria-hidden="true">
          <MapPin size={18} strokeWidth={2.4} />
        </span>
        <h3 className="explore-by-interest__title">Explore by Interest</h3>
      </div>

      {/* Interest Links List */}
      <nav className="explore-by-interest__list" aria-label="Interest Categories">
        {interestItems.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.slug}
              href={`/explore-mangalore/${item.slug}`}
              onClick={(e) => handleItemClick(item.slug, e)}
              className="explore-by-interest__item"
            >
              <div className="explore-by-interest__item-left">
                <Icon size={17} strokeWidth={2} className="explore-by-interest__item-icon" />
                <span className="explore-by-interest__item-name">{item.title}</span>
              </div>
              <ArrowRight size={14} strokeWidth={2.2} className="explore-by-interest__item-arrow" />
            </a>
          )
        })}
      </nav>

      {/* View All Categories Link */}
      <div className="explore-by-interest__footer">
        <button
          type="button"
          onClick={handleViewAll}
          className="explore-by-interest__view-all-btn"
        >
          <span>View All 20 Categories</span>
          <ArrowRight size={13} strokeWidth={2.4} />
        </button>
      </div>
    </aside>
  )
}
