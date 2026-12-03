import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Route } from 'lucide-react'

export default function NearbyDestinationCard({ destination, compact = false }) {
  const url = `/explore-mangalore/nearby-destinations/${destination.slug}`

  return (
    <article className={`nearby-card ${compact ? 'nearby-card--compact' : ''}`}>
      <Link className="nearby-card__media" to={url} aria-label={`Explore ${destination.name}`}>
        {destination.image ? (
          <img
            src={destination.image}
            alt={destination.imageAlt || `${destination.name} destination photograph`}
            loading="lazy"
          />
        ) : (
          <div className="nearby-card__fallback" aria-label="Photograph pending admin review">
            <MapPin size={22} />
            <span>Photo pending review</span>
          </div>
        )}
      </Link>
      <div className="nearby-card__body">
        <h2 className="nearby-card__title">
          <Link to={url}>{destination.name}</Link>
        </h2>
        <p className="nearby-card__location">
          <MapPin size={14} />
          <span>{destination.location}</span>
        </p>
        {destination.distanceFromMangaluru && (
          <p className="nearby-card__distance">
            <Route size={14} />
            <span>{destination.distanceFromMangaluru}</span>
          </p>
        )}
        <p className="nearby-card__description">{destination.description}</p>
        <Link className="nearby-card__link" to={url}>
          Explore Destination
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  )
}
