import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function CarouselControls({
  currentIndex,
  totalItems,
  canScrollPrev,
  canScrollNext,
  onPrev,
  onNext,
  progress = 0
}) {
  const currentFormatted = String(Math.min(currentIndex + 1, totalItems)).padStart(2, '0')
  const totalFormatted = String(totalItems).padStart(2, '0')

  return (
    <div className="carousel-controls" aria-label="Tour packages carousel navigation">
      {/* Circular Arrows */}
      <div className="carousel-controls__arrows">
        <button
          className="carousel-ctrl-btn"
          onClick={onPrev}
          disabled={!canScrollPrev}
          aria-label="Previous package"
          title="Previous package"
        >
          <ChevronLeft size={18} strokeWidth={2.2} />
        </button>

        <button
          className="carousel-ctrl-btn"
          onClick={onNext}
          disabled={!canScrollNext}
          aria-label="Next package"
          title="Next package"
        >
          <ChevronRight size={18} strokeWidth={2.2} />
        </button>
      </div>

      {/* Dynamic Counter */}
      <div className="carousel-controls__counter" aria-live="polite">
        <span className="carousel-controls__counter-current">{currentFormatted}</span>
        <span className="carousel-controls__counter-slash">/</span>
        <span className="carousel-controls__counter-total">{totalFormatted}</span>
      </div>

      {/* Animated Segmented / Linear Progress Indicator */}
      <div className="carousel-controls__progress" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
        <div 
          className="carousel-controls__progress-fill" 
          style={{ width: `${Math.max(12, Math.min(100, progress * 100))}%` }}
        />
      </div>
    </div>
  )
}
