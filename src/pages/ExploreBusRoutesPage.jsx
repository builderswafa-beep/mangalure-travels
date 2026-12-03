import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Bus,
  Search,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
  Compass,
  CheckCircle2,
  AlertCircle,
  Navigation,
  ArrowRightLeft,
  Info
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import './ExploreBusRoutesPage.css'

export default function ExploreBusRoutesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [originFilter, setOriginFilter] = useState('all')
  const [destFilter, setDestFilter] = useState('all')

  const allRoutes = useMemo(() => exploreMangaloreService.getBusRoutes(), [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Mangalore City Bus Routes, Numbers & Timings | Transit Directory'
  }, [])

  // Extract unique origins and destinations
  const origins = useMemo(() => {
    const set = new Set()
    allRoutes.forEach((r) => {
      if (r.origin) set.add(r.origin.trim())
    })
    return Array.from(set).sort()
  }, [allRoutes])

  const destinations = useMemo(() => {
    const set = new Set()
    allRoutes.forEach((r) => {
      if (r.destination) set.add(r.destination.trim())
    })
    return Array.from(set).sort()
  }, [allRoutes])

  // Filter routes
  const filteredRoutes = useMemo(() => {
    return allRoutes.filter((r) => {
      const matchOrigin = originFilter === 'all' ||
        (r.origin && r.origin.toLowerCase().includes(originFilter.toLowerCase())) ||
        r.routeStops?.some(s => s.name && s.name.toLowerCase().includes(originFilter.toLowerCase()))

      const matchDest = destFilter === 'all' ||
        (r.destination && r.destination.toLowerCase().includes(destFilter.toLowerCase())) ||
        r.routeStops?.some(s => s.name && s.name.toLowerCase().includes(destFilter.toLowerCase()))
      
      let matchQuery = true
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim()
        matchQuery =
          (r.routeNumber && r.routeNumber.toLowerCase().includes(q)) ||
          (r.name && r.name.toLowerCase().includes(q)) ||
          (r.origin && r.origin.toLowerCase().includes(q)) ||
          (r.destination && r.destination.toLowerCase().includes(q)) ||
          (r.via && r.via.toLowerCase().includes(q)) ||
          (r.routeStops && r.routeStops.some((s) => s.name && s.name.toLowerCase().includes(q)))
      }

      return Boolean(matchOrigin && matchDest && matchQuery)
    })
  }, [allRoutes, originFilter, destFilter, searchQuery])

  return (
    <div className="bus-dir-page">
      <Navbar />

      {/* ── Breadcrumb Bar ────────────────────────────────────────── */}
      <div className="bus-dir-topbar">
        <div className="bus-dir-container">
          <nav className="bus-dir-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">/</span>
            <Link to="/explore-mangalore/services/city-buses">Transport</Link>
            <span className="sep">/</span>
            <span className="current">City Bus Routes</span>
          </nav>
        </div>
      </div>

      {/* ── Hero Header ───────────────────────────────────────────── */}
      <header className="bus-dir-hero">
        <div className="bus-dir-container bus-dir-hero__content">
          <div className="bus-dir-eyebrow">
            <Bus size={14} />
            <span>MANGALORE PUBLIC & PRIVATE BUS DIRECTORY</span>
          </div>

          <h1 className="bus-dir-title">
            Mangalore City Bus Routes & Timings
          </h1>
          <p className="bus-dir-desc">
            Search verified route numbers, frequencies, fares, and stop sequences connecting State Bank, KSRTC Bejai, Surathkal, Kadri, Panambur, Pilikula, and Ullal.
          </p>

          <div className="bus-dir-stats-row">
            <div className="bus-dir-stat">
              <span className="num">{allRoutes.length}+</span>
              <span className="lbl">Verified Routes</span>
            </div>
            <div className="bus-dir-stat-sep" />
            <div className="bus-dir-stat">
              <span className="num">5–10 min</span>
              <span className="lbl">Peak Frequency</span>
            </div>
            <div className="bus-dir-stat-sep" />
            <div className="bus-dir-stat">
              <span className="num">₹10–₹25</span>
              <span className="lbl">Average Fare</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Route Finder & Controls ───────────────────────────────── */}
      <section className="bus-dir-controls-sec">
        <div className="bus-dir-container">
          <div className="bus-dir-finder-card">
            <div className="bus-dir-finder-header">
              <h2 className="finder-title">Find Bus Connecting Two Areas</h2>
              <span className="finder-sub">Select your departure point and destination</span>
            </div>

            <div className="bus-dir-finder-grid">
              {/* Origin */}
              <div className="finder-field">
                <label htmlFor="origin-select">Departure (From):</label>
                <div className="select-wrap">
                  <MapPin size={15} className="field-icon" />
                  <select
                    id="origin-select"
                    value={originFilter}
                    onChange={(e) => setOriginFilter(e.target.value)}
                  >
                    <option value="all">All Origins (State Bank, Bejai, etc.)</option>
                    {origins.map((orig, i) => (
                      <option key={i} value={orig}>{orig}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Destination */}
              <div className="finder-field">
                <label htmlFor="dest-select">Destination (To):</label>
                <div className="select-wrap">
                  <Navigation size={15} className="field-icon" />
                  <select
                    id="dest-select"
                    value={destFilter}
                    onChange={(e) => setDestFilter(e.target.value)}
                  >
                    <option value="all">All Destinations (Surathkal, Panambur...)</option>
                    {destinations.map((dest, i) => (
                      <option key={i} value={dest}>{dest}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Search by Number or Keyword */}
              <div className="finder-field finder-field--search">
                <label htmlFor="bus-search">Or Search Route / Stop:</label>
                <div className="select-wrap">
                  <Search size={15} className="field-icon" />
                  <input
                    id="bus-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Route number (e.g. 15, 27) or via area..."
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="clear-btn"
                      onClick={() => setSearchQuery('')}
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Quick popular routes chips */}
            <div className="quick-bus-chips">
              <span className="quick-label">Popular Destinations:</span>
              <button
                type="button"
                className="bus-chip-btn"
                onClick={() => { setSearchQuery('Panambur'); setOriginFilter('all'); setDestFilter('all'); }}
              >
                Panambur Beach
              </button>
              <button
                type="button"
                className="bus-chip-btn"
                onClick={() => { setSearchQuery('Surathkal'); setOriginFilter('all'); setDestFilter('all'); }}
              >
                Surathkal (Route 15)
              </button>
              <button
                type="button"
                className="bus-chip-btn"
                onClick={() => { setSearchQuery('Pilikula'); setOriginFilter('all'); setDestFilter('all'); }}
              >
                Pilikula (Route 3)
              </button>
              <button
                type="button"
                className="bus-chip-btn"
                onClick={() => { setSearchQuery('Mangaladevi'); setOriginFilter('all'); setDestFilter('all'); }}
              >
                Mangaladevi (Route 27)
              </button>
              <button
                type="button"
                className="bus-chip-btn"
                onClick={() => { setSearchQuery('Ullal'); setOriginFilter('all'); setDestFilter('all'); }}
              >
                Ullal (Route 44)
              </button>
              {(searchQuery || originFilter !== 'all' || destFilter !== 'all') && (
                <button
                  type="button"
                  className="bus-chip-btn bus-chip-btn--reset"
                  onClick={() => { setSearchQuery(''); setOriginFilter('all'); setDestFilter('all'); }}
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Routes List ───────────────────────────────────────────── */}
      <main className="bus-dir-container bus-dir-main-sec">
        <div className="bus-results-header">
          <h2 className="bus-results-title">
            Showing {filteredRoutes.length} City Bus Route{filteredRoutes.length === 1 ? '' : 's'}
          </h2>
          <span className="bus-results-sub">Direct and frequent passenger services</span>
        </div>

        {filteredRoutes.length > 0 ? (
          <div className="bus-routes-grid">
            {filteredRoutes.map((route) => (
              <article key={route.id} className="bus-card">
                <div className="bus-card-top">
                  <div className="bus-number-badge">
                    <Bus size={15} />
                    <span>{route.routeNumber}</span>
                  </div>
                  <span className="bus-operator-tag">{route.operator}</span>
                </div>

                <div className="bus-card-path">
                  <div className="path-point">
                    <span className="dot dot--origin" />
                    <span className="point-name">{route.origin}</span>
                  </div>
                  <div className="path-arrow">
                    <ArrowRight size={14} />
                  </div>
                  <div className="path-point">
                    <span className="dot dot--dest" />
                    <span className="point-name">{route.destination}</span>
                  </div>
                </div>

                <div className="bus-card-via">
                  <strong>Via:</strong> {route.via}
                </div>

                <div className="bus-card-meta-grid">
                  <div className="meta-box">
                    <Clock size={13} className="meta-ico" />
                    <div>
                      <span className="meta-lbl">Frequency</span>
                      <strong className="meta-val">{route.frequency}</strong>
                    </div>
                  </div>

                  <div className="meta-box">
                    <Info size={13} className="meta-ico" />
                    <div>
                      <span className="meta-lbl">Approx Fare</span>
                      <strong className="meta-val">{route.approxFare || '₹12–₹20'}</strong>
                    </div>
                  </div>
                </div>

                {route.routeStops && route.routeStops.length > 0 && (
                  <div className="bus-card-stops">
                    <span className="stops-label">Key Stops ({route.routeStops.length}):</span>
                    <div className="stops-pills">
                      {route.routeStops.slice(0, 4).map((s, idx) => (
                        <span key={idx} className="stop-pill">{s.name}</span>
                      ))}
                      {route.routeStops.length > 4 && (
                        <span className="stop-more">+{route.routeStops.length - 4} more</span>
                      )}
                    </div>
                  </div>
                )}

                <div className="bus-card-footer">
                  <span className="operating-hours">
                    Daily: {route.firstBus || '06:00 AM'} – {route.lastBus || '09:45 PM'}
                  </span>
                  <Link
                    to={`/explore-mangalore/transport/bus-routes/${route.slug || route.routeNumber}`}
                    className="view-route-btn"
                  >
                    <span>View Stops</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bus-empty-state">
            <Compass size={40} className="empty-ico" />
            <h3>No direct bus routes found</h3>
            <p>Try resetting the origin/destination filters or searching by a broader area name.</p>
            <button
              type="button"
              className="bus-reset-btn"
              onClick={() => { setSearchQuery(''); setOriginFilter('all'); setDestFilter('all'); }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      {/* ── Transit Tips & Information ────────────────────────────── */}
      <section className="bus-tips-sec">
        <div className="bus-dir-container">
          <div className="bus-tips-header">
            <h3 className="tips-title">Visitor Guide to Mangalore City Buses</h3>
            <p className="tips-sub">Essential advice for navigating the coastal city's bus network</p>
          </div>

          <div className="bus-tips-grid">
            <div className="tip-card">
              <span className="tip-num">01</span>
              <h4>State Bank Terminus</h4>
              <p>
                The central nerve centre for almost all city private buses. Located in old town near Hampankatta and Mangalore Central Railway Station (1 km away).
              </p>
            </div>
            <div className="tip-card">
              <span className="tip-num">02</span>
              <h4>Express vs Local Buses</h4>
              <p>
                Red/Green private buses serve intra-city routes with conductors issuing tickets on board. KSRTC buses handle airport, intercity, and district routes.
              </p>
            </div>
            <div className="tip-card">
              <span className="tip-num">03</span>
              <h4>Chalo App & Cash Payments</h4>
              <p>
                Keep loose ₹10 and ₹20 notes handy for fast boarding. The Chalo Smart Card is accepted on many routes for contactless ticketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contribute Bus Update ──────────────────────────────────── */}
      <section className="bus-contrib-sec">
        <div className="bus-dir-container">
          <div className="bus-contrib-banner">
            <div>
              <h3 className="contrib-title">Spotted a Bus Timing Change or New Route?</h3>
              <p className="contrib-desc">
                Mangalore's bus timings are updated by the local community. Submit a route correction or notify us of schedule changes.
              </p>
            </div>
            <Link
              to="/explore-mangalore/contribute?type=route"
              className="contrib-cta-btn"
            >
              <span>+ Suggest Route Update</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
