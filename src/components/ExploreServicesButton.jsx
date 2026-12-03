import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { attachMagneticEffect } from '../utils/motion'

export default function ExploreServicesButton() {
  const btnRef = useRef(null)

  useEffect(() => {
    return attachMagneticEffect(btnRef.current, { maxOffset: 4 })
  }, [])

  return (
    <div className="services-bottom-cta-wrap">
      <Link
        ref={btnRef}
        to="/packages"
        className="explore-services-btn btn--magnetic"
        aria-label="Explore all tour packages and travel services"
      >
        <span>Explore All Services</span>
        <ArrowRight size={16} strokeWidth={2.2} className="explore-services-btn__arrow cta-arrow-icon" />
      </Link>
    </div>
  )
}
