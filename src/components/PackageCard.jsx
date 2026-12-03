import { Calendar, MapPin, ArrowRight, Heart } from 'lucide-react'

export default function PackageCard({ pkg, onSelect, isWishlisted = false, onToggleWishlist }) {
  const handleCardClick = () => {
    if (onSelect) {
      onSelect(pkg)
    }
  }

  const handleWishlistClick = (e) => {
    e.stopPropagation()
    if (onToggleWishlist) {
      onToggleWishlist(pkg.id)
    }
  }

  const handleCtaClick = (e) => {
    e.stopPropagation()
    if (onSelect) {
      onSelect(pkg)
    }
  }

  return (
    <article
      className="package-card"
      onClick={handleCardClick}
      tabIndex={0}
      role="button"
      aria-label={`View package details for ${pkg.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleCardClick()
        }
      }}
    >
      {/* ── Top Landscape Image Container (16:10 Aspect Ratio) ──── */}
      <div className="package-card__media-wrap">
        <img
          src={pkg.image}
          alt={pkg.title}
          className="package-card__image"
          loading="lazy"
        />

        {/* Category Pill positioned at top-left */}
        <span className="package-card__badge">
          {pkg.badge || 'Tour Package'}
        </span>

        {/* Wishlist Heart Button positioned at top-right */}
        <button
          type="button"
          className={`package-card__fav-btn ${isWishlisted ? 'is-favorited' : ''}`}
          onClick={handleWishlistClick}
          aria-label={isWishlisted ? `Remove ${pkg.title} from wishlist` : `Save ${pkg.title} to wishlist`}
          title={isWishlisted ? 'Saved in wishlist' : 'Save to wishlist'}
        >
          <Heart
            size={16}
            fill={isWishlisted ? '#E63946' : 'none'}
            stroke={isWishlisted ? '#E63946' : '#263D39'}
            strokeWidth={2.2}
            className="package-card__heart-icon"
          />
        </button>
      </div>

      {/* ── Card Content ────────────────────────────────────────── */}
      <div className="package-card__body">
        {/* Complete Package Title */}
        <h3 className="package-card__title" title={pkg.title}>
          {pkg.title}
        </h3>

        {/* Duration and Destination Row */}
        <div className="package-card__meta">
          <div className="package-card__meta-item">
            <Calendar size={13.5} className="package-card__icon" aria-hidden="true" />
            <span>{pkg.duration}</span>
          </div>
          <div className="package-card__meta-item">
            <MapPin size={13.5} className="package-card__icon" aria-hidden="true" />
            <span>{pkg.destination}</span>
          </div>
        </div>

        {/* Bottom Price & View Package Action */}
        <div className="package-card__bottom">
          <div className="package-card__price-box">
            {pkg.price ? (
              <div className="package-card__price-wrap">
                <span className="package-card__price">
                  ₹{pkg.price.toLocaleString('en-IN')}
                </span>
                {pkg.originalPrice && (
                  <span className="package-card__original-price">
                    ₹{pkg.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            ) : (
              <span className="package-card__price-custom">Price on Request</span>
            )}
          </div>

          <button
            type="button"
            className="package-card__cta-btn"
            onClick={handleCtaClick}
            aria-label={`View package details for ${pkg.title}`}
          >
            <span>View Package</span>
            <ArrowRight size={14} className="package-card__btn-arrow" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
