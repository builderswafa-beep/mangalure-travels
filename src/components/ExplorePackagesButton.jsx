import { useRef, useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { attachMagneticEffect } from '../utils/motion'

export default function ExplorePackagesButton({ onClick }) {
  const btnRef = useRef(null)

  useEffect(() => {
    return attachMagneticEffect(btnRef.current, { maxOffset: 4 })
  }, [])

  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault()
      onClick()
    }
  }

  return (
    <a 
      ref={btnRef}
      href="#packages" 
      className="explore-packages-btn btn--magnetic btn--shimmer"
      onClick={handleClick}
      aria-label="Explore all customized tour packages"
    >
      <span className="explore-packages-btn__text">Explore All Packages</span>
      <span className="explore-packages-btn__icon">
        <ArrowUpRight size={18} strokeWidth={2.4} />
      </span>
    </a>
  )
}
