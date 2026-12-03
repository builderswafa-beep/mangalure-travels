import { useCallback, useEffect } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import PackageCard from './PackageCard'

export default function PackageCarousel({
  packages,
  onSelectPackage,
  setCarouselApi,
  onSlideChange,
  wishlist = [],
  onToggleWishlist
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
    loop: false,
    slidesToScroll: 1,
  })

  // Synchronize emblaApi with parent
  useEffect(() => {
    if (emblaApi && setCarouselApi) {
      setCarouselApi(emblaApi)
    }
  }, [emblaApi, setCarouselApi])

  // Track select event
  const onSelect = useCallback(() => {
    if (!emblaApi) return
    const index = emblaApi.selectedScrollSnap()
    if (onSlideChange) {
      onSlideChange(index, emblaApi)
    }
  }, [emblaApi, onSlideChange])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <div className="package-carousel" ref={emblaRef}>
      <div className="package-carousel__container">
        {packages.map((pkg) => (
          <div className="package-carousel__slide" key={pkg.id}>
            <PackageCard
              pkg={pkg}
              onSelect={onSelectPackage}
              isWishlisted={wishlist.includes(pkg.id)}
              onToggleWishlist={onToggleWishlist}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
