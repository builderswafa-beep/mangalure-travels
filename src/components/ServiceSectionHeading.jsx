export default function ServiceSectionHeading() {
  return (
    <div className="services-heading-wrap">
      {/* Eyebrow: — TRAVEL SERVICES — */}
      <div className="services-eyebrow">
        <span className="services-eyebrow__dash" aria-hidden="true" />
        <span>TRAVEL SERVICES</span>
        <span className="services-eyebrow__dash" aria-hidden="true" />
      </div>

      {/* Main H2 Heading & Secondary Accent Heading */}
      <h2 className="services-heading">
        <span className="services-heading__main">Complete Travel Solutions</span>
        <span className="services-heading__accent">from Mangalore</span>
      </h2>

      {/* Supporting Description */}
      <p className="services-description">
        From local sightseeing to customized holidays, discover end-to-end travel services designed to make your journey comfortable, memorable and affordable.
      </p>
    </div>
  )
}
