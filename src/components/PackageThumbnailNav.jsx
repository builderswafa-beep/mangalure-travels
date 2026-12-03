import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function PackageThumbnailNav({
  packages,
  selectedIndex,
  onSelectThumbnail,
  onPrev,
  onNext,
  canPrev,
  canNext
}) {
  const scrollContainerRef = useRef(null)

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const amount = direction === 'left' ? -220 : 220
      scrollContainerRef.current.scrollBy({ left: amount, behavior: 'smooth' })
    }
  }

  return (
    <div className="pkg-thumb-nav" aria-label="Package thumbnail quick navigation">
      {/* Left nav button */}
      <button 
        className="pkg-thumb-nav__arrow"
        onClick={() => {
          onPrev()
          handleScroll('left')
        }}
        disabled={!canPrev}
        aria-label="Previous thumbnail package"
      >
        <ChevronLeft size={16} />
      </button>

      {/* Thumbnails track */}
      <div 
        className="pkg-thumb-nav__track" 
        ref={scrollContainerRef}
        role="tablist"
      >
        {packages.map((pkg, idx) => {
          const isActive = idx === selectedIndex
          return (
            <button
              key={pkg.id}
              role="tab"
              aria-selected={isActive}
              className={`pkg-thumb-item ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectThumbnail(idx)}
              aria-label={`Jump to package ${pkg.title}`}
              title={pkg.title}
            >
              <img 
                src={pkg.image} 
                alt={pkg.title}
                className="pkg-thumb-item__img" 
                loading="lazy"
              />
            </button>
          )
        })}
      </div>

      {/* Right nav button */}
      <button 
        className="pkg-thumb-nav__arrow"
        onClick={() => {
          onNext()
          handleScroll('right')
        }}
        disabled={!canNext}
        aria-label="Next thumbnail package"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  )
}
