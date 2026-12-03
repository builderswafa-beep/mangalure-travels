import { MapPin, Calendar, Users, Briefcase, Car, BedDouble, Sparkles } from 'lucide-react'
import {
  plannerDestinations,
  durationOptions,
  budgetOptions,
  accommodationOptions,
  transportationOptions
} from '../data/customPackageData'

export default function TripSummary({
  selectedDestinations,
  isFlexible,
  travelDetails,
  preferences,
  onJumpToStep
}) {
  // Destination names
  const destNames = isFlexible
    ? ['Flexible (Curated Itinerary)']
    : selectedDestinations.map(
        (id) => plannerDestinations.find((d) => d.id === id)?.name || id
      )

  // Duration label
  const durationLabel =
    durationOptions.find((d) => d.id === travelDetails.duration)?.label || '2–3 Days'

  // Budget label
  const budgetObj = budgetOptions.find((b) => b.id === preferences.budgetTier)
  const budgetLabel = budgetObj ? budgetObj.label : 'Standard Comfort'

  // Stay label
  const stayLabel =
    accommodationOptions.find((a) => a.id === preferences.accommodation)?.label ||
    'Standard Hotel'

  // Vehicle label
  const vehicleLabel =
    transportationOptions.find((v) => v.id === preferences.transportation)?.label ||
    'Cab / Private Sedan'

  return (
    <div className="trip-summary" aria-label="Current Custom Trip Summary">
      <div className="trip-summary__header">
        <span className="trip-summary__title">Your Trip Summary</span>
        <span className="trip-summary__badge">Live Updates</span>
      </div>

      <div className="trip-summary__list">
        {/* Destinations */}
        <div className="trip-summary__item">
          <div className="trip-summary__item-header">
            <span className="trip-summary__label">
              <MapPin size={13} />
              <span>Destinations</span>
            </span>
            {onJumpToStep && (
              <button
                type="button"
                onClick={() => onJumpToStep(1)}
                className="trip-summary__edit-btn"
              >
                Edit
              </button>
            )}
          </div>
          <div className="trip-summary__chips">
            {destNames.length > 0 ? (
              destNames.map((name, idx) => (
                <span key={idx} className="trip-summary__chip">
                  {name}
                </span>
              ))
            ) : (
              <span className="trip-summary__empty-note">No destination selected yet</span>
            )}
          </div>
        </div>

        {/* Dates & Duration */}
        <div className="trip-summary__item">
          <div className="trip-summary__item-header">
            <span className="trip-summary__label">
              <Calendar size={13} />
              <span>Date & Duration</span>
            </span>
            {onJumpToStep && (
              <button
                type="button"
                onClick={() => onJumpToStep(2)}
                className="trip-summary__edit-btn"
              >
                Edit
              </button>
            )}
          </div>
          <p className="trip-summary__val">
            {travelDetails.isDateFlexible
              ? 'Flexible Dates'
              : travelDetails.startDate
              ? new Date(travelDetails.startDate).toLocaleDateString('en-IN', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })
              : 'Date not set'}{' '}
            • {durationLabel}
          </p>
        </div>

        {/* Travellers */}
        <div className="trip-summary__item">
          <div className="trip-summary__item-header">
            <span className="trip-summary__label">
              <Users size={13} />
              <span>Travellers</span>
            </span>
            {onJumpToStep && (
              <button
                type="button"
                onClick={() => onJumpToStep(2)}
                className="trip-summary__edit-btn"
              >
                Edit
              </button>
            )}
          </div>
          <p className="trip-summary__val">
            {travelDetails.adults} Adult{travelDetails.adults > 1 ? 's' : ''}
            {travelDetails.children > 0 ? `, ${travelDetails.children} Child(ren)` : ''}
            {travelDetails.infants > 0 ? `, ${travelDetails.infants} Infant(s)` : ''}
          </p>
        </div>

        {/* Preferences */}
        <div className="trip-summary__item">
          <div className="trip-summary__item-header">
            <span className="trip-summary__label">
              <Sparkles size={13} />
              <span>Preferences</span>
            </span>
            {onJumpToStep && (
              <button
                type="button"
                onClick={() => onJumpToStep(3)}
                className="trip-summary__edit-btn"
              >
                Edit
              </button>
            )}
          </div>
          <p className="trip-summary__val-sm">
            <strong>Budget:</strong> {budgetLabel}
          </p>
          <p className="trip-summary__val-sm">
            <strong>Stay:</strong> {stayLabel}
          </p>
          <p className="trip-summary__val-sm">
            <strong>Transit:</strong> {vehicleLabel}
          </p>
        </div>
      </div>
    </div>
  )
}
