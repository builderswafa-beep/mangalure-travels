import React, { useState } from 'react'
import {
  X,
  AlertTriangle,
  CheckCircle,
  Clock,
  Radio,
  Mountain,
  Waves,
  Bus,
  CloudRain,
  ShieldCheck,
  Search
} from 'lucide-react'
import './JournalModals.css'

const iconMap = {
  Mountain: Mountain,
  Waves: Waves,
  Bus: Bus,
  CloudRain: CloudRain,
}

export default function LiveAlertsModal({ alerts, isOpen, onClose }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  if (!isOpen) return null

  const filteredAlerts = (alerts || []).filter((a) => {
    const matchesFilter = filter === 'all' || a.status.toLowerCase() === filter.toLowerCase()
    const matchesSearch =
      !search ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.desc.toLowerCase().includes(search.toLowerCase()) ||
      a.source.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="journal-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="journal-modal-card journal-modal--alerts" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="journal-modal__header">
          <div className="journal-modal__header-left">
            <div className="journal-live-pill">
              <Radio size={14} className="journal-live-pulse" />
              <span>OFFICIAL TRAVEL ADVISORY BULLETIN</span>
            </div>
            <h2 className="journal-modal__title">Live Travel Alerts & Updates</h2>
            <p className="journal-modal__subtitle">
              Verified road conditions, weather advisories, seasonal trekking regulations and transport notifications.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="journal-modal__close-btn"
            aria-label="Close alerts modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Filter bar */}
        <div className="journal-alerts__filter-bar">
          <div className="journal-alerts__search">
            <Search size={15} />
            <input
              type="text"
              placeholder="Search alert by location or authority..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="journal-alerts__search-input"
            />
          </div>
          <div className="journal-alerts__chips">
            {['all', 'Reopening', 'Advisory', 'Update', 'Monsoon'].map((f) => (
              <button
                key={f}
                type="button"
                className={`journal-filter-chip ${filter === f ? 'journal-filter-chip--active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All Alerts' : f}
              </button>
            ))}
          </div>
        </div>

        {/* Alerts List */}
        <div className="journal-alerts__list">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((a) => {
              const Icon = iconMap[a.icon] || AlertTriangle
              return (
                <div key={a.id} className="journal-alert-card">
                  <div className="journal-alert-card__icon-col">
                    <div className={`journal-alert-icon-box journal-alert-icon-box--${a.statusType || 'info'}`}>
                      <Icon size={20} />
                    </div>
                  </div>
                  <div className="journal-alert-card__content">
                    <div className="journal-alert-card__top">
                      <h3 className="journal-alert-card__title">{a.title}</h3>
                      <span className={`journal-status-badge journal-status-badge--${a.statusType || 'info'}`}>
                        {a.status}
                      </span>
                    </div>
                    <p className="journal-alert-card__desc">{a.desc}</p>
                    <div className="journal-alert-card__footer">
                      <span className="journal-alert-meta">
                        <Clock size={12} />
                        <span>{a.timestamp}</span>
                      </span>
                      {a.source && (
                        <span className="journal-alert-source">
                          <ShieldCheck size={13} className="journal-verified-icon" />
                          <span>Source: {a.source}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="journal-alerts__empty">
              <CheckCircle size={36} color="#073B35" />
              <h3>No Active Alerts for this Filter</h3>
              <p>All coastal routes, beaches, and sightseeing spots are operating normally.</p>
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="journal-alerts__modal-footer">
          <span>Official notices are cross-verified with district administration and transit bureaus.</span>
          <button type="button" onClick={onClose} className="journal-btn--submit">
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  )
}
