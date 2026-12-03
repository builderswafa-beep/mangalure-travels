import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ChevronRight,
  Route,
  Train,
  Plane,
  Anchor,
  ExternalLink,
  MapPin,
  ShieldAlert,
  Building2,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { travelJournalService } from '../services/travelJournalService'
import './JournalTransportPages.css'

const MODE_META = {
  roadways: {
    title: 'Roadways — Highways, Bus Terminals & Road Junctions',
    eyebrow: 'Road Connectivity Directory',
    lead: 'Comprehensive road network reference for Dakshina Kannada — covering National Highways (NH-66, NH-75, NH-73, NH-169), KSRTC & city bus stands, and major road interchanges.',
    icon: Route
  },
  railways: {
    title: 'Railways — Mangaluru Stations & Rail Corridors',
    eyebrow: 'Railway Information Directory',
    lead: 'Station guide covering Mangaluru Central (MAQ), Mangaluru Junction (MAJN), Surathkal (SL), Subrahmanya Road (SBHR), and Bantwal (BNTL).',
    icon: Train
  },
  airways: {
    title: 'Airways — Mangaluru International Airport (IXE)',
    eyebrow: 'Aviation & Airport Directory',
    lead: 'Essential arrival, terminal transfer, and official schedule guidance for Mangaluru International Airport at Bajpe.',
    icon: Plane
  },
  waterways: {
    title: 'Waterways & Ship Transport — Ports & River Ferries',
    eyebrow: 'Maritime & Ferry Directory',
    lead: 'Clear distinction between New Mangalore Port Authority (commercial & seasonal cruise), Old Port (fishing harbor), and local Gurupura passenger ferry services.',
    icon: Anchor
  }
}

export default function JournalTransportDetailPage() {
  const { mode = 'roadways' } = useParams()
  const cleanMode = MODE_META[mode] ? mode : 'roadways'
  const meta = MODE_META[cleanMode]
  const Icon = meta.icon

  const hubData = useMemo(() => travelJournalService.getTransportHubData(), [])
  const roadData = hubData.roadways || {}
  const railData = hubData.railways || {}
  const airData = hubData.airways || {}
  const waterData = hubData.waterways || {}

  useEffect(() => {
    document.title = `${meta.title} | Mangalore Transport Information Centre`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', meta.lead)
    }
  }, [meta.title, meta.lead])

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
            <Link to="/travel-journal/transport">Transport</Link>
            <ChevronRight size={14} />
            <span>{cleanMode.charAt(0).toUpperCase() + cleanMode.slice(1)}</span>
          </nav>

          <span className="mt-transport-eyebrow">
            <Icon size={14} />
            {meta.eyebrow}
          </span>
          <h1>{meta.title}</h1>
          <p>{meta.lead}</p>
        </div>
      </header>

      <main className="mt-transport-main">
        <div className="mt-transport-container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <Link to="/travel-journal/transport" className="mt-official-link">
              <ArrowLeft size={14} /> All Transport Categories
            </Link>
            <nav className="mt-mode-tabs" style={{ marginBottom: 0 }} aria-label="Switch transport corridor">
              {Object.entries(MODE_META).map(([key]) => (
                <Link
                  key={key}
                  to={`/travel-journal/transport/${key}`}
                  className={`mt-mode-tab ${cleanMode === key ? 'active' : ''}`}
                >
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Link>
              ))}
            </nav>
          </div>

          {cleanMode === 'roadways' && (
            <>
              <section className="mt-dir-block">
                <h2><MapPin size={19} color="#073B35" /> 1. Regional Road Connectivity</h2>
                <p className="mt-dir-lead">{roadData.overview}</p>
                <div className="mt-info-cards-grid">
                  {(roadData.regionalConnectivity || []).map((c, idx) => (
                    <div key={idx} className="mt-info-subcard">
                      <span className="mt-info-subcard-tag">{c.corridor}</span>
                      <h3>{Array.isArray(c.destinations) ? c.destinations.join(' • ') : c.route}</h3>
                      <p>{c.notes}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-dir-block">
                <h2><Route size={19} color="#073B35" /> 2. National Highways Directory</h2>
                <p className="mt-dir-lead">Verified highway corridors serving Dakshina Kannada district and adjoining onward routes.</p>
                <div className="mt-table-wrap">
                  <table className="mt-dir-table">
                    <thead>
                      <tr>
                        <th>Highway</th>
                        <th>Stretch / Alignment</th>
                        <th>Key Towns &amp; Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(roadData.highways || []).map((nh) => (
                        <tr key={nh.number}>
                          <td><span className="mt-code-pill">{nh.number}</span></td>
                          <td>
                            <strong>{nh.route}</strong>
                            {nh.directThroughMangaluru && (
                              <div style={{ fontSize: '0.8rem', color: '#073B35', marginTop: '4px', fontWeight: 600 }}>
                                {nh.directThroughMangaluru}
                              </div>
                            )}
                          </td>
                          <td>
                            <div>{nh.importance}</div>
                            {nh.connectingTowns && (
                              <div style={{ fontSize: '0.82rem', color: '#4A5A55', marginTop: '4px' }}>
                                <strong>Key Points:</strong> {nh.connectingTowns}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="mt-dir-block">
                <h2><Building2 size={19} color="#073B35" /> 3. Major Bus Terminals</h2>
                <p className="mt-dir-lead">Inter-district KSRTC stands, urban State Bank bus terminus, and taluk-level bus hubs.</p>
                <div className="mt-info-cards-grid">
                  {(roadData.busTerminals || []).map((term) => (
                    <div key={term.name} className="mt-info-subcard">
                      <span className="mt-info-subcard-tag">{term.role}</span>
                      <h3>{term.name}</h3>
                      <p><strong>Location:</strong> {term.location}</p>
                      <p style={{ marginTop: '0.35rem' }}>{term.connectivity}</p>
                      {term.mapLink && (
                        <p style={{ marginTop: '0.45rem' }}>
                          <a href={term.mapLink} target="_blank" rel="noopener noreferrer" style={{ color: '#073B35', fontWeight: 600, fontSize: '0.82rem' }}>
                            View Terminal Map ↗
                          </a>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-dir-block">
                <h2><MapPin size={19} color="#073B35" /> 4. Major Road Junctions &amp; Traffic Hubs</h2>
                <p className="mt-dir-lead">Distinct classification between highway interchanges, city roundabouts, and bus boarding points.</p>
                <div className="mt-table-wrap">
                  <table className="mt-dir-table">
                    <thead>
                      <tr>
                        <th>Junction Name</th>
                        <th>Classification</th>
                        <th>Routes Connected &amp; Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(roadData.majorJunctions || []).map((j) => (
                        <tr key={j.name}>
                          <td><strong>{j.name}</strong></td>
                          <td><span className="mt-info-subcard-tag" style={{ marginBottom: 0 }}>{j.type}</span></td>
                          <td>{j.detail}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="mt-dir-block">
                <h2><CheckCircle2 size={19} color="#073B35" /> 5. Local Transit &amp; Official Road Links</h2>
                <div className="mt-info-cards-grid" style={{ marginBottom: '1.1rem' }}>
                  {(roadData.localTransit || []).map((lt) => (
                    <div key={lt.mode} className="mt-info-subcard">
                      <h3>{lt.mode}</h3>
                      <p>{lt.info}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-official-links">
                  {(roadData.officialLinks || []).map((lnk) => (
                    <a key={lnk.url} href={lnk.url} target="_blank" rel="noopener noreferrer" className="mt-official-link">
                      {lnk.label} <ExternalLink size={13} />
                    </a>
                  ))}
                </div>
              </section>
            </>
          )}

          {cleanMode === 'railways' && (
            <>
              <section className="mt-dir-block">
                <h2><Train size={19} color="#073B35" /> Railway Stations in Mangaluru &amp; Dakshina Kannada</h2>
                <p className="mt-dir-lead">{railData.overview}</p>
                <div className="mt-table-wrap">
                  <table className="mt-dir-table">
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Station Name</th>
                        <th>Location &amp; Facilities</th>
                        <th>Corridor Role &amp; Transfers</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(railData.stations || []).map((st) => (
                        <tr key={st.code}>
                          <td><span className="mt-code-pill">{st.code}</span></td>
                          <td><strong>{st.name}</strong></td>
                          <td>
                            <div>{st.location}</div>
                            {st.facilities && (
                              <div style={{ fontSize: '0.8rem', color: '#4A5A55', marginTop: '4px' }}>
                                {st.facilities}
                              </div>
                            )}
                          </td>
                          <td>
                            <div>{st.connectivity}</div>
                            {st.localAccess && (
                              <div style={{ fontSize: '0.8rem', color: '#073B35', marginTop: '4px', fontWeight: 600 }}>
                                {st.localAccess}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="mt-dir-block">
                <h2><Route size={19} color="#073B35" /> Regional Railway Corridors</h2>
                <div className="mt-info-cards-grid">
                  {(railData.corridors || []).map((cor) => (
                    <div key={cor.name} className="mt-info-subcard">
                      <span className="mt-info-subcard-tag">Rail Corridor</span>
                      <h3>{cor.name}</h3>
                      <p>{cor.path || cor.notes}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-official-strip">
                <h3>Official Indian Railways Portals</h3>
                <p>
                  {railData.scheduleNotice || 'Train numbers, running days, and halts vary seasonally — always verify live train status and platform details on NTES / IRCTC before departure.'}
                </p>
                <div className="mt-official-links">
                  {(railData.officialLinks || []).map((lnk) => (
                    <a key={lnk.url} href={lnk.url} target="_blank" rel="noopener noreferrer" className="mt-official-link">
                      {lnk.label} <ExternalLink size={13} />
                    </a>
                  ))}
                </div>
              </section>
            </>
          )}

          {cleanMode === 'airways' && (
            <>
              <section className="mt-dir-block">
                <h2><Plane size={19} color="#073B35" /> {airData.airportName || 'Mangaluru International Airport'} ({airData.iataCode || 'IXE'})</h2>
                <p className="mt-dir-lead">{airData.overview}</p>
                <div className="mt-info-cards-grid">
                  <div className="mt-info-subcard">
                    <span className="mt-info-subcard-tag">Airport Details</span>
                    <h3>Location &amp; Terminal Facilities</h3>
                    <p>{airData.location}</p>
                    {Array.isArray(airData.facilities) && airData.facilities.length > 0 && (
                      <ul>
                        {airData.facilities.map((fac, idx) => (
                          <li key={idx}>{fac}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="mt-info-subcard">
                    <span className="mt-info-subcard-tag">Air Connectivity</span>
                    <h3>Domestic &amp; International Scope</h3>
                    <p><strong>Domestic:</strong> {airData.connectivity?.domestic}</p>
                    <p style={{ marginTop: '0.5rem' }}><strong>International:</strong> {airData.connectivity?.international}</p>
                  </div>
                  <div className="mt-info-subcard">
                    <span className="mt-info-subcard-tag">Ground Transfers</span>
                    <h3>Reaching the City</h3>
                    <ul>
                      {(airData.groundAccess || []).map((t, idx) => (
                        <li key={idx}><strong>{t.mode}:</strong> {t.detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mt-official-strip">
                <h3>Official Aviation &amp; Airport Links</h3>
                <p>Last Verified: {airData.lastVerified}. Always verify current airline operating routes directly via official portals.</p>
                <div className="mt-official-links">
                  {(airData.officialLinks || []).map((lnk) => (
                    <a key={lnk.url} href={lnk.url} target="_blank" rel="noopener noreferrer" className="mt-official-link">
                      {lnk.label} <ExternalLink size={13} />
                    </a>
                  ))}
                </div>
              </section>
            </>
          )}

          {cleanMode === 'waterways' && (
            <>
              <section className="mt-dir-block">
                <h2><Anchor size={19} color="#073B35" /> Ports, Harbour &amp; Local Ferry Distinctions</h2>
                <p className="mt-dir-lead">{waterData.clarityNotice || waterData.overview}</p>
                <div className="mt-info-cards-grid">
                  {(waterData.facilities || []).map((fac) => (
                    <div key={fac.name} className="mt-info-subcard">
                      <span className="mt-info-subcard-tag">{fac.type}</span>
                      <h3>{fac.name}</h3>
                      <p><strong>Location:</strong> {fac.location}</p>
                      <p style={{ marginTop: '0.4rem' }}>{fac.passengerAvailability}</p>
                      <p style={{ marginTop: '0.45rem', color: '#073B35', fontWeight: 600 }}>
                        Public Access: {fac.accessRules}
                      </p>
                      {fac.source && (
                        <p style={{ marginTop: '0.35rem', fontSize: '0.78rem', color: '#55645F' }}>
                          Source: {fac.source}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-official-strip">
                <h3>
                  <ShieldAlert size={16} style={{ verticalAlign: 'text-bottom', marginRight: '6px' }} />
                  Official Maritime Authority Portals
                </h3>
                <p>Port entry inside NMPT is restricted to authorized cargo, port staff, and ticketed cruise passengers under ISPS security.</p>
                <div className="mt-official-links">
                  {(waterData.officialLinks || []).map((lnk) => (
                    <a key={lnk.url} href={lnk.url} target="_blank" rel="noopener noreferrer" className="mt-official-link">
                      {lnk.label} <ExternalLink size={13} />
                    </a>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
