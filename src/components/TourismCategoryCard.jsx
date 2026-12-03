import {
  Waves,
  Landmark,
  Utensils,
  Drama,
  Leaf,
  Shield,
  Church,
  Moon,
  Sparkles,
  Compass,
  Sailboat,
  ShoppingBag,
  HeartPulse,
  MapPin,
  Atom,
  Smile,
  Palette,
  Camera,
  BedDouble,
  FileText,
  ArrowRight
} from 'lucide-react'

// Icon mapping dictionary
const categoryIcons = {
  Waves,
  Landmark,
  Utensils,
  Drama,
  Leaf,
  Shield,
  Church,
  Moon,
  Sparkles,
  Compass,
  Sailboat,
  ShoppingBag,
  HeartPulse,
  MapPin,
  Atom,
  Smile,
  Palette,
  Camera,
  BedDouble,
  FileText
}

export default function TourismCategoryCard({ category, onNavigate }) {
  const IconComponent = categoryIcons[category.icon] || MapPin

  const handleClick = (e) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate(`/explore-mangalore/${category.slug}`)
    } else {
      window.location.hash = `#/explore-mangalore/${category.slug}`
    }
  }

  return (
    <a
      href={`/explore-mangalore/${category.slug}`}
      onClick={handleClick}
      className="tourism-cat-card"
      aria-label={`Explore ${category.title} in Mangalore`}
    >
      {/* Background Image */}
      <div className="tourism-cat-card__img-wrap">
        <img
          src={category.image}
          alt={category.imageAlt || category.title}
          className="tourism-cat-card__img"
          loading="lazy"
        />
        {/* Cinematic dark gradient overlay for text readability */}
        <div className="tourism-cat-card__gradient" />
      </div>

      {/* Card Content Overlay */}
      <div className="tourism-cat-card__content">
        <div className="tourism-cat-card__icon-title">
          <div className="tourism-cat-card__icon-box" aria-hidden="true">
            <IconComponent size={20} strokeWidth={2.2} />
          </div>
          <h3 className="tourism-cat-card__title">{category.title}</h3>
        </div>

        <p className="tourism-cat-card__desc">{category.description}</p>
      </div>

      {/* Circular Arrow Navigation Button */}
      <div className="tourism-cat-card__arrow-btn" aria-hidden="true">
        <ArrowRight size={15} strokeWidth={2.4} />
      </div>
    </a>
  )
}
