import { Calendar, Car, BedDouble, BookOpen } from 'lucide-react'
import { travelInfoBlocks } from '../data/mangaloreTourismData'

const blockIcons = {
  Calendar,
  Car,
  BedDouble,
  BookOpen
}

export default function TravelInformationBar({ onNavigate }) {
  const handleBlockClick = (block, e) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate(block.link)
    } else {
      window.location.hash = `#${block.link}`
    }
  }

  return (
    <section className="travel-info-bar" aria-label="Practical Travel Information for Mangalore">
      <div className="travel-info-bar__grid">
        {travelInfoBlocks.map((block) => {
          const Icon = blockIcons[block.icon] || Calendar
          return (
            <a
              key={block.id}
              href={block.link}
              onClick={(e) => handleBlockClick(block, e)}
              className="travel-info-item"
              aria-label={`${block.title}: ${block.subtitle}`}
            >
              <div className="travel-info-item__icon-wrap" aria-hidden="true">
                <Icon size={24} strokeWidth={1.8} className="travel-info-item__icon" />
              </div>

              <div className="travel-info-item__text">
                <h4 className="travel-info-item__title">{block.title}</h4>
                <p className="travel-info-item__sub">{block.subtitle}</p>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
