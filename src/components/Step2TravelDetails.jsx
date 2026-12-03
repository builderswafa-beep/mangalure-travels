import { useState } from 'react'
import {
  MapPin,
  Calendar,
  Users,
  User,
  Heart,
  Smile,
  Users2,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  Plus,
  Minus
} from 'lucide-react'
import { durationOptions, groupOptions, pickupLocations } from '../data/customPackageData'

const groupIcons = {
  User,
  Heart,
  Users,
  Smile,
  Users2,
  Briefcase
}

export default function Step2TravelDetails({
  travelDetails,
  onUpdateDetails,
  onBack,
  onContinue
}) {
  const [errorMsg, setErrorMsg] = useState('')

  // Calculate today's date for datepicker min attribute
  const todayStr = new Date().toISOString().split('T')[0]

  const handleTravellerChange = (type, delta) => {
    const current = travelDetails[type] || 0
    const nextVal = Math.max(type === 'adults' ? 1 : 0, current + delta)
    onUpdateDetails({ [type]: nextVal })
  }

  const handleContinue = (e) => {
    e.preventDefault()
    if (!travelDetails.startDate && !travelDetails.isDateFlexible) {
      setErrorMsg('Please select your preferred travel date, or check "My dates are flexible".')
      return
    }
    setErrorMsg('')
    onContinue()
  }

  return (
    <div className="planner-step planner-step--2">
      {/* Step Heading */}
      <div className="planner-step__header">
        <h3 className="planner-step__title">Tell us about your journey.</h3>
        <p className="planner-step__desc">
          Provide your preferred departure details, dates, and group size.
        </p>
      </div>

      <div className="planner-form-grid">
        {/* Starting Location */}
        <div className="planner-field">
          <label className="planner-label" htmlFor="planner-pickup">
            <MapPin size={15} className="planner-label__icon" />
            <span>Starting / Pickup Location</span>
          </label>
          <div className="planner-select-wrap">
            <select
              id="planner-pickup"
              value={travelDetails.pickupLocation}
              onChange={(e) => onUpdateDetails({ pickupLocation: e.target.value })}
              className="planner-select"
            >
              {pickupLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Travel Date */}
        <div className="planner-field">
          <label className="planner-label" htmlFor="planner-date">
            <Calendar size={15} className="planner-label__icon" />
            <span>Travel Date</span>
          </label>
          <div className="planner-date-group">
            <input
              type="date"
              id="planner-date"
              min={todayStr}
              value={travelDetails.startDate}
              disabled={travelDetails.isDateFlexible}
              onChange={(e) => {
                setErrorMsg('')
                onUpdateDetails({ startDate: e.target.value })
              }}
              className={`planner-date-input ${travelDetails.isDateFlexible ? 'is-disabled' : ''}`}
            />
            <label className="planner-sub-checkbox">
              <input
                type="checkbox"
                checked={travelDetails.isDateFlexible}
                onChange={(e) => {
                  setErrorMsg('')
                  onUpdateDetails({ isDateFlexible: e.target.checked })
                }}
              />
              <span>My dates are flexible</span>
            </label>
          </div>
        </div>
      </div>

      {/* Trip Duration Selector */}
      <div className="planner-field" style={{ marginTop: '22px' }}>
        <label className="planner-label">
          <Calendar size={15} className="planner-label__icon" />
          <span>Trip Duration</span>
        </label>
        <div className="planner-pill-group" role="radiogroup" aria-label="Select Trip Duration">
          {durationOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={travelDetails.duration === opt.id}
              onClick={() => onUpdateDetails({ duration: opt.id })}
              className={`planner-pill ${travelDetails.duration === opt.id ? 'is-active' : ''}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Number of Travellers Counters */}
      <div className="planner-field" style={{ marginTop: '22px' }}>
        <label className="planner-label">
          <Users size={15} className="planner-label__icon" />
          <span>Number of Travellers</span>
        </label>
        <div className="planner-counters-row">
          {/* Adults */}
          <div className="planner-counter-box">
            <div className="planner-counter-text">
              <span className="planner-counter-label">Adults</span>
              <span className="planner-counter-age">Age 12+ yrs</span>
            </div>
            <div className="planner-counter-controls">
              <button
                type="button"
                onClick={() => handleTravellerChange('adults', -1)}
                disabled={travelDetails.adults <= 1}
                className="planner-counter-btn"
                aria-label="Decrease Adults"
              >
                <Minus size={14} />
              </button>
              <span className="planner-counter-val">{travelDetails.adults}</span>
              <button
                type="button"
                onClick={() => handleTravellerChange('adults', 1)}
                className="planner-counter-btn"
                aria-label="Increase Adults"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Children */}
          <div className="planner-counter-box">
            <div className="planner-counter-text">
              <span className="planner-counter-label">Children</span>
              <span className="planner-counter-age">Age 2–11 yrs</span>
            </div>
            <div className="planner-counter-controls">
              <button
                type="button"
                onClick={() => handleTravellerChange('children', -1)}
                disabled={travelDetails.children <= 0}
                className="planner-counter-btn"
                aria-label="Decrease Children"
              >
                <Minus size={14} />
              </button>
              <span className="planner-counter-val">{travelDetails.children}</span>
              <button
                type="button"
                onClick={() => handleTravellerChange('children', 1)}
                className="planner-counter-btn"
                aria-label="Increase Children"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Infants */}
          <div className="planner-counter-box">
            <div className="planner-counter-text">
              <span className="planner-counter-label">Infants</span>
              <span className="planner-counter-age">Under 2 yrs</span>
            </div>
            <div className="planner-counter-controls">
              <button
                type="button"
                onClick={() => handleTravellerChange('infants', -1)}
                disabled={travelDetails.infants <= 0}
                className="planner-counter-btn"
                aria-label="Decrease Infants"
              >
                <Minus size={14} />
              </button>
              <span className="planner-counter-val">{travelDetails.infants}</span>
              <button
                type="button"
                onClick={() => handleTravellerChange('infants', 1)}
                className="planner-counter-btn"
                aria-label="Increase Infants"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Travel Group Type */}
      <div className="planner-field" style={{ marginTop: '22px' }}>
        <label className="planner-label">
          <Users2 size={15} className="planner-label__icon" />
          <span>Travel Group Style</span>
        </label>
        <div className="planner-pill-group" role="radiogroup" aria-label="Select Travel Group Type">
          {groupOptions.map((grp) => {
            const Icon = groupIcons[grp.icon] || User
            const isActive = travelDetails.groupType === grp.id
            return (
              <button
                key={grp.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => onUpdateDetails({ groupType: grp.id })}
                className={`planner-pill planner-pill--icon ${isActive ? 'is-active' : ''}`}
              >
                <Icon size={14} className="planner-pill__icon" />
                <span>{grp.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="planner-step__error" role="alert">
          {errorMsg}
        </div>
      )}

      {/* Footer Controls: Back & Continue */}
      <div className="planner-step__footer">
        <button type="button" onClick={onBack} className="planner-btn planner-btn--back">
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <button type="button" onClick={handleContinue} className="planner-btn planner-btn--next">
          <span>Continue to Preferences</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
