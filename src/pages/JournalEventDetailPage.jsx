import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { travelJournalService } from '../services/travelJournalService'
import {
  ArrowRight,
  Calendar,
  CalendarPlus,
  ChevronRight,
  Clock,
  MapPin,
  Share2,
} from 'lucide-react'
import {
  createEventCalendarFile,
  formatEventDateLabel,
  getConfirmedEventDates,
  getEventDateStatusLabel,
} from '../utils/eventUtils'
import './JournalEventDetailPage.css'

const getList = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean)
  if (typeof value !== 'string') return []
  return value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
}

export default function JournalEventDetailPage() {
  const { eventSlug } = useParams()
  const eventData = useMemo(() => travelJournalService.getEventBySlug(eventSlug), [eventSlug])
  const [feedbackState, setFeedbackState] = useState({ eventSlug: null, message: '' })
  const feedback = feedbackState.eventSlug === eventSlug ? feedbackState.message : ''
  const setFeedback = (message) => setFeedbackState({ eventSlug, message })

  useEffect(() => {
    if (!eventData) return undefined

    const previousTitle = document.title
    const descriptionMeta = document.querySelector('meta[name="description"]')
    const previousDescription = descriptionMeta?.getAttribute('content')
    const shouldCreateDescription = !descriptionMeta
    const activeDescriptionMeta = descriptionMeta || document.createElement('meta')
    if (shouldCreateDescription) {
      activeDescriptionMeta.setAttribute('name', 'description')
      document.head.appendChild(activeDescriptionMeta)
    }

    document.title = eventData.seoTitle || `${eventData.title} | Events & Festivals | MangaloreTravells`
    activeDescriptionMeta.setAttribute(
      'content',
      eventData.seoDescription || eventData.shortIntro || eventData.description || ''
    )

    return () => {
      document.title = previousTitle
      if (shouldCreateDescription) {
        activeDescriptionMeta.remove()
      } else if (previousDescription !== null) {
        activeDescriptionMeta.setAttribute('content', previousDescription)
      }
    }
  }, [eventData])

  const relatedEvents = useMemo(() => {
    if (!eventData) return []
    const events = travelJournalService.getEvents()
    const relatedIds = Array.isArray(eventData.relatedEvents) ? eventData.relatedEvents : []
    if (relatedIds.length) {
      return relatedIds
        .map((relatedId) => events.find((event) => event.id === relatedId || event.slug === relatedId))
        .filter((event) => event && event.id !== eventData.id)
        .slice(0, 4)
    }
    return events
      .filter((event) => event.id !== eventData.id && event.category === eventData.category)
      .slice(0, 4)
  }, [eventData])

  const highlights = getList(eventData?.highlights)
  const schedule = getList(eventData?.schedule)
  const visitorInfo = getList(eventData?.visitorInfo)
  const dates = eventData ? getConfirmedEventDates(eventData) : null
  const hasCoordinates = String(eventData?.latitude ?? '').trim() !== '' &&
    String(eventData?.longitude ?? '').trim() !== '' &&
    Number.isFinite(Number(eventData.latitude)) &&
    Number.isFinite(Number(eventData.longitude))
  const mapQuery = hasCoordinates
    ? `${eventData.latitude},${eventData.longitude}`
    : eventData?.venue || eventData?.location
  const directionsUrl = eventData?.directionsUrl ||
    (mapQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}` : null)
  const eventDateLabel = eventData ? formatEventDateLabel(eventData) : ''

  const handleAddToCalendar = () => {
    if (!eventData) return
    const calendarContent = createEventCalendarFile(eventData)
    if (!calendarContent) {
      setFeedback('Calendar download is available after exact dates are confirmed.')
      return
    }

    const calendarUrl = URL.createObjectURL(
      new Blob([calendarContent], { type: 'text/calendar;charset=utf-8' })
    )
    const downloadLink = document.createElement('a')
    downloadLink.href = calendarUrl
    downloadLink.download = `${eventData.slug || eventData.id}.ics`
    document.body.appendChild(downloadLink)
    downloadLink.click()
    downloadLink.remove()
    window.setTimeout(() => URL.revokeObjectURL(calendarUrl), 1000)
    setFeedback('Calendar file downloaded.')
  }

  const handleShare = async () => {
    if (!eventData) return
    try {
      if (navigator.share) {
        await navigator.share({
          title: eventData.title,
          text: eventData.shortIntro || eventData.description,
          url: window.location.href,
        })
        setFeedback('Event shared.')
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href)
        setFeedback('Event link copied.')
      } else {
        setFeedback('Sharing is not available in this browser.')
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        setFeedback('Could not share this event. Please copy the page link from your browser.')
      }
    }
  }

  if (!eventData) {
    return (
      <div className="journal-event-detail-page">
        <Navbar />
        <main className="event-not-found">
          <h1>Event not found</h1>
          <p>This event may have been removed or is not currently published.</p>
          <Link to="/travel-journal/events">Browse Events &amp; Festivals</Link>
        </main>
        <SiteFooter />
      </div>
    )
  }

  const navigationSections = [
    { id: 'event-overview', label: 'Overview', visible: true },
    { id: 'event-celebrations', label: 'Celebrations', visible: Boolean(eventData.traditions || highlights.length) },
    { id: 'event-schedule', label: 'Schedule', visible: Boolean(eventData.season || eventData.seasonalPeriod || eventData.schedule || dates) },
    { id: 'event-reach', label: 'How to Reach', visible: Boolean(eventData.venue || eventData.location || eventData.howToReach) },
    { id: 'event-visitor-tips', label: 'Visitor Tips', visible: Boolean(eventData.etiquette || visitorInfo.length) },
  ].filter((section) => section.visible)

  return (
    <div className="journal-event-detail-page">
      <Navbar />

      <header className="event-detail-header">
        <div className="event-container">
          <nav className="journal-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/travel-journal/events">Events &amp; Festivals</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="current">{eventData.title}</span>
          </nav>

          <div className={`event-intro-grid${eventData.imageMeta?.license && eventData.image ? ' has-event-photo' : ''}`}>
            <div className="event-intro-copy">
              <span className="event-tag-pill">{eventData.category || 'Cultural Event'}</span>
              <h1 className="event-main-headline">{eventData.title}</h1>
              <p className="event-intro-summary">{eventData.shortIntro || eventData.description}</p>

              <div className="event-intro-meta">
                <span><Calendar size={16} aria-hidden="true" /> {eventDateLabel}</span>
                <span className="event-date-status">{getEventDateStatusLabel(eventData)}</span>
                {(eventData.venue || eventData.location) && (
                  <span><MapPin size={16} aria-hidden="true" /> {eventData.venue || eventData.location}</span>
                )}
              </div>

              <div className="event-cta-actions">
                {directionsUrl && (
                  <a className="event-action-primary" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin size={16} aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                )}
                <button type="button" className="btn-share-event" onClick={handleShare}>
                  <Share2 size={16} aria-hidden="true" />
                  <span>Share</span>
                </button>
                <button
                  type="button"
                  className="btn-add-calendar"
                  onClick={handleAddToCalendar}
                  disabled={!dates}
                  aria-describedby={!dates ? 'event-calendar-note' : undefined}
                >
                  <CalendarPlus size={16} aria-hidden="true" />
                  <span>Add to Calendar</span>
                </button>
              </div>
              {!dates && (
                <p className="event-calendar-note" id="event-calendar-note">
                  Exact dates have not been confirmed. Calendar download will be enabled when they are.
                </p>
              )}
              {feedback && <p className="event-feedback" role="status">{feedback}</p>}
            </div>

            {eventData.imageMeta?.license && eventData.image && (
              <figure className="event-intro-photo">
                <img
                  src={eventData.image}
                  alt={eventData.imageMeta.alt || eventData.title}
                  className="event-hero-photo"
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption>
                  Photo: {eventData.imageMeta.attribution} ·{' '}
                  <a href={eventData.imageMeta.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {eventData.imageMeta.source}
                  </a>{' '}
                  · <a href={eventData.imageMeta.licenseUrl} target="_blank" rel="noopener noreferrer">
                    {eventData.imageMeta.license}
                  </a>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </header>

      <nav className="event-subnav-bar" aria-label="Event sections">
        <div className="event-container event-tabs-track">
          {navigationSections.map((section) => (
            <a key={section.id} className="event-tab-btn" href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="event-content-section">
        <div className="event-container event-layout-grid">
          <div className="event-main-column">
            <section className="event-content-card" id="event-overview">
              <h2 className="tab-section-title">About the Event</h2>
              <p className="tab-lead-text">{eventData.description}</p>
              {eventData.about && <p className="tab-body-text">{eventData.about}</p>}
            </section>

            {(eventData.traditions || highlights.length > 0) && (
              <section className="event-content-card" id="event-celebrations">
                <h2 className="tab-section-title">Celebrations &amp; Highlights</h2>
                {eventData.traditions && <p className="tab-body-text">{eventData.traditions}</p>}
                {highlights.length > 0 && (
                  <ul className="event-highlights-list">
                    {highlights.map((highlight, index) => <li key={`${highlight}-${index}`}>{highlight}</li>)}
                  </ul>
                )}
              </section>
            )}

            {(eventData.season || eventData.seasonalPeriod || eventData.schedule || dates) && (
              <section className="event-content-card" id="event-schedule">
                <h2 className="tab-section-title">Dates &amp; Schedule</h2>
                <p className="tab-body-text">
                  <strong>{dates ? 'Confirmed date:' : 'Annual or seasonal period:'}</strong>{' '}
                  {dates ? eventDateLabel : eventData.seasonalPeriod || eventData.season || 'Dates awaiting announcement'}
                </p>
                {!dates && (
                  <p className="event-notice">
                    Exact event dates and timings have not been confirmed. Check with the organizer before travelling.
                  </p>
                )}
                {schedule.map((item, index) => <p className="tab-body-text" key={`${item}-${index}`}>{item}</p>)}
                {eventData.scheduleSource && (
                  <p className="event-source-note">Schedule reference: {eventData.scheduleSource}</p>
                )}
              </section>
            )}

            {(eventData.venue || eventData.location || eventData.howToReach) && (
              <section className="event-content-card" id="event-reach">
                <h2 className="tab-section-title">How to Reach</h2>
                {eventData.venue && <p className="tab-body-text"><strong>Venue:</strong> {eventData.venue}</p>}
                {eventData.location && <p className="tab-body-text"><strong>Location:</strong> {eventData.location}</p>}
                {eventData.howToReach && <p className="tab-body-text">{eventData.howToReach}</p>}
                {!eventData.howToReach && (
                  <p className="event-notice">
                    Use the directions link above to check the venue location. Confirm local transit and access details with the event organizer.
                  </p>
                )}
              </section>
            )}

            {(eventData.etiquette || visitorInfo.length > 0) && (
              <section className="event-content-card" id="event-visitor-tips">
                <h2 className="tab-section-title">Visitor Information</h2>
                {eventData.etiquette && <p className="tab-body-text">{eventData.etiquette}</p>}
                {visitorInfo.map((item, index) => <p className="tab-body-text" key={`${item}-${index}`}>{item}</p>)}
              </section>
            )}
          </div>

          <aside className="event-sidebar-column">
            <section className="sidebar-venue-card">
              <h2>Event Information</h2>
              <dl className="event-info-list">
                <div><dt>Event type</dt><dd>{eventData.category || 'Cultural event'}</dd></div>
                {(eventData.venue || eventData.location) && (
                  <div><dt>Venue</dt><dd>{eventData.venue || eventData.location}</dd></div>
                )}
                {eventData.location && <div><dt>Location</dt><dd>{eventData.location}</dd></div>}
                <div><dt>Date</dt><dd>{eventDateLabel} · {getEventDateStatusLabel(eventData)}</dd></div>
                {eventData.startTime && <div><dt>Time</dt><dd>{eventData.startTime}{eventData.endTime ? `–${eventData.endTime}` : ''} IST</dd></div>}
                {(eventData.organizer || eventData.source) && (
                  <div><dt>Organizer / reference</dt><dd>{eventData.organizer || eventData.source}</dd></div>
                )}
                {eventData.entryInformation && <div><dt>Entry</dt><dd>{eventData.entryInformation}</dd></div>}
                {eventData.lastVerifiedDate && <div><dt>Last verified</dt><dd>{eventData.lastVerifiedDate}</dd></div>}
              </dl>
              {eventData.officialSourceUrl && (
                <a className="event-official-link" href={eventData.officialSourceUrl} target="_blank" rel="noopener noreferrer">
                  Official event information <ArrowRight size={14} aria-hidden="true" />
                </a>
              )}
              {directionsUrl && (
                <a className="event-directions-link" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin size={15} aria-hidden="true" /> Get Directions
                </a>
              )}
              {eventData.scheduleUpdatedAt && (
                <p className="event-source-note"><Clock size={13} aria-hidden="true" /> Updated {eventData.scheduleUpdatedAt}</p>
              )}
            </section>

            <section className="event-travel-cta">
              <h2>Need help planning your visit?</h2>
              <p>Explore local travel options for your trip.</p>
              <Link to="/packages">Explore travel packages <ArrowRight size={14} aria-hidden="true" /></Link>
            </section>
          </aside>
        </div>

        {relatedEvents.length > 0 && (
          <section className="event-container event-related-section" aria-labelledby="related-events-title">
            <h2 id="related-events-title">Related Events &amp; Festivals</h2>
            <div className="event-related-grid">
              {relatedEvents.map((event) => {
                const title = event.title || event.name || 'Event details'
                return (
                  <Link
                    key={event.id || event.slug}
                    to={`/travel-journal/events/${event.slug || event.id}`}
                    className="event-related-card"
                  >
                    {event.imageMeta?.license && event.image && (
                      <img src={event.image} alt={event.imageMeta.alt || title} loading="lazy" decoding="async" />
                    )}
                    <span>{event.category || 'Events & Festivals'}</span>
                    <h3>{title}</h3>
                    <p>{formatEventDateLabel(event)}</p>
                  </Link>
                )
              })}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
