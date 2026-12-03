import { useState } from 'react'
import {
  Waves,
  Mountain,
  Landmark,
  Leaf,
  Compass,
  Utensils,
  Drama,
  Sparkles,
  ShoppingBag,
  Smile,
  Check,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Send,
  MessageCircle
} from 'lucide-react'
import {
  interestOptions,
  budgetOptions,
  accommodationOptions,
  transportationOptions
} from '../data/customPackageData'

const interestIcons = {
  Waves,
  Mountain,
  Landmark,
  Leaf,
  Compass,
  Utensils,
  Drama,
  Sparkles,
  ShoppingBag,
  Smile
}

export default function Step3Preferences({
  preferences,
  onUpdatePreferences,
  contactInfo,
  onUpdateContact,
  onBack,
  onSubmit,
  onWhatsAppSubmit,
  isSubmitting
}) {
  const [errors, setErrors] = useState({})

  const handleInterestToggle = (id) => {
    const current = preferences.interests || []
    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]
    onUpdatePreferences({ interests: updated })
  }

  const validate = () => {
    const newErrors = {}
    if (!contactInfo.name || contactInfo.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.'
    }
    const cleanPhone = contactInfo.phone.replace(/[^0-9]/g, '')
    if (!cleanPhone || cleanPhone.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit mobile or WhatsApp number.'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      onSubmit()
    }
  }

  const handleWhatsApp = (e) => {
    e.preventDefault()
    if (validate()) {
      onWhatsAppSubmit()
    }
  }

  return (
    <div className="planner-step planner-step--3">
      {/* Step Heading */}
      <div className="planner-step__header">
        <h3 className="planner-step__title">Make it your kind of holiday.</h3>
        <p className="planner-step__desc">
          Select your travel interests, comfort preferences, and contact details.
        </p>
      </div>

      {/* Travel Interests (Multi-Select) */}
      <div className="planner-field">
        <label className="planner-label">
          <Sparkles size={15} className="planner-label__icon" />
          <span>Travel Interests (Select all that apply)</span>
        </label>
        <div className="planner-pill-group" role="group" aria-label="Select Travel Interests">
          {interestOptions.map((item) => {
            const Icon = interestIcons[item.icon] || Sparkles
            const isChecked = (preferences.interests || []).includes(item.id)
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isChecked}
                onClick={() => handleInterestToggle(item.id)}
                className={`planner-pill planner-pill--icon ${isChecked ? 'is-active' : ''}`}
              >
                <Icon size={14} className="planner-pill__icon" />
                <span>{item.label}</span>
                {isChecked && <Check size={12} strokeWidth={3} className="planner-pill__check" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Budget Preferences */}
      <div className="planner-field" style={{ marginTop: '22px' }}>
        <label className="planner-label">
          <span>Budget Comfort Tier</span>
        </label>
        <div className="planner-budget-grid">
          {budgetOptions.map((b) => {
            const isSelected = preferences.budgetTier === b.id
            return (
              <div
                key={b.id}
                role="radio"
                tabIndex={0}
                aria-checked={isSelected}
                onClick={() => onUpdatePreferences({ budgetTier: b.id })}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    onUpdatePreferences({ budgetTier: b.id })
                  }
                }}
                className={`planner-budget-card ${isSelected ? 'is-selected' : ''}`}
              >
                <div className="planner-budget-card__header">
                  <span className="planner-budget-card__title">{b.label}</span>
                  <span className={`planner-budget-card__radio ${isSelected ? 'is-checked' : ''}`} />
                </div>
                <p className="planner-budget-card__sub">{b.subtext}</p>
                <span className="planner-budget-card__est">{b.estimate}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Accommodation & Transportation Selectors */}
      <div className="planner-form-grid" style={{ marginTop: '22px' }}>
        {/* Accommodation */}
        <div className="planner-field">
          <label className="planner-label" htmlFor="planner-stay">
            <span>Accommodation Preference</span>
          </label>
          <div className="planner-select-wrap">
            <select
              id="planner-stay"
              value={preferences.accommodation}
              onChange={(e) => onUpdatePreferences({ accommodation: e.target.value })}
              className="planner-select"
            >
              {accommodationOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Transportation */}
        <div className="planner-field">
          <label className="planner-label" htmlFor="planner-vehicle">
            <span>Vehicle / Transportation</span>
          </label>
          <div className="planner-select-wrap">
            <select
              id="planner-vehicle"
              value={preferences.transportation}
              onChange={(e) => onUpdatePreferences({ transportation: e.target.value })}
              className="planner-select"
            >
              {transportationOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Special Requirements Textarea */}
      <div className="planner-field" style={{ marginTop: '20px' }}>
        <label className="planner-label" htmlFor="planner-notes">
          <span>Special Requirements or Sightseeing Requests (Optional)</span>
        </label>
        <textarea
          id="planner-notes"
          rows={2}
          value={preferences.specialRequests || ''}
          onChange={(e) => onUpdatePreferences({ specialRequests: e.target.value })}
          placeholder="E.g., Senior citizen friendly, beachside candlelit dinner, specific temple darshan timings, pure vegetarian food..."
          className="planner-textarea"
        />
      </div>

      {/* Contact Information Form */}
      <div className="planner-contact-section">
        <h4 className="planner-contact-h4">Where should we send your customized itinerary?</h4>

        <div className="planner-form-grid">
          {/* Full Name */}
          <div className="planner-field">
            <label className="planner-label" htmlFor="planner-name">
              <span>Full Name *</span>
            </label>
            <input
              type="text"
              id="planner-name"
              value={contactInfo.name}
              onChange={(e) => {
                setErrors((prev) => ({ ...prev, name: '' }))
                onUpdateContact({ name: e.target.value })
              }}
              placeholder="E.g., Rohan Shetty"
              className={`planner-input ${errors.name ? 'is-error' : ''}`}
              required
            />
            {errors.name && <span className="planner-error-msg">{errors.name}</span>}
          </div>

          {/* WhatsApp / Phone */}
          <div className="planner-field">
            <label className="planner-label" htmlFor="planner-phone">
              <span>WhatsApp / Mobile Number *</span>
            </label>
            <div className="planner-phone-wrap">
              <span className="planner-phone-prefix">+91</span>
              <input
                type="tel"
                id="planner-phone"
                value={contactInfo.phone}
                onChange={(e) => {
                  setErrors((prev) => ({ ...prev, phone: '' }))
                  onUpdateContact({ phone: e.target.value })
                }}
                placeholder="98765 43210"
                className={`planner-input planner-input--phone ${
                  errors.phone ? 'is-error' : ''
                }`}
                required
              />
            </div>
            {errors.phone && <span className="planner-error-msg">{errors.phone}</span>}
          </div>
        </div>

        {/* Optional Email */}
        <div className="planner-field" style={{ marginTop: '14px' }}>
          <label className="planner-label" htmlFor="planner-email">
            <span>Email Address (Optional)</span>
          </label>
          <input
            type="email"
            id="planner-email"
            value={contactInfo.email || ''}
            onChange={(e) => onUpdateContact({ email: e.target.value })}
            placeholder="E.g., rohan@example.com"
            className="planner-input"
          />
        </div>

        {/* Privacy Note */}
        <div className="planner-privacy-note">
          <ShieldCheck size={14} className="planner-privacy-icon" />
          <span>
            We respect your privacy. No spam. Your phone number is used exclusively to send your
            customized itinerary and quotation.
          </span>
        </div>
      </div>

      {/* Footer Controls: Back & Final CTAs */}
      <div className="planner-step__footer planner-step__footer--step3">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="planner-btn planner-btn--back"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <div className="planner-step__ctas-group">
          {/* WhatsApp Direct Option */}
          <button
            type="button"
            onClick={handleWhatsApp}
            disabled={isSubmitting}
            className="planner-btn planner-btn--whatsapp"
            aria-label="Continue customization on WhatsApp"
          >
            <MessageCircle size={16} />
            <span>Continue on WhatsApp</span>
          </button>

          {/* Primary Submission CTA */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="planner-btn planner-btn--submit"
            aria-label="Submit custom package request"
          >
            {isSubmitting ? (
              <span>Preparing Itinerary...</span>
            ) : (
              <>
                <span>Request My Custom Package</span>
                <Send size={15} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
