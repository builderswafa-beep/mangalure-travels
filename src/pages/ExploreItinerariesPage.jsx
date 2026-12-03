import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, ArrowRight, Compass, Info } from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { MANGALORE_ITINERARIES } from '../data/exploreDiscoveryData'
import './ExploreDiscoveryPages.css'

const DURATION_TABS = ['All Itineraries', '1 Day', '2 Days', '3 Days']

export default function ExploreItinerariesPage() {
  const [activeTab, setActiveTab] = useState('All Itineraries')

  const filteredItineraries = useMemo(() => {
    if (activeTab === 'All Itineraries') return MANGALORE_ITINERARIES
    return MANGALORE_ITINERARIES.filter((it) => it.duration === activeTab)
  }, [activeTab])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Mangalore Itineraries | Explore Mangalore — MangaloreTravells'
  }, [])

  return (
    <div className="disc-page">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <header className="disc-hero-wrap">
        <div className="disc-container disc-hero-inner">
          <div className="disc-hero-left">
            <nav className="disc-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">&rarr;</span>
              <Link to="/explore">Explore Mangalore</Link>
              <span className="sep">&rarr;</span>
              <span className="current">Itineraries</span>
            </nav>

            <div className="disc-eyebrow">
              <Compass size={14} />
              <span>PLANNED FOR YOU</span>
            </div>

            <h1 className="disc-hero-title">Mangalore Itineraries</h1>
            <p className="disc-hero-desc">
              Explore thoughtfully planned travel experiences connecting beaches, heritage, culture and nature around Mangaluru.
            </p>
          </div>

          <div className="disc-hero-right">
            <img
              src={MANGALORE_ITINERARIES[0].image}
              alt="Coastal Mangalore beach sunset"
            />
          </div>
        </div>
      </header>

      {/* ── Filter Tabs ─────────────────────────────────────────────── */}
      <section className="disc-filter-bar" aria-label="Itinerary duration filters">
        <div className="disc-container">
          <div className="disc-tabs" role="tablist">
            {DURATION_TABS.map((tab) => (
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

      {/* ── Itineraries Grid ────────────────────────────────────────── */}
      <main className="disc-container disc-main">
        <div className="disc-grid-3">
          {filteredItineraries.map((itin) => (
            <article key={itin.id} className="disc-card">
              <Link
                to={`/explore-mangalore/itineraries/${itin.slug}`}
                className="disc-card-media"
              >
                <img src={itin.image} alt={itin.title} loading="lazy" />
                <span className="disc-card-badge">
                  <Calendar size={12} />
                  <span>{itin.duration}</span>
                </span>
              </Link>

              <div className="disc-card-body">
                <h2 className="disc-card-title">
                  <Link to={`/explore-mangalore/itineraries/${itin.slug}`}>
                    {itin.title}
                  </Link>
                </h2>

                <p className="disc-card-desc">{itin.description}</p>

                <div className="disc-card-stops">
                  {itin.highlights.map((hl, idx) => (
                    <span key={idx} className="disc-stop-pill">
                      <MapPin size={12} />
                      <span>{hl.name}</span>
                    </span>
                  ))}
                </div>

                <div className="disc-card-footer">
                  <Link
                    to={`/explore-mangalore/itineraries/${itin.slug}`}
                    className="disc-btn-dark disc-btn-dark--full"
                  >
                    <span>Explore Itinerary</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="disc-notice-box" style={{ marginTop: '28px' }}>
          <Info size={16} />
          <span>
            These are suggested destination groupings to help you plan your trip. Contact our local team for personalised scheduling and transport arrangements.
          </span>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
