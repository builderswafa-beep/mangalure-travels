import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { travelJournalService } from '../services/travelJournalService'
import {
  ChevronRight,
  Radio,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  MapPin,
  Building2,
  Clock,
  Heart,
  Share2,
  Filter
} from 'lucide-react'
import './JournalLiveAlertsPage.css'

export default function JournalLiveAlertsPage() {
  const [alerts, setAlerts] = useState([])
  const [selectedLocation, setSelectedLocation] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const loadAlerts = () => {
    const list = travelJournalService.getLiveAlerts({
      status: selectedStatus,
      category: selectedCategory,
      location: selectedLocation
    })
    setAlerts(list)
  }

  useEffect(() => {
    loadAlerts()
  }, [selectedLocation, selectedCategory, selectedStatus])

  const handleLikeAlert = (alertId) => {
    travelJournalService.toggleLikeAlert(alertId)
    loadAlerts()
  }

  const getStatusBadgeClass = (status) => {
    const s = (status || '').toLowerCase()
    if (s.includes('reopen') || s.includes('open')) return 'status-reopened'
    if (s.includes('advisory') || s.includes('warn')) return 'status-advisory'
    if (s.includes('monsoon') || s.includes('weather') || s.includes('rain')) return 'status-monsoon'
    return 'status-update'
  }

  return (
    <div className="journal-alerts-page">
      <Navbar />

      {/* Top Banner Header */}
      <section className="alerts-topbar-header">
        <div className="alerts-container">
          <nav className="journal-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={14} />
            <span className="current">Verified Travel Updates</span>
          </nav>

          <div className="alerts-title-block">
            <div className="live-broadcast-pill">
              <CheckCircle2 size={14} />
              <span>Verified Travel Advisories</span>
            </div>
            <h1 className="alerts-main-title">Latest Verified Travel Updates</h1>
            <p className="alerts-main-subtitle">
              Admin-verified destination status, trek permit windows, coastal weather advisories, and local transit notices for Dakshina Kannada.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="alerts-content-area">
        <div className="alerts-container">
          {/* Filters Bar */}
          <div className="alerts-filter-bar">
            <div className="filter-group-wrap">
              <label htmlFor="locSel">Location:</label>
              <select
                id="locSel"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="alert-filter-select"
              >
                <option value="all">All Locations</option>
                <option value="mangalore">Mangalore</option>
                <option value="kudremukh">Kudremukh</option>
                <option value="panambur">Panambur Beach</option>
                <option value="udupi">Udupi & Malpe</option>
              </select>
            </div>

            <div className="filter-group-wrap">
              <label htmlFor="catSel">Category:</label>
              <select
                id="catSel"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="alert-filter-select"
              >
                <option value="all">All Categories</option>
                <option value="trekking">Trekking & Hills</option>
                <option value="beaches">Beaches & Coastal</option>
                <option value="transport">Public Transport & Traffic</option>
                <option value="weather">Weather & Monsoon</option>
              </select>
            </div>

            <div className="filter-group-wrap">
              <label htmlFor="statSel">Status:</label>
              <select
                id="statSel"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="alert-filter-select"
              >
                <option value="all">All Status</option>
                <option value="reopened">Reopened</option>
                <option value="advisory">Advisory</option>
                <option value="update">Update</option>
                <option value="monsoon">Monsoon Alert</option>
              </select>
            </div>

            <span className="alerts-counter">{alerts.length} Active Bulletins</span>
          </div>

          {/* Alerts Feed */}
          {alerts.length > 0 ? (
            <div className="alerts-cards-stream">
              {alerts.map((item) => (
                <article key={item.id} className="live-alert-card">
                  <div className="alert-card-header">
                    <div className="alert-category-line">
                      <span className="alert-cat-pill">{item.category || 'Travel Update'}</span>
                      <span className="alert-location-pill">
                        <MapPin size={12} />
                        <span>{item.location || 'Mangalore'}</span>
                      </span>
                    </div>

                    <span className={`alert-status-badge ${getStatusBadgeClass(item.status)}`}>
                      {item.status || 'Active'}
                    </span>
                  </div>

                  <h2 className="alert-card-title">{item.title}</h2>
                  <p className="alert-card-description">{item.fullNotice || item.desc || item.description}</p>
                  {item.recommendedAction && (
                    <p style={{ margin: '0.5rem 0 0', fontSize: '0.88rem', color: '#073B35', fontWeight: 500 }}>
                      <strong>Recommended Action:</strong> {item.recommendedAction}
                    </p>
                  )}

                  {/* Metadata Row */}
                  <div className="alert-card-footer">
                    <div className="alert-source-meta">
                      <span className="source-agency">
                        <Building2 size={13} />
                        <span>Source: {item.officialSource || item.source || 'District Administration'}</span>
                      </span>
                      <span className="source-timestamp">
                        <Clock size={13} />
                        <span>Verified: {item.lastVerifiedAt || item.publishedAt || item.timestamp || 'Current'}</span>
                      </span>
                    </div>

                    <div className="alert-action-buttons">
                      <button
                        type="button"
                        className={`btn-alert-helpful ${item.isLiked ? 'liked' : ''}`}
                        onClick={() => handleLikeAlert(item.id)}
                        title="Mark as helpful"
                      >
                        <Heart size={15} fill={item.isLiked ? '#E53E3E' : 'none'} color={item.isLiked ? '#E53E3E' : 'currentColor'} />
                        <span>{item.likes || 0} Helpful</span>
                      </button>

                      <button
                        type="button"
                        className="btn-alert-share"
                        onClick={() => {
                          if (navigator.clipboard) {
                            navigator.clipboard.writeText(window.location.href)
                            alert('Alert link copied to clipboard!')
                          }
                        }}
                      >
                        <Share2 size={15} />
                        <span>Share</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="alerts-empty-state">
              <CheckCircle2 size={44} color="#38A169" />
              <h3>No active alerts matching your selection</h3>
              <p>Everything is operating normally under current conditions.</p>
              <button
                type="button"
                className="btn-reset-alerts"
                onClick={() => {
                  setSelectedLocation('all')
                  setSelectedCategory('all')
                  setSelectedStatus('all')
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
