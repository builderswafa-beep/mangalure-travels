import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { travelJournalService } from '../services/travelJournalService'
import {
  ChevronRight,
  Calendar,
  MapPin,
  Clock,
  Share2,
  CalendarPlus,
  Compass,
  Building,
  Sparkles,
  ArrowRight,
  Info
} from 'lucide-react'
import './JournalEventDetailPage.css'

export default function JournalEventDetailPage() {
  const { eventSlug } = useParams()
  const [eventData, setEventData] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    const ev = travelJournalService.getEventBySlug(eventSlug)
    setEventData(ev)
  }, [eventSlug])

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    }
  }

  const handleAddToCalendar = () => {
    alert(`Added "${eventData?.title || 'Event'}" to your calendar reminder!`)
  }

  if (!eventData) {
    return (
      <div className="event-detail-loading">
        <Navbar />
        <div className="loading-box">Loading Event Details...</div>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="journal-event-detail-page">
      <Navbar />

      {/* Top Banner Header */}
      <section className="event-topbar-header">
        <div className="event-container">
          <nav className="journal-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={14} />
            <Link to="/travel-journal/events">Events &amp; Festivals</Link>
            <ChevronRight size={14} />
            <span className="current">{eventData.title}</span>
          </nav>

          <div className="event-hero-meta-row">
            <div>
              <span className="event-tag-pill">
                {eventData.category || 'Cultural Event'}
                {eventData.statusLabel ? ` • ${eventData.statusLabel}` : ''}
              </span>
              <h1 className="event-main-headline">{eventData.title}</h1>
              <div className="event-dates-location-strip">
                <span className="meta-strip-item">
                  <Calendar size={15} />
                  <span>{eventData.season || eventData.dateRange || eventData.dates || 'Annual / Seasonal'}</span>
                </span>
                <span className="meta-strip-item">
                  <MapPin size={15} />
                  <span>{eventData.location || 'Dakshina Kannada, Karnataka'}</span>
                </span>
              </div>
            </div>

            <div className="event-cta-actions">
              <button
                type="button"
                className="btn-add-calendar"
                onClick={handleAddToCalendar}
              >
                <CalendarPlus size={16} />
                <span>Add to Calendar</span>
              </button>
              <button
                type="button"
                className="btn-share-event"
                onClick={handleShare}
              >
                <Share2 size={16} />
                <span>{copiedLink ? 'Copied!' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs Bar */}
      <nav className="event-subnav-bar">
        <div className="event-container">
          <div className="event-tabs-track">
            <button
              className={`event-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={`event-tab-btn ${activeTab === 'schedule' ? 'active' : ''}`}
              onClick={() => setActiveTab('schedule')}
            >
              Timing &amp; Etiquette
            </button>
            <button
              className={`event-tab-btn ${activeTab === 'reach' ? 'active' : ''}`}
              onClick={() => setActiveTab('reach')}
            >
              How to Reach
            </button>
            <button
              className={`event-tab-btn ${activeTab === 'stays' ? 'active' : ''}`}
              onClick={() => setActiveTab('stays')}
            >
              Visitor Planning
            </button>
          </div>
        </div>
      </nav>

      {/* Main Tab Content */}
      <main className="event-content-section">
        <div className="event-container event-layout-grid">
          {/* Main Column */}
          <div className="event-main-column">
            {/* Featured Image */}
            {eventData.image && (
              <div className="event-featured-image-box">
                <img
                  src={eventData.image}
                  alt={`${eventData.title} — ${eventData.location || 'Dakshina Kannada'}`}
                  className="event-hero-photo"
                />
              </div>
            )}

            {/* Tab: Overview */}
            {activeTab === 'overview' && (
              <div className="tab-pane-content">
                <h2 className="tab-section-title">About {eventData.title}</h2>
                <p className="tab-lead-text">
                  {eventData.description}
                </p>
                {eventData.traditions && (
                  <p className="tab-body-text">
                    {eventData.traditions}
                  </p>
                )}

                {eventData.etiquette && (
                  <div className="event-highlight-box">
                    <Sparkles size={20} className="highlight-icon" />
                    <div>
                      <strong>Cultural Note &amp; Visitor Etiquette</strong>
                      <p>{eventData.etiquette}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab: Timing & Etiquette */}
            {activeTab === 'schedule' && (
              <div className="tab-pane-content">
                <h2 className="tab-section-title">Seasonal Window &amp; Program Guidance</h2>
                <div className="schedule-timeline">
                  <div className="timeline-item">
                    <span className="timeline-badge">Season</span>
                    <div className="timeline-body">
                      <h4>{eventData.season || 'Annual Regional Observance'}</h4>
                      <p>{eventData.dateRange || eventData.dates || 'Exact annual dates follow local temple/samiti lunar calendars and are published closer to the season.'}</p>
                      <span className="timing-chip">
                        <Clock size={12} /> {eventData.statusLabel || 'Seasonal Calendar'}
                      </span>
                    </div>
                  </div>

                  {eventData.traditions && (
                    <div className="timeline-item">
                      <span className="timeline-badge">Tradition</span>
                      <div className="timeline-body">
                        <h4>Key Rituals &amp; Cultural Form</h4>
                        <p>{eventData.traditions}</p>
                      </div>
                    </div>
                  )}

                  {eventData.etiquette && (
                    <div className="timeline-item">
                      <span className="timeline-badge">Visitor Info</span>
                      <div className="timeline-body">
                        <h4>Dress Code, Crowd &amp; Photography Guidelines</h4>
                        <p>{eventData.etiquette}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab: How to Reach */}
            {activeTab === 'reach' && (
              <div className="tab-pane-content">
                <h2 className="tab-section-title">Venue &amp; Regional Connectivity</h2>
                <p className="tab-body-text">
                  <strong>Primary Venue:</strong> {eventData.venue || eventData.location}. Situated in {eventData.location || 'Dakshina Kannada District'}.
                </p>
                <div className="transit-cards-grid">
                  <div className="transit-card">
                    <Compass size={20} className="transit-icon" />
                    <h4>Check Highway &amp; Rail Corridors</h4>
                    <p>
                      Consult our verified Transport Information Centre for NH-66 / NH-75 road routes, KSRTC Bejai hubs, and nearby railway stations.
                    </p>
                    <Link to="/travel-journal/transport" style={{ color: '#073B35', fontWeight: 600, fontSize: '0.88rem', textDecoration: 'underline' }}>
                      Open Transport Information Centre →
                    </Link>
                  </div>
                  <div className="transit-card">
                    <MapPin size={20} className="transit-icon" />
                    <h4>Verify Venue Traffic Advisories</h4>
                    <p>
                      Large temple fairs and regional festivals often trigger temporary vehicle diversions; check Verified Travel Updates before travelling.
                    </p>
                    <Link to="/travel-journal/alerts" style={{ color: '#073B35', fontWeight: 600, fontSize: '0.88rem', textDecoration: 'underline' }}>
                      View Travel Updates →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Visitor Planning */}
            {activeTab === 'stays' && (
              <div className="tab-pane-content">
                <h2 className="tab-section-title">Trip &amp; Accommodation Planning</h2>
                <p className="tab-body-text">
                  For major annual festivals in {eventData.location || 'Dakshina Kannada'}, reserve regional accommodation and private ground transfers well ahead of festival week.
                </p>
                <div className="stays-list">
                  <div className="stay-item">
                    <Building size={20} />
                    <div>
                      <strong>{eventData.location || 'Regional'} Stay Options</strong>
                      <p>Explore nearby towns, coastal retreats, and temple-town accommodations on our curated Destinations &amp; Stays directory.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Column */}
          <aside className="event-sidebar-column">
            <div className="sidebar-festival-cta-box">
              <span className="cta-mini-pill">{eventData.statusLabel || 'Cultural Guide'}</span>
              <h3>Plan Your Visit to {eventData.title}</h3>
              <p>Explore curated coastal and heritage itineraries with local drivers familiar with Dakshina Kannada festival calendars.</p>
              <Link to="/packages" className="btn-book-festival-pkg">
                <span>View Travel Packages</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="sidebar-venue-card">
              <h4>Event &amp; Venue Summary</h4>
              <p><strong>Venue:</strong> {eventData.venue || eventData.location}</p>
              <p><strong>Location:</strong> {eventData.location || 'Dakshina Kannada'}</p>
              <p><strong>Timing:</strong> {eventData.season || eventData.dateRange || 'Seasonal'}</p>
              {eventData.source && <p><strong>Reference / Authority:</strong> {eventData.source}</p>}
              {eventData.officialSourceUrl && (
                <p>
                  <a href={eventData.officialSourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#073B35', fontWeight: 600 }}>
                    Official Organizing Trust ↗
                  </a>
                </p>
              )}
              <Link to="/explore-mangalore/map" className="btn-view-map-link">
                View Region on Interactive Map →
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
