import { useRef } from 'react'
import {
  MapPin,
  Luggage,
  Users,
  CalendarDays,
  Landmark,
  Mountain,
  Car,
  BedDouble,
  ArrowRight
} from 'lucide-react'

// Professional minimal line icons
const iconMap = {
  MapPin: MapPin,
  Luggage: Luggage,
  Users: Users,
  Calendar: CalendarDays,
  CalendarDays: CalendarDays,
  Landmark: Landmark,
  Mountain: Mountain,
  Car: Car,
  Bed: BedDouble,
  BedDouble: BedDouble,
}

export default function ServiceCard({ service, onSelect }) {
  const IconComponent = iconMap[service.icon] || MapPin
  const cardRef = useRef(null)

  const handleClick = (e) => {
    e.preventDefault()
    if (onSelect) {
      onSelect(service)
    }
  }

  return (
    <article
      ref={cardRef}
      className={`service-card service-card--${service.icon.toLowerCase()}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`Learn more about ${service.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleClick(e)
        }
      }}
    >
      {/* ── Left Photographic Area (approx 38% width with curved boundary) ── */}
      <div className="service-card__media-wrap">
        <div className="service-card__image-scaler">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="service-card__image"
            loading="lazy"
          />
        </div>
        {/* Soft edge gradient to blend seamlessly into card surface */}
        <div className="service-card__media-edge" aria-hidden="true" />
      </div>

      {/* ── Right Content Area (approx 62% width) ────────────────────── */}
      <div className="service-card__content">
        {/* Minimalist SVG Line Icon in Muted Gold (#D4AF55) */}
        <div className="service-card__icon-wrap" aria-hidden="true">
          <IconComponent
            size={20}
            strokeWidth={1.75}
            className={`service-card__icon service-card__icon--${service.icon.toLowerCase()}`}
          />
        </div>

        {/* Title in Warm Ivory (#F7F5EF) */}
        <h3 className="service-card__title">
          {service.title}
        </h3>

        {/* Supporting Description in Soft Silver (#CCD9D5) */}
        <p className="service-card__desc">
          {service.description}
        </p>

        {/* Circular Muted Gold Outline Arrow CTA (→) */}
        <div className="service-card__cta-wrap">
          <span
            className="service-card__arrow-btn"
            aria-hidden="true"
          >
            <ArrowRight size={13} strokeWidth={2.2} className="service-card__arrow-icon" />
          </span>
        </div>
      </div>
    </article>
  )
}
