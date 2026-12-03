import ServiceCard from './ServiceCard'

export default function ServiceGrid({ services, onSelectService }) {
  // Display exactly 2 rows on desktop (4 cards per row = 8 cards, removing the rest)
  const displayedServices = services.slice(0, 8)

  return (
    <div className="services-grid" role="list" aria-label="Our Travel Services">
      {displayedServices.map((service) => (
        <div className="services-grid__item" key={service.id} role="listitem">
          <ServiceCard service={service} onSelect={onSelectService} />
        </div>
      ))}
    </div>
  )
}
