import { useState, useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Bus,
  Clock,
  MapPin,
  CircleDot,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Edit3
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import './ExploreBusRouteDetailPage.css'

export default function ExploreBusRouteDetailPage() {
  const { routeSlug } = useParams()

  const route = useMemo(() => {
    return (
      exploreMangaloreService.getBusRouteBySlug(routeSlug) ||
      exploreMangaloreService.getBusRoutes()[0]
    )
  }, [routeSlug])

  const allRoutes = exploreMangaloreService.getBusRoutes()

  const [isCorrectionOpen, setIsCorrectionOpen] = useState(false)
  const [proposedCorrection, setProposedCorrection] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${route.routeNumber} Bus Route: ${route.origin} to ${route.destination} | Mangalore Bus Timings`
  }, [route])

  const handleCorrectionSubmit = (e) => {
    e.preventDefault()
    if (!proposedCorrection.trim()) return
    exploreMangaloreService.addCorrection({
      listingId: route.id,
      placeName: `${route.routeNumber} (${route.origin} to ${route.destination})`,
      fieldToUpdate: 'bus_route_schedule_or_stops',
      proposedCorrection
    })
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setIsCorrectionOpen(false)
      setProposedCorrection('')
    }, 2500)
  }

  return (
    <div className="bus-route-page">
      <Navbar />

      {/* ── Topbar Breadcrumbs ────────────────────────────────────── */}
      <div className="bus-topbar">
        <div className="bus-container">
          <nav className="bus-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">/</span>
            <Link to="/explore-mangalore/category/transport">Transport</Link>
            <span className="sep">/</span>
            <span className="current">{route.routeNumber}</span>
          </nav>
        </div>
      </div>

      <div className="bus-container bus-main-layout">
        <div className="bus-content-col">
          {/* Header Card */}
          <header className="bus-header-card">
            <div className="bus-header-badge-row">
              <span className="bus-badge">
                <Bus size={14} /> Mangalore City Bus Route
              </span>
              <span className="bus-operator-pill">{route.operator}</span>
              <span className="bus-verified-pill">
                <CheckCircle2 size={13} /> Timings Verified
              </span>
            </div>

            <h1 className="bus-route-title">
              {route.routeNumber}: {route.origin} <span>↔</span> {route.destination}
            </h1>
            <p className="bus-route-via">
              <strong>Via:</strong> {route.via}
            </p>

            <div className="bus-key-stats-row">
              <div className="bus-stat-box">
                <Clock size={16} className="stat-icon" />
                <div>
                  <span className="stat-label">Frequency</span>
                  <span className="stat-val">{route.frequency}</span>
                </div>
              </div>

              <div className="bus-stat-box">
                <Clock size={16} className="stat-icon" />
                <div>
                  <span className="stat-label">First / Last Bus</span>
                  <span className="stat-val">{route.firstBus} – {route.lastBus}</span>
                </div>
              </div>

              <div className="bus-stat-box">
                <CircleDot size={16} className="stat-icon" />
                <div>
                  <span className="stat-label">Approx Fare</span>
                  <span className="stat-val">{route.approxFare}</span>
                </div>
              </div>
            </div>
          </header>

          {/* Interactive Stop Timeline */}
          <section className="bus-section">
            <div className="bus-section-head">
              <h3 className="bus-section-title">Verified Route Stops & Landmarks</h3>
              <button
                type="button"
                className="bus-suggest-btn"
                onClick={() => setIsCorrectionOpen(true)}
              >
                <Edit3 size={14} />
                <span>Suggest a Route Correction</span>
              </button>
            </div>

            <div className="bus-timeline">
              {route.stops && route.stops.map((stop, i) => (
                <div key={i} className="timeline-node">
                  <div className="timeline-marker">
                    <span className="marker-dot" />
                    {i < route.stops.length - 1 && <span className="marker-line" />}
                  </div>
                  <div className="timeline-content">
                    <h4 className="stop-name">{stop.name}</h4>
                    <span className="stop-landmark">{stop.landmark}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Passenger Tips */}
          <section className="bus-section bus-tips-box">
            <h3 className="bus-section-title">Passenger Advice & Practical Information</h3>
            <ul className="bus-tips-list">
              <li>Keep exact change (₹10, ₹20 notes or UPI Chalo Card) ready when boarding during peak morning hours.</li>
              <li>City buses in Mangalore stop on request at designated bus shelter bays along the route.</li>
              <li>Front seats on the left side are reserved for women, senior citizens, and differently-abled passengers.</li>
              <li>Night connectivity reduces in frequency after 9:00 PM; plan departures ahead.</li>
            </ul>
          </section>
        </div>

        {/* ── Sidebar Column ──────────────────────────────────────── */}
        <aside className="bus-sidebar-col">
          <div className="bus-sidebar-card">
            <h3 className="sidebar-card-title">Other Popular City Bus Routes</h3>
            <div className="other-routes-list">
              {allRoutes
                .filter((r) => r.slug !== route.slug)
                .map((r) => (
                  <Link key={r.id} to={`/explore-mangalore/transport/bus-routes/${r.slug}`} className="other-route-item">
                    <div className="other-route-num">{r.routeNumber}</div>
                    <div className="other-route-info">
                      <h4>{r.origin} → {r.destination}</h4>
                      <span>Freq: {r.frequency}</span>
                    </div>
                    <ArrowRight size={13} className="other-route-arrow" />
                  </Link>
                ))}
            </div>

            <Link to="/explore-mangalore/category/transport" className="bus-all-transport-cta">
              <span>View All Transport Services</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </aside>
      </div>

      {/* ── Correction Modal ──────────────────────────────────────── */}
      {isCorrectionOpen && (
        <div className="modal-backdrop" onClick={() => setIsCorrectionOpen(false)}>
          <div className="correction-modal" onClick={(e) => e.stopPropagation()}>
            <div className="correction-modal__header">
              <h3>Suggest a Route Correction ({route.routeNumber})</h3>
              <button
                type="button"
                className="close-btn"
                onClick={() => setIsCorrectionOpen(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleCorrectionSubmit} className="correction-modal__body">
              <p className="modal-desc">
                Help ensure our bus route directory remains 100% accurate for daily commuters and visitors. Please describe the updated schedule, fare, or route stops.
              </p>
              <textarea
                rows={4}
                required
                placeholder="Detail the corrected timings, intermediate stops, or fare changes..."
                value={proposedCorrection}
                onChange={(e) => setProposedCorrection(e.target.value)}
                className="form-textarea"
              />
              <div className="modal-footer">
                <button
                  type="button"
                  className="modal-cancel-btn"
                  onClick={() => setIsCorrectionOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="modal-submit-btn">
                  Submit Route Update
                </button>
              </div>
              {submitted && (
                <div className="modal-success-banner">
                  <CheckCircle2 size={18} />
                  <span>Thank you! Your route correction has been sent to moderation.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  )
}
