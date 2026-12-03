import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Compass,
  Route,
  Train,
  Plane,
  Anchor,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Clock
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { travelJournalService } from '../services/travelJournalService'
import './JournalTransportPages.css'

const ICON_BY_ID = {
  roadways: Route,
  railways: Train,
  airways: Plane,
  waterways: Anchor
}

export default function JournalTransportPage() {
  const [hubData, setHubData] = useState(() => travelJournalService.getTransportHubData())
  const [modeFilter, setModeFilter] = useState('all')
  const [articles, setArticles] = useState([])

  useEffect(() => {
    document.title = 'Mangalore Transport Information Centre | Road, Rail, Air & Port Connectivity'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Verified regional transport guide for Mangaluru and Dakshina Kannada: National Highways NH-66, NH-75, NH-73, NH-169, railway stations (MAQ, MAJN, SBHR), IXE airport, and NMPT / Boloor ferry services.'
      )
    }
  }, [])

  useEffect(() => {
    setHubData(travelJournalService.getTransportHubData())
    setArticles(travelJournalService.getTransportGuides({ chip: modeFilter }))
  }, [modeFilter])

  const pillars = hubData.pillars || []

  return (
    <div className="mt-transport-page">
      <Navbar />

      <header className="mt-transport-hero">
        <div className="mt-transport-container">
          <nav className="mt-transport-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={14} />
            <span>Transport Information Centre</span>
          </nav>

          <span className="mt-transport-eyebrow">
            <Compass size={14} />
            Mangalore Transport Information Centre
          </span>
          <h1>Road, Rail, Airport &amp; Maritime Connectivity</h1>
          <p>
            Official corridor overview for travelling to and around Mangaluru and Dakshina Kannada — covering National
            Highways, KSRTC &amp; State Bank bus hubs, Indian Railways stations, Mangaluru International Airport (IXE), and port/ferry infrastructure.
          </p>

          <div className="mt-transport-notice">
            <span>
              <ShieldCheck size={15} style={{ verticalAlign: 'text-bottom', marginRight: '6px' }} />
              <strong>Timetable Integrity Notice:</strong> Exact departure times, bus platform allocations, and train/flight statuses change seasonally. Verify live schedules via official portals below before travelling.
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
              <Clock size={14} /> Last Verified: {hubData.roadways?.lastVerified || 'June 2026'}
            </span>
          </div>
        </div>
      </header>

      <main className="mt-transport-main">
        <div className="mt-transport-container">
          <div className="mt-transport-section-head">
            <div>
              <h2>Primary Transport Corridors</h2>
              <p>Select a dedicated directory for verified infrastructure details, stations, junctions, and official booking links.</p>
            </div>
          </div>

          <section className="mt-pillars-grid" aria-label="Transport Modes">
            {pillars.map((pillar) => {
              const Icon = ICON_BY_ID[pillar.id] || Route
              return (
                <article key={pillar.id} className="mt-pillar-card">
                  <div className="mt-pillar-media">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt || pillar.title}
                      width="480"
                      height="300"
                      loading="eager"
                    />
                    <span className="mt-pillar-badge">{pillar.badge}</span>
                  </div>
                  <div className="mt-pillar-body">
                    <h3>
                      <Icon size={18} color="#073B35" />
                      {pillar.title}
                    </h3>
                    <p>{pillar.subtitle}</p>
                    <Link to={pillar.path} className="mt-pillar-cta">
                      <span>{pillar.ctaLabel}</span>
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </section>

          <section className="mt-official-strip" aria-label="Official Transport Portals">
            <h3>Official Public Transit &amp; Infrastructure Portals</h3>
            <p>Check current fares, reservations, platform notifications, and ghat traffic advisories directly with official authorities:</p>
            <div className="mt-official-links">
              <a href="https://ksrtc.in" target="_blank" rel="noopener noreferrer" className="mt-official-link">
                KSRTC Official Booking <ExternalLink size={13} />
              </a>
              <a href="https://enquiry.indianrail.gov.in" target="_blank" rel="noopener noreferrer" className="mt-official-link">
                Indian Railways NTES <ExternalLink size={13} />
              </a>
              <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer" className="mt-official-link">
                IRCTC Ticketing <ExternalLink size={13} />
              </a>
              <a href="https://www.mangaluruairport.com" target="_blank" rel="noopener noreferrer" className="mt-official-link">
                Mangaluru Airport (IXE) <ExternalLink size={13} />
              </a>
              <a href="https://newmangaloreport.gov.in" target="_blank" rel="noopener noreferrer" className="mt-official-link">
                New Mangalore Port Authority <ExternalLink size={13} />
              </a>
            </div>
          </section>

          <section aria-label="Route and Station Guides">
            <div className="mt-transport-section-head">
              <div>
                <h2>District Route &amp; Terminal Guides</h2>
                <p>Editorial guides covering airport access, rail terminals, taluk connections, and coastal highway driving.</p>
              </div>
              <div className="mt-mode-tabs" role="tablist" aria-label="Filter transport guides">
                {[
                  { id: 'all', label: 'All Guides' },
                  { id: 'road', label: 'Road' },
                  { id: 'bus', label: 'Buses' },
                  { id: 'railway', label: 'Railway' },
                  { id: 'airport', label: 'Airport' },
                  { id: 'cab', label: 'Cabs & Auto' }
                ].map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    role="tab"
                    aria-selected={modeFilter === chip.id}
                    className={`mt-mode-tab ${modeFilter === chip.id ? 'active' : ''}`}
                    onClick={() => setModeFilter(chip.id)}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-guides-compact-grid">
              {articles.map((item) => (
                <Link
                  key={item.id}
                  to={`/travel-journal/article/${item.slug}`}
                  className="mt-guide-compact-card"
                >
                  <div className="mt-guide-compact-img">
                    <img
                      src={item.image}
                      alt={item.title}
                      width="420"
                      height="262"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-guide-compact-body">
                    <span className="mt-guide-compact-meta">{item.subCategory || item.badge}</span>
                    <h3>{item.title}</h3>
                    <p>{item.subtitle || item.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
