import { useState } from 'react'
import { Info, ArrowRight, ChevronDown, ChevronUp, Sparkles } from 'lucide-react'
import { plannerDestinations } from '../data/customPackageData'
import DestinationSelectionCard from './DestinationSelectionCard'

export default function Step1Destinations({
  selectedDestinations,
  onToggleDestination,
  isFlexible,
  onToggleFlexible,
  onContinue
}) {
  const [showMore, setShowMore] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const primaryDestinations = plannerDestinations.filter((d) => d.isPrimary)
  const additionalDestinations = plannerDestinations.filter((d) => !d.isPrimary)

  const handleContinue = (e) => {
    e.preventDefault()
    if (selectedDestinations.length === 0 && !isFlexible) {
      setErrorMsg('Please select at least one destination, or choose "I’m flexible".')
      return
    }
    setErrorMsg('')
    onContinue()
  }

  const handleFlexibleClick = () => {
    setErrorMsg('')
    onToggleFlexible()
  }

  return (
    <div className="planner-step planner-step--1">
      {/* Step Heading */}
      <div className="planner-step__header">
        <h3 className="planner-step__title">Where would you like to go?</h3>
        <p className="planner-step__desc">Choose one or more destinations for your trip.</p>
      </div>

      {/* Primary Destinations Grid: 3 columns x 2 rows */}
      <div className="dest-grid" role="group" aria-label="Select Destinations">
        {primaryDestinations.map((dest) => (
          <DestinationSelectionCard
            key={dest.id}
            destination={dest}
            isSelected={selectedDestinations.includes(dest.id)}
            onToggle={(id) => {
              setErrorMsg('')
              onToggleDestination(id)
            }}
          />
        ))}

        {/* Additional Destinations when Expanded */}
        {showMore &&
          additionalDestinations.map((dest) => (
            <DestinationSelectionCard
              key={dest.id}
              destination={dest}
              isSelected={selectedDestinations.includes(dest.id)}
              onToggle={(id) => {
                setErrorMsg('')
                onToggleDestination(id)
              }}
            />
          ))}
      </div>

      {/* Explore More Destinations Toggle */}
      <div className="planner-step__more-dest">
        <button
          type="button"
          onClick={() => setShowMore((prev) => !prev)}
          className="planner-step__more-btn"
          aria-expanded={showMore}
        >
          <span>
            {showMore
              ? 'Show Fewer Destinations'
              : `Explore More Destinations (${additionalDestinations.length} More)`}
          </span>
          {showMore ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      {/* Flexible Option Toggle */}
      <div className="planner-flexible-box">
        <label className="planner-flexible-label">
          <input
            type="checkbox"
            checked={isFlexible}
            onChange={handleFlexibleClick}
            className="planner-flexible-input"
          />
          <span className="planner-flexible-custom" />
          <span className="planner-flexible-text">
            <Sparkles size={15} className="planner-flexible-icon" />
            <strong>I'm flexible — help me choose the best destinations for my duration</strong>
          </span>
        </label>
      </div>

      {/* Error Validation Message */}
      {errorMsg && (
        <div className="planner-step__error" role="alert">
          {errorMsg}
        </div>
      )}

      {/* Footer Controls */}
      <div className="planner-step__footer">
        <div className="planner-step__footer-info">
          <Info size={16} className="planner-step__info-icon" />
          <span>
            {selectedDestinations.length > 0
              ? `${selectedDestinations.length} destination${
                  selectedDestinations.length > 1 ? 's' : ''
                } selected`
              : 'You can select multiple destinations'}
          </span>
        </div>

        <button type="button" onClick={handleContinue} className="planner-btn planner-btn--next">
          <span>Continue</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
