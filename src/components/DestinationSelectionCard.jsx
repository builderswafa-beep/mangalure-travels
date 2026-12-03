import { Check } from 'lucide-react'

export default function DestinationSelectionCard({ destination, isSelected, onToggle }) {
  const handleClick = (e) => {
    e.preventDefault()
    onToggle(destination.id)
  }

  const handleKeyDown = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      onToggle(destination.id)
    }
  }

  return (
    <div
      role="checkbox"
      aria-checked={isSelected}
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`custom-dest-card ${isSelected ? 'is-selected' : ''}`}
      aria-label={`${destination.name} ${isSelected ? '(Selected)' : ''}`}
    >
      {/* Destination Image */}
      <div className="custom-dest-card__media">
        <img
          src={destination.image}
          alt={destination.imageAlt || destination.name}
          className="custom-dest-card__img"
          loading="lazy"
        />
      </div>

      {/* Card Bottom Row: Title + Custom Checkbox */}
      <div className="custom-dest-card__footer">
        <span className="custom-dest-card__name">{destination.name}</span>

        <span className={`custom-dest-card__checkbox ${isSelected ? 'is-checked' : ''}`} aria-hidden="true">
          {isSelected && <Check size={13} strokeWidth={3} className="custom-dest-card__check-icon" />}
        </span>
      </div>
    </div>
  )
}
