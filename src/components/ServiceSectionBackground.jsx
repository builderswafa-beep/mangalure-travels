import { forwardRef } from 'react'
import coastalBg from '../assets/services-cinematic-coastal-bg.jpg'

const ServiceSectionBackground = forwardRef(function ServiceSectionBackground(props, ref) {
  return (
    <div className="services-bg-wrap" aria-hidden="true">
      {/* ── Scroll-responsive Parallax & Zoom Photographic Layer ── */}
      <div 
        className="services-bg-photo-layer" 
        ref={ref}
        style={{ backgroundImage: `url(${coastalBg})` }}
      />

      {/* ── Balanced Forest-Green & Coastal-Teal Gradient Overlay ── */}
      <div className="services-bg-gradient-overlay" />

      {/* ── Natural Section Boundary Vignette ── */}
      <div className="services-bg-boundary-vignette" />
    </div>
  )
})

export default ServiceSectionBackground
