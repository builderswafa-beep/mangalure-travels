import { Waves, Mountain, Landmark, Leaf } from 'lucide-react'

const categories = [
  { id: 'beaches', label: 'Beaches', icon: Waves },
  { id: 'hills', label: 'Hills', icon: Mountain },
  { id: 'heritage', label: 'Heritage', icon: Landmark },
  { id: 'nature', label: 'Nature', icon: Leaf },
]

export default function PackageCategoryFilter({ activeCategory, onSelectCategory }) {
  return (
    <div className="pkg-filter-container" role="tablist" aria-label="Filter tour packages by category">
      {categories.map((cat) => {
        const IconComponent = cat.icon
        const isActive = activeCategory === cat.id

        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={isActive}
            className={`pkg-filter-btn ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelectCategory(isActive ? 'all' : cat.id)}
            aria-label={`Filter by ${cat.label} packages`}
          >
            <div className="pkg-filter-btn__icon-wrap">
              <IconComponent size={20} strokeWidth={2} />
            </div>
            <span className="pkg-filter-btn__label">{cat.label}</span>
          </button>
        )
      })}
    </div>
  )
}
