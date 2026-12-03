import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Sparkles, ArrowRight, Tag } from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { DISCOVERY_EVENTS } from '../data/exploreDiscoveryData'
import './ExploreDiscoveryPages.css'

const EVENT_TABS = ['All Events', 'Festivals', 'Temple Events', 'Cultural Events']

export default function ExploreEventsPage() {
  const [activeTab, setActiveTab] = useState('All Events')

  const filteredEvents = useMemo(() => {
    if (activeTab === 'All Events') return DISCOVERY_EVENTS
    return DISCOVERY_EVENTS.filter(
      (ev) => Array.isArray(ev.filterTags) && ev.filterTags.includes(activeTab)
    )
  }, [activeTab])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Events & Festivals in Mangalore | Explore Mangalore'
  }, [])

  return (
    <div className="disc-page">
      <Navbar />

      {/* ── Hero with Breadcrumb & Authentic Festival Photo ─────────── */}
      <header className="disc-hero-wrap">
        <div className="disc-container disc-hero-inner">
          <div className="disc-hero-left">
            <nav className="disc-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">&rarr;</span>
              <Link to="/explore">Explore Mangalore</Link>
              <span className="sep">&rarr;</span>
              <span className="current">Events &amp; Festivals</span>
            </nav>

            <div className="disc-eyebrow">
              <Sparkles size={14} />
              <span>MANGALORE CULTURAL CALENDAR</span>
            </div>

            <h1 className="disc-hero-title">Events &amp; Festivals in Mangalore</h1>
            <p className="disc-hero-desc">
              Discover Mangaluru&apos;s cultural celebrations, traditional festivals, temple events and seasonal experiences.
            </p>
          </div>

          <div className="disc-hero-right">
            <img
              src={DISCOVERY_EVENTS[0].image}
              alt="Kudroli Temple illuminated during Mangalore Dasara celebrations"
            />
          </div>
        </div>
      </header>

      {/* ── Filter Tabs ─────────────────────────────────────────────── */}
      <section className="disc-filter-bar" aria-label="Event category filters">
        <div className="disc-container">
          <div className="disc-tabs" role="tablist">
            {EVENT_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`disc-tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Event Cards Grid ────────────────────────────────────────── */}
      <main className="disc-container disc-main">
        <div className="disc-grid-3">
          {filteredEvents.map((ev) => (
            <article key={ev.id} className="disc-card">
              <Link to={`/explore-mangalore/events/${ev.slug}`} className="disc-card-media">
                <img src={ev.image} alt={ev.title} loading="lazy" />
                <span className="disc-card-badge">
                  <Tag size={12} />
                  <span>{ev.category}</span>
                </span>
              </Link>

              <div className="disc-card-body">
                <div className="disc-card-meta-row">
                  <Calendar size={14} />
                  <span>{ev.season}</span>
                </div>

                <h2 className="disc-card-title">
                  <Link to={`/explore-mangalore/events/${ev.slug}`}>{ev.title}</Link>
                </h2>

                <div className="disc-card-loc">
                  <MapPin size={14} />
                  <span>{ev.location}</span>
                </div>

                <p className="disc-card-desc">{ev.description}</p>

                <div className="disc-card-footer">
                  <Link
                    to={`/explore-mangalore/events/${ev.slug}`}
                    className="disc-btn-dark disc-btn-dark--full"
                  >
                    <span>View Event Details</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
