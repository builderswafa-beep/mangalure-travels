import { Link } from 'react-router-dom'
import {
  MapPin,
  Heart,
  ArrowRight,
  Waves,
  Landmark,
  Utensils,
  Church,
  Leaf,
  Compass,
  ShoppingBag,
  Bus,
  HeartPulse,
  Hotel,
  Camera,
  Sparkles,
  Coffee,
  Fish,
  Calendar
} from 'lucide-react'
import './ExploreListingCard.css'

const CATEGORY_ICON_MAP = {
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
  Camera,
  Sparkles,
  Coffee,
  Fish,
  Calendar,
  Compass
}

export default function ExploreListingCard({
  place,
  isSaved = false,
  onToggleSave,
  categoryIcon = 'Compass'
}) {
  if (!place) return null

  const IconComp = CATEGORY_ICON_MAP[categoryIcon] || CATEGORY_ICON_MAP[place.icon] || Compass
  const categoryLabel = place.badge || place.subcategory || place.categoryTitle || 'Explore'
  const locationText = [place.locality, place.taluk]
    .filter((v, idx, arr) => v && (idx === 0 || v.toLowerCase() !== String(arr[0]).toLowerCase()))
    .join(', ') || 'Dakshina Kannada'

  const cleanTags = (
    Array.isArray(place.featureTags) && place.featureTags.length > 0
      ? place.featureTags
      : Array.isArray(place.tags) && place.tags.length > 0
      ? place.tags
      : [place.subcategory || place.categoryTitle, place.taluk].filter(Boolean)
  )
    .filter((t) => t && t !== 'Verified Place' && t !== 'Local Favorite')
    .filter((t, i, arr) => arr.indexOf(t) === i)
    .slice(0, 3)

  const detailPath = `/places/${place.slug}`

  return (
    <article className="exp-card">
      <div className="exp-card__media">
        <Link to={detailPath} className="exp-card__media-link" aria-label={`View ${place.name}`}>
          {place.image ? (
            <img
              src={place.image}
              alt={place.imageAlt || `${place.name} in ${locationText}`}
              className="exp-card__img"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="exp-card__fallback">
              <span className="exp-card__fallback-icon" aria-hidden="true">
                <IconComp size={22} strokeWidth={1.7} />
              </span>
              <span className="exp-card__fallback-caption">{place.categoryTitle || categoryLabel}</span>
            </div>
          )}
        </Link>

        <span className="exp-card__cat-pill">{categoryLabel}</span>

        {onToggleSave && (
          <button
            type="button"
            className={`exp-card__save-btn ${isSaved ? 'is-saved' : ''}`}
            onClick={() => onToggleSave(place.id)}
            aria-label={isSaved ? `Remove ${place.name} from saved` : `Save ${place.name}`}
            title={isSaved ? 'Saved' : 'Save place'}
          >
            <Heart
              size={16}
              fill={isSaved ? '#DC2626' : 'none'}
              color={isSaved ? '#DC2626' : '#073B35'}
            />
          </button>
        )}
      </div>

      <div className="exp-card__body">
        <h2 className="exp-card__title">
          <Link to={detailPath}>{place.name}</Link>
        </h2>

        <div className="exp-card__location">
          <MapPin size={13} aria-hidden="true" />
          <span>{locationText}</span>
        </div>

        <p className="exp-card__desc">{place.shortDesc || place.description}</p>

        {cleanTags.length > 0 && (
          <div className="exp-card__tags" aria-label="Highlights">
            {cleanTags.map((tag, idx) => (
              <span key={idx} className="exp-card__tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="exp-card__footer">
          <Link to={detailPath} className="exp-card__cta">
            <span>View Details</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
