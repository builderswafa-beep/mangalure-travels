import { useState, useMemo, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin,
  Star,
  Layers,
  Locate,
  ArrowRight,
  Search,
  Filter,
  CheckCircle2,
  Navigation
} from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import './ExploreCityMapPage.css'

export default function ExploreCityMapPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedListing, setSelectedListing] = useState(null)

  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersGroupRef = useRef(null)

  const allListings = useMemo(() => exploreMangaloreService.getListings(), [])

  const categories = [
    { id: 'all', label: 'All Places' },
    { id: 'beaches', label: 'Beaches' },
    { id: 'places-to-visit', label: 'Places to Visit' },
    { id: 'religious-places', label: 'Temples & Churches' },
    { id: 'shopping-and-malls', label: 'Shopping' },
    { id: 'healthcare', label: 'Healthcare' }
  ]

  // Filter listings
  const filteredListings = useMemo(() => {
    return allListings.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory
      const matchesSearch =
        !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.locality.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCat && matchesSearch
    })
  }, [allListings, activeCategory, searchQuery])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Interactive City Map of Mangalore | Explore Mangalore'
  }, [])

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [12.8715, 74.8415],
        zoom: 12,
        zoomControl: true
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map)

      markersGroupRef.current = L.layerGroup().addTo(map)
      mapInstanceRef.current = map
    }

    // Refresh markers based on filteredListings
    if (markersGroupRef.current && mapInstanceRef.current) {
      markersGroupRef.current.clearLayers()

      filteredListings.forEach((item) => {
        const coords = item.coordinates || { lat: 12.8715, lng: 74.8415 }

        const customIcon = L.divIcon({
          className: 'map-custom-marker',
          html: `<div style="background-color: #073B35; color: #FFF; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2.5px solid #FFF; box-shadow: 0 4px 10px rgba(0,0,0,0.3); font-weight: bold; font-size: 13px;">📍</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 32]
        })

        const marker = L.marker([coords.lat, coords.lng], { icon: customIcon })
          .bindPopup(`
            <div style="font-family: sans-serif; padding: 2px;">
              <h4 style="margin: 0 0 4px 0; font-size: 14px; font-weight: bold; color: #18352F;">${item.name}</h4>
              <p style="margin: 0 0 6px 0; font-size: 12px; color: #64748B;">${item.locality}</p>
              <a href="/explore-mangalore/place/${item.slug}" style="display: inline-block; background: #073B35; color: #FFF; padding: 4px 10px; border-radius: 4px; font-size: 11px; text-decoration: none; font-weight: bold;">View Details →</a>
            </div>
          `)
          .addTo(markersGroupRef.current)

        marker.on('click', () => {
          setSelectedListing(item)
        })
      })
    }
  }, [filteredListings])

  const handleFocusPlace = (item) => {
    setSelectedListing(item)
    if (mapInstanceRef.current && item.coordinates) {
      mapInstanceRef.current.flyTo([item.coordinates.lat, item.coordinates.lng], 15, { duration: 1.2 })
    }
  }

  const handleLocateMe = () => {
    if (navigator.geolocation && mapInstanceRef.current) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords
          mapInstanceRef.current.flyTo([latitude, longitude], 14, { duration: 1 })
          L.marker([latitude, longitude], {
            icon: L.divIcon({
              className: 'user-loc-marker',
              html: `<div style="background-color: #2563EB; width: 18px; height: 18px; border-radius: 50%; border: 3px solid #FFF; box-shadow: 0 0 0 6px rgba(37,99,235,0.25);"></div>`,
              iconSize: [18, 18],
              iconAnchor: [9, 9]
            })
          })
            .addTo(mapInstanceRef.current)
            .bindPopup('<b>Your Current Location</b>')
            .openPopup()
        },
        () => {
          alert('Unable to retrieve location. Please check browser location permissions.')
        }
      )
    }
  }

  return (
    <div className="city-map-page">
      <Navbar />

      {/* ── Topbar Breadcrumbs ────────────────────────────────────── */}
      <div className="city-map-topbar">
        <div className="map-page-container">
          <nav className="map-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">/</span>
            <span className="current">Interactive City Map</span>
          </nav>
        </div>
      </div>

      {/* ── Interactive Map Application Container ─────────────────── */}
      <div className="city-map-app-layout">
        {/* Left Side: Places Directory Sidebar */}
        <aside className="city-map-sidebar">
          <div className="map-sidebar-header">
            <h1 className="map-sidebar-title">Mangalore City Map</h1>
            <p className="map-sidebar-sub">Explore verified landmarks, beaches, and attractions on an interactive live map.</p>

            {/* Search */}
            <div className="map-search-box">
              <Search size={15} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search place on map..."
                aria-label="Search places on map"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="map-filter-pills">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`map-cat-btn ${activeCategory === c.id ? 'map-cat-btn--active' : ''}`}
                  onClick={() => setActiveCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Places List */}
          <div className="map-sidebar-list">
            <span className="results-count-badge">{filteredListings.length} Places Found</span>
            {filteredListings.map((item) => (
              <div
                key={item.id}
                className={`map-listing-row ${selectedListing?.id === item.id ? 'map-listing-row--selected' : ''}`}
                onClick={() => handleFocusPlace(item)}
              >
                <img src={item.image} alt={item.name} className="map-row-img" />
                <div className="map-row-info">
                  <h4>{item.name}</h4>
                  <div className="map-row-meta">
                    <MapPin size={12} />
                    <span>{item.locality}</span>
                  </div>
                  <div className="map-row-bottom">
                    <span className="map-row-rating">★ {item.rating || 4.8}</span>
                    <Link to={`/explore-mangalore/place/${item.slug}`} className="map-row-link">
                      Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Side: Map Canvas */}
        <div className="city-map-canvas-wrap">
          <iframe
            title={selectedListing ? `${selectedListing.name} — Mangalore Map` : 'Interactive City Map of Mangalore'}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              selectedListing
                ? selectedListing.coordinates
                  ? `${selectedListing.coordinates.lat},${selectedListing.coordinates.lng}`
                  : `${selectedListing.name}, ${selectedListing.locality || 'Mangaluru'}, Karnataka`
                : 'Mangaluru, Dakshina Kannada, Karnataka'
            )}&t=&z=${selectedListing ? 15 : 12}&ie=UTF8&iwloc=&output=embed`}
            className="city-leaflet-map-canvas"
            style={{ border: 0, width: '100%', height: '100%', minHeight: '560px' }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Floating Controls */}
          <div className="map-floating-controls">
            <button
              type="button"
              className="map-float-btn"
              onClick={handleLocateMe}
              title="Find My Location"
              aria-label="Locate me on map"
            >
              <Locate size={18} />
            </button>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
