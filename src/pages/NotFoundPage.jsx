import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import {
  Compass,
  ArrowLeft,
  Home,
  MapPin,
  Luggage,
  BookOpen,
  Search,
  Phone
} from 'lucide-react'
import './NotFoundPage.css'

export default function NotFoundPage() {
  const navigate = useNavigate()
  const [searchVal, setSearchVal] = React.useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchVal.trim()) {
      navigate(`/travel-journal/search?q=${encodeURIComponent(searchVal.trim())}`)
    }
  }

  return (
    <div className="not-found-page">
      <Navbar />

      {/* Dark Forest Green Top Hero */}
      <section className="not-found-hero-section">
        <div className="not-found-container">
          <div className="not-found-badge">
            <Compass size={16} className="compass-spin" />
            <span>404 — OFF THE TRAIL</span>
          </div>

          <h1 className="not-found-code">404</h1>
          <h2 className="not-found-heading">Page Not Found</h2>
          <p className="not-found-description">
            The page you are looking for might have been moved, renamed, or never existed in our coastal journey.
            Don't worry — Mangalore has plenty of extraordinary places waiting for you.
          </p>

          {/* Quick Search inside hero */}
          <form className="not-found-search-form" onSubmit={handleSearch}>
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search destinations, packages, food, bus routes..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
            />
            <button type="submit" className="not-found-search-submit">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Light Cream Main Navigation Gateway */}
      <main className="not-found-content-section">
        <div className="not-found-container">
          <h3 className="not-found-gateway-title">Popular Destinations & Portals</h3>
          <p className="not-found-gateway-subtitle">Choose a destination below to resume your Mangalore holiday plans</p>

          <div className="not-found-links-grid">
            <Link to="/" className="nf-link-card">
              <Home size={22} className="nf-card-icon" />
              <div>
                <strong>Homepage</strong>
                <span>Return to the main cinematic showcase</span>
              </div>
            </Link>

            <Link to="/destinations" className="nf-link-card">
              <MapPin size={22} className="nf-card-icon" />
              <div>
                <strong>Destinations</strong>
                <span>Explore coastal Karnataka, Coorg &amp; Western Ghats</span>
              </div>
            </Link>

            <Link to="/packages" className="nf-link-card">
              <Luggage size={22} className="nf-card-icon" />
              <div>
                <strong>Tour Packages</strong>
                <span>Curated itineraries &amp; custom trip planner</span>
              </div>
            </Link>

            <Link to="/explore" className="nf-link-card">
              <Compass size={22} className="nf-card-icon" />
              <div>
                <strong>Explore Mangalore</strong>
                <span>City directory, food, buses &amp; attractions</span>
              </div>
            </Link>

            <Link to="/travel-journal" className="nf-link-card">
              <BookOpen size={22} className="nf-card-icon" />
              <div>
                <strong>Travel Journal</strong>
                <span>Local news, trek guides &amp; live alerts</span>
              </div>
            </Link>

            <Link to="/contact" className="nf-link-card">
              <Phone size={22} className="nf-card-icon" />
              <div>
                <strong>Contact &amp; Support</strong>
                <span>Speak directly with our local travel team</span>
              </div>
            </Link>
          </div>

          <div className="not-found-actions">
            <button
              type="button"
              className="btn-back-prev"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft size={16} />
              <span>Go Back to Previous Page</span>
            </button>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
