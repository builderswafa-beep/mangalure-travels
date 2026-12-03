import { Check } from 'lucide-react'

export default function TripProgressIndicator({ currentStep, onStepClick }) {
  const steps = [
    { number: 1, label: 'Destinations' },
    { number: 2, label: 'Travel Details' },
    { number: 3, label: 'Preferences' }
  ]

  return (
    <nav className="trip-progress" aria-label="Customization Steps Progress">
      <ol className="trip-progress__list">
        {steps.map((step, idx) => {
          const isCompleted = currentStep > step.number
          const isActive = currentStep === step.number
          const isUpcoming = currentStep < step.number

          return (
            <li
              key={step.number}
              className={`trip-progress__item ${
                isActive ? 'is-active' : isCompleted ? 'is-completed' : 'is-upcoming'
              }`}
            >
              <button
                type="button"
                onClick={() => isCompleted && onStepClick && onStepClick(step.number)}
                className="trip-progress__step-btn"
                disabled={isUpcoming}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`Step ${step.number}: ${step.label} ${
                  isCompleted ? '(Completed, click to edit)' : isActive ? '(Current Step)' : ''
                }`}
              >
                <span className="trip-progress__circle">
                  {isCompleted ? <Check size={14} strokeWidth={3} /> : step.number}
                </span>
                <span className="trip-progress__label">{step.label}</span>
              </button>

              {/* Connecting line between steps */}
              {idx < steps.length - 1 && (
                <div
                  className={`trip-progress__line ${
                    currentStep > step.number ? 'is-filled' : ''
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
