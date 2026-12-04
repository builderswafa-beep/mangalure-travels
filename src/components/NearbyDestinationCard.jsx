import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Route } from 'lucide-react'

const formatDistanceLabel = (destination) => {
  const raw = destination.distanceFromMangaluru || destination.distance
  if (!raw || !destination.distanceVerified) return ''
  return /from\s+mangaluru/i.test(raw) ? raw : `${raw} from Mangaluru`
}

export default function NearbyDestinationCard({ destination, compact = false, variant = 'grid' }) {
  const [imageFailed, setImageFailed] = useState(false)
  const url = `/explore-mangalore/nearby-destinations/${destination.slug}`
  const hasVerifiedImage = Boolean(
    destination.image &&
    destination.imageReviewStatus === 'approved' &&
    ((destination.imageSourceUrl && destination.imageLicense) || destination.imageMediaId) &&
    !imageFailed
  )
  const TitleTag = compact || variant === 'strip' ? 'h3' : 'h2'
  const location = [destination.district, destination.state].filter(Boolean).join(', ') || destination.location
  const distanceLabel = formatDistanceLabel(destination)
  const shortDistance = destination.distanceShort || (distanceLabel ? distanceLabel.replace(/\s+from\s+mangaluru/i, '') : '')

  if (variant === 'strip') {
    return (
      <article className="nearby-strip-card">
        <Link className="nearby-strip-card__link-wrap" to={url} aria-label={`Explore ${destination.name}`}>
          <div className="nearby-strip-card__media">
            {hasVerifiedImage ? (
              <img
                src={destination.image}
                alt={destination.imageAlt || `${destination.name}, ${location}`}
                width="640"
                height="360"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="nearby-card__fallback" role="img" aria-label={`Photograph pending review for ${destination.name}`}>
                <MapPin size={20} />
                <span>Photo unavailable</span>
              </div>
            )}
          </div>
          <div className="nearby-strip-card__footer">
            <div className="nearby-strip-card__info">
              <TitleTag className="nearby-strip-card__title">{destination.name}</TitleTag>
              {location && (
                <p className="nearby-strip-card__location">
                  <MapPin size={13} aria-hidden="true" />
                  <span>{location}</span>
                </p>
              )}
            </div>
            <span className="nearby-strip-card__arrow" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <article className={`nearby-card ${compact ? 'nearby-card--compact' : ''}`}>
      <Link className="nearby-card__media" to={url} aria-label={`Explore ${destination.name}`}>
        {hasVerifiedImage ? (
          <img
            src={destination.image}
            alt={destination.imageAlt || `${destination.name} destination photograph`}
            width="640"
            height="360"
            loading="lazy"
            decoding="async"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1279px) 33vw, 25vw"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="nearby-card__fallback" role="img" aria-label={`Photograph pending review for ${destination.name}`}>
            <MapPin size={22} />
            <span>{destination.imageReviewStatus === 'pending' || destination.imageReviewStatus === 'rejected' || imageFailed ? 'Photo pending review' : 'Photo unavailable'}</span>
          </div>
        )}
        {shortDistance && (
          <span className="nearby-card__distance-chip">{shortDistance}</span>
        )}
      </Link>
      <div className="nearby-card__body">
        {(destination.category || destination.travelCategory) && (
          <span className="nearby-card__category">{destination.category || destination.travelCategory}</span>
        )}
        <TitleTag className="nearby-card__title">
          <Link to={url}>{destination.name}</Link>
        </TitleTag>
        {location && (
          <p className="nearby-card__location">
            <MapPin size={14} aria-hidden="true" />
            <span>{location}</span>
          </p>
        )}
        {distanceLabel && (
          <p className="nearby-card__distance">
            <Route size={14} aria-hidden="true" />
            <span>{distanceLabel}</span>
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
