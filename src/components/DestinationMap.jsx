import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  LocateFixed,
  MapPin,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  Search,
  X
} from 'lucide-react'
import './DestinationMap.css'

const MANGALORE = { lat: 12.9141, lng: 74.856 }
const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'

const normalizeDestinations = (destinations) => {
  const seen = new Set()
  return (Array.isArray(destinations) ? destinations : []).reduce((valid, dest) => {
    if (!dest || dest.published === false || dest.coordinatesVerified === false) return valid
    const lat = Number(dest.coordinates?.lat)
    const lng = Number(dest.coordinates?.lng)
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return valid
    if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return valid
    const slug = dest.slug || dest.id
    if (!slug || seen.has(slug)) return valid
    seen.add(slug)
    valid.push({ ...dest, slug, lat, lng })
    return valid
  }, [])
}

const directionsUrl = (dest) =>
  `https://www.google.com/maps/dir/?api=1&origin=${MANGALORE.lat},${MANGALORE.lng}&destination=${dest.lat},${dest.lng}&travelmode=driving`

const locationLabel = (dest) =>
  [dest.district, dest.state || dest.region].filter(Boolean).join(', ')

const distanceLabel = (dest) => {
  if (dest.distanceFromMangalore) return dest.distanceFromMangalore
  const km = Number(dest.distanceKm)
  return Number.isFinite(km) ? `${km} km from Mangalore` : ''
}

const createPinIcon = (isOrigin, isSelected) =>
  L.divIcon({
    className: 'destination-map-icon',
    html: `<span class="destination-map-pin${isOrigin ? ' destination-map-pin--origin' : ''}${isSelected ? ' destination-map-pin--selected' : ''}"></span>`,
    iconSize: [30, 34],
    iconAnchor: [15, 31],
    popupAnchor: [0, -28]
  })

const createPopupContent = (dest, navigate) => {
  const popup = document.createElement('div')
  popup.className = 'destination-map-popup'

  if (dest.image) {
    const image = document.createElement('img')
    image.src = dest.image
    image.alt = dest.imageAlt || `${dest.name} destination`
    image.loading = 'lazy'
    image.className = 'destination-map-popup__image'
    image.addEventListener('error', () => image.remove(), { once: true })
    popup.appendChild(image)
  }

  const title = document.createElement('strong')
  title.className = 'destination-map-popup__title'
  title.textContent = dest.slug === 'mangalore' ? `${dest.name} · Starting point` : dest.name
  popup.appendChild(title)

  const location = locationLabel(dest)
  if (location) {
    const locationNode = document.createElement('span')
    locationNode.className = 'destination-map-popup__location'
    locationNode.textContent = location
    popup.appendChild(locationNode)
  }

  const distance = distanceLabel(dest)
  if (distance) {
    const distanceNode = document.createElement('span')
    distanceNode.className = 'destination-map-popup__distance'
    distanceNode.textContent = distance
    popup.appendChild(distanceNode)
  }

  const actions = document.createElement('div')
  actions.className = 'destination-map-popup__actions'

  const details = document.createElement('a')
  details.className = 'destination-map-popup__button destination-map-popup__button--primary'
  details.href = `/destinations/${encodeURIComponent(dest.slug)}`
  details.textContent = 'View Details'
  details.addEventListener('click', (event) => {
    event.preventDefault()
    navigate(details.getAttribute('href'))
  })
  actions.appendChild(details)

  const directions = document.createElement('a')
  directions.className = 'destination-map-popup__button destination-map-popup__button--outline'
  directions.href = directionsUrl(dest)
  directions.target = '_blank'
  directions.rel = 'noopener noreferrer'
  directions.textContent = 'Get Directions'
  actions.appendChild(directions)

  popup.appendChild(actions)
  return popup
}

export default function DestinationMap({
  destinations,
  title = 'Explore on Map',
  description = 'Explore destinations from Mangalore. Select a marker for location details and travel information.',
  variant = 'utility'
}) {
  const navigate = useNavigate()
  const validDestinations = useMemo(() => normalizeDestinations(destinations), [destinations])
  const defaultPointsRef = useRef([[MANGALORE.lat, MANGALORE.lng]])
  const mountedRef = useRef(false)
  const frameRef = useRef(null)
  const searchRef = useRef(null)
  const mapContainerRef = useRef(null)
  const mapRef = useRef(null)
  const tileLayerRef = useRef(null)
  const markerLayerRef = useRef(null)
  const markersRef = useRef(new Map())
  const userLocationLayerRef = useRef(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedSlug, setSelectedSlug] = useState(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLocating, setIsLocating] = useState(false)
  const [notice, setNotice] = useState('')
  const [tileFailed, setTileFailed] = useState(false)

  defaultPointsRef.current = validDestinations.length
    ? validDestinations.map((dest) => [dest.lat, dest.lng])
    : [[MANGALORE.lat, MANGALORE.lng]]

  const searchMatches = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return []
    return validDestinations
      .filter((dest) =>
        [dest.name, dest.shortName, dest.district, dest.region, dest.subtitle]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query))
      )
      .slice(0, 6)
  }, [searchQuery, validDestinations])

  const selectedDestination = validDestinations.find((dest) => dest.slug === selectedSlug)

  const fitDefaultView = useCallback((map) => {
    const points = defaultPointsRef.current
    map.setView([MANGALORE.lat, MANGALORE.lng], 7, { animate: false })
    if (points.length > 1) {
      map.fitBounds(L.latLngBounds(points), {
        padding: [28, 28],
        maxZoom: 8,
        animate: false
      })
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    const container = mapContainerRef.current
    if (typeof window === 'undefined' || !container || mapRef.current) return undefined

    const coarsePointer = L.Browser.mobile || window.matchMedia?.('(pointer: coarse)').matches
    const map = L.map(container, {
      center: [MANGALORE.lat, MANGALORE.lng],
      zoom: 7,
      minZoom: 6,
      maxZoom: 18,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: false,
      dragging: !coarsePointer,
      touchZoom: false,
      doubleClickZoom: true,
      boxZoom: true,
      keyboard: true,
      worldCopyJump: false,
      tap: false
    })

    const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: OSM_ATTRIBUTION,
      minZoom: 6,
      maxZoom: 19,
      maxNativeZoom: 19,
      tileSize: 256,
      zoomOffset: 0,
      noWrap: true,
      keepBuffer: 2,
      crossOrigin: true
    }).addTo(map)

    L.control.scale({ imperial: false, maxWidth: 110, position: 'bottomleft' }).addTo(map)

    fitDefaultView(map)

    mapRef.current = map
    tileLayerRef.current = tiles

    let tileErrors = 0
    const handleTileLoad = () => {
      tileErrors = 0
      if (mountedRef.current) setTileFailed(false)
    }
    const handleTileError = () => {
      tileErrors += 1
      if (tileErrors >= 3 && mountedRef.current) setTileFailed(true)
    }
    tiles.on('tileload', handleTileLoad)
    tiles.on('tileerror', handleTileError)

    const handleResize = () => {
      if (mapRef.current) mapRef.current.invalidateSize({ pan: false })
    }
    const resizeObserver = typeof window.ResizeObserver !== 'undefined'
      ? new window.ResizeObserver(handleResize)
      : null
    if (resizeObserver) resizeObserver.observe(frameRef.current || container)
    window.addEventListener('resize', handleResize)
    const frame = requestAnimationFrame(handleResize)

    return () => {
      mountedRef.current = false
      cancelAnimationFrame(frame)
      resizeObserver?.disconnect()
      window.removeEventListener('resize', handleResize)
      tiles.off('tileload', handleTileLoad)
      tiles.off('tileerror', handleTileError)
      map.off()
      map.remove()
      mapRef.current = null
      tileLayerRef.current = null
      markerLayerRef.current = null
      userLocationLayerRef.current = null
      markersRef.current.clear()
    }
  }, [fitDefaultView])

  useEffect(() => {
    const map = mapRef.current
    const container = mapContainerRef.current
    if (!map || !container) return undefined

    let lastZoomAt = 0
    const handleWheel = (event) => {
      if (!event.ctrlKey) return
      event.preventDefault()
      const now = Date.now()
      if (now - lastZoomAt < 180) return
      lastZoomAt = now
      map.setZoom(map.getZoom() + (event.deltaY < 0 ? 1 : -1), { animate: true })
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = document.fullscreenElement === frameRef.current
      setIsFullscreen(active)
      requestAnimationFrame(() => mapRef.current?.invalidateSize({ pan: false }))
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) setSearchOpen(false)
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !mountedRef.current) return

    if (markerLayerRef.current) map.removeLayer(markerLayerRef.current)
    markersRef.current.clear()

    const layer = L.layerGroup().addTo(map)
    validDestinations.forEach((dest) => {
      const isOrigin = dest.slug === 'mangalore'
      const marker = L.marker([dest.lat, dest.lng], {
        icon: createPinIcon(isOrigin, false),
        title: isOrigin ? `${dest.name} — starting point` : dest.name,
        alt: `${dest.name} map marker`,
        keyboard: true,
        riseOnHover: true,
        zIndexOffset: isOrigin ? 500 : 0
      })

      marker.bindPopup(createPopupContent(dest, navigate), {
        maxWidth: 260,
        minWidth: 220,
        autoPanPadding: [24, 24]
      })
      marker.on('click', () => {
        setSelectedSlug(dest.slug)
        setNotice('')
      })
      marker.addTo(layer)
      markersRef.current.set(dest.slug, marker)
    })

    markerLayerRef.current = layer
  }, [navigate, validDestinations])

  useEffect(() => {
    markersRef.current.forEach((marker, slug) => {
      marker.setIcon(createPinIcon(slug === 'mangalore', slug === selectedSlug))
    })
  }, [selectedSlug, validDestinations])

  const focusDestination = useCallback((dest) => {
    const map = mapRef.current
    if (!map) return
    setSearchQuery(dest.name)
    setSearchOpen(false)
    setSelectedSlug(dest.slug)
    setNotice('')
    const marker = markersRef.current.get(dest.slug)
    map.once('moveend', () => marker?.openPopup())
    map.flyTo([dest.lat, dest.lng], Math.max(map.getZoom(), 9), { duration: 0.55 })
  }, [])

  const resetView = () => {
    const map = mapRef.current
    if (!map) return
    setSelectedSlug(null)
    setSearchQuery('')
    setSearchOpen(false)
    setNotice('')
    fitDefaultView(map)
  }

  const retryTiles = () => {
    setTileFailed(false)
    tileLayerRef.current?.redraw()
    mapRef.current?.invalidateSize({ pan: false })
  }

  const toggleFullscreen = async () => {
    const frame = frameRef.current
    if (!frame) return
    setNotice('')
    try {
      if (document.fullscreenElement === frame) {
        await document.exitFullscreen()
      } else if (frame.requestFullscreen) {
        await frame.requestFullscreen()
      } else {
        setNotice('Fullscreen mode is not supported by this browser.')
      }
    } catch (error) {
      console.error('Unable to toggle destination map fullscreen:', error)
      setNotice('Fullscreen mode could not be opened.')
    }
  }

  const locateUser = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setNotice('Your browser does not support location detection.')
      return
    }

    setIsLocating(true)
    setNotice('')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (!mountedRef.current) return
        setIsLocating(false)
        const map = mapRef.current
        if (!map) return
        if (userLocationLayerRef.current) map.removeLayer(userLocationLayerRef.current)
        const position = [coords.latitude, coords.longitude]
        const accuracy = L.circle(position, {
          radius: Math.max(coords.accuracy || 0, 20),
          color: '#D4AF55',
          fillColor: '#D4AF55',
          fillOpacity: 0.12,
          weight: 1
        })
        const point = L.circleMarker(position, {
          radius: 7,
          color: '#FFFFFF',
          fillColor: '#073B35',
          fillOpacity: 1,
          weight: 3
        }).bindPopup('You are here')
        userLocationLayerRef.current = L.layerGroup([accuracy, point]).addTo(map)
        map.flyTo(position, Math.max(map.getZoom(), 10), { duration: 0.6 })
      },
      (error) => {
        if (!mountedRef.current) return
        setIsLocating(false)
        setNotice(
          error.code === error.PERMISSION_DENIED
            ? 'Location permission was declined. Enable it in your browser settings to use this feature.'
            : 'Your location could not be determined. Please try again.'
        )
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }
    )
  }

  const statusMessage = tileFailed
    ? 'Map tiles could not be loaded. Check your connection and retry.'
    : notice ||
      (selectedDestination
        ? `Selected: ${selectedDestination.name}`
        : validDestinations.length
          ? `Showing ${validDestinations.length} published destination locations`
          : 'No destinations with valid coordinates are available')

  return (
    <section className={`destination-map-card destination-map-card--${variant}`} aria-label={title}>
      <div className="destination-map-card__frame" ref={frameRef}>
        <div className="destination-map-card__header">
          <div className="destination-map-card__copy">
            <h2 className="destination-map-card__title">{title}</h2>
            <p className="destination-map-card__description">{description}</p>
          </div>

          <div className="destination-map-card__tools">
            <div className="destination-map-card__search" ref={searchRef}>
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value)
                  setSearchOpen(true)
                }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && searchMatches[0]) {
                    event.preventDefault()
                    focusDestination(searchMatches[0])
                  }
                  if (event.key === 'Escape') setSearchOpen(false)
                }}
                placeholder="Search destinations"
                aria-label="Search destinations on map"
                aria-autocomplete="list"
                aria-controls={`${variant}-destination-map-search-results`}
                aria-expanded={searchOpen && searchMatches.length > 0}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="destination-map-card__search-clear"
                  onClick={() => {
                    setSearchQuery('')
                    setSearchOpen(false)
                    setSelectedSlug(null)
                  }}
                  aria-label="Clear destination search"
                >
                  <X size={13} />
                </button>
              )}
              {searchOpen && searchMatches.length > 0 && (
                <div
                  id={`${variant}-destination-map-search-results`}
                  className="destination-map-card__results"
                  role="listbox"
                  aria-label="Matching destinations"
                >
                  {searchMatches.map((dest) => (
                    <button
                      key={dest.slug}
                      type="button"
                      role="option"
                      aria-selected={selectedSlug === dest.slug}
                      onClick={() => focusDestination(dest)}
                    >
                      <MapPin size={14} aria-hidden="true" />
                      <span>{dest.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className="destination-map-card__fullscreen"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit expanded map' : 'Open interactive map fullscreen'}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span>{isFullscreen ? 'Exit fullscreen' : 'Open Interactive Map'}</span>
            </button>
          </div>
        </div>

        <div className="destination-map-card__canvas-wrap">
          <div
            ref={mapContainerRef}
            className="destination-map-card__canvas"
            role="application"
            aria-label="Interactive OpenStreetMap of destinations around Mangalore"
          />

          <div className="destination-map-card__controls" aria-label="Map controls">
            <button type="button" onClick={() => mapRef.current?.zoomIn()} aria-label="Zoom in" title="Zoom in">
              <Plus size={16} />
            </button>
            <button type="button" onClick={() => mapRef.current?.zoomOut()} aria-label="Zoom out" title="Zoom out">
              <Minus size={16} />
            </button>
            <button type="button" onClick={resetView} aria-label="Reset map view" title="Reset map view">
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              onClick={locateUser}
              aria-label="Find my location"
              title="Find my location"
              disabled={isLocating}
            >
              <LocateFixed size={15} />
            </button>
          </div>

          <p className="destination-map-card__hint">Ctrl + scroll to zoom · Select a marker for details</p>
        </div>

        <div className="destination-map-card__status" aria-live="polite">
          <span className={tileFailed || notice ? 'destination-map-card__status--alert' : ''}>
            {statusMessage}
          </span>
          {tileFailed && (
            <button type="button" onClick={retryTiles} className="destination-map-card__retry">
              Retry tiles
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
