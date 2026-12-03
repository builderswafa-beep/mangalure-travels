import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Users,
  IndianRupee,
  Briefcase,
  Clock,
  Compass,
  Car,
  Hotel,
  Luggage,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Send,
  ShieldCheck,
  Tag,
  Headphones,
  ExternalLink,
  ChevronRight,
  ChevronDown
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { destinationsData } from '../data/destinationsData'
import { footerData } from '../data/footerData'
import coastalSunsetImg from '../assets/coastal-sunset-landscape.jpg'
import discoverBeachSunsetImg from '../assets/discover-beach-sunset.jpg'
import './ContactPage.css'

// 5 Interactive Services for the Hero Service Strip
const interactiveServices = [
  { id: 'tour-packages', label: 'Tour Packages', formValue: 'Tour Packages', icon: Luggage },
  { id: 'cab-transport', label: 'Cab & Transport', formValue: 'Cab & Transportation', icon: Car },
  { id: 'hotel-booking', label: 'Hotel Booking', formValue: 'Hotel & Resort Booking', icon: Hotel },
  { id: 'custom-trips', label: 'Custom Trips', formValue: 'Customized Tour Packages', icon: Compass },
  { id: 'group-tours', label: 'Group Tours', formValue: 'Family & Group Tours', icon: Users },
]

// Travel service options for the enquiry form
const serviceOptions = [
  'Tour Packages',
  'Cab & Transportation',
  'Hotel & Resort Booking',
  'Customized Tour Packages',
  'Family & Group Tours',
  'Weekend Getaways',
  'Pilgrimage & Spiritual Tours',
  'Adventure & Nature Tours',
  'Other Travel Service',
]

// Budget range options
const budgetOptions = [
  'Flexible Budget',
  'Below ₹5,000',
  '₹5,000–₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  'Above ₹50,000',
]

// Traveller count options
const travellerOptions = [
  '1 Person (Solo)',
  '2 People (Couple)',
  '3 – 5 People (Small Family/Group)',
  '6 – 10 People (Medium Group)',
  '10+ People (Large Group)',
]

export default function ContactPage() {
  const navigate = useNavigate()
  const location = useLocation()

  // Format today's date for date-picker min attribute (YYYY-MM-DD)
  const todayStr = new Date().toISOString().split('T')[0]

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    destination: '',
    travelService: 'Tour Packages',
    travelDate: '',
    travellers: '2 People (Couple)',
    budget: 'Flexible Budget',
    message: '',
  })

  // Selected Service Strip tracking
  const [activeServiceStrip, setActiveServiceStrip] = useState('tour-packages')

  // UI States
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedData, setSubmittedData] = useState(null)
  const [submissionId, setSubmissionId] = useState('')

  // Scroll to top on mount & SEO Meta
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Contact MangaloreTravells | Plan Your Trip from Mangalore'

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.name = 'description'
      document.head.appendChild(metaDesc)
    }
    metaDesc.content =
      'Contact MangaloreTravells for affordable tour packages, customized trips, cab services and local travel assistance in Mangalore and coastal Karnataka.'

    // Inspect if query params pre-select destination or service
    const searchParams = new URLSearchParams(location.search)
    const destParam = searchParams.get('dest') || searchParams.get('destination')
    const serviceParam = searchParams.get('service')

    if (destParam) {
      const match = destinationsData.find(
        (d) => d.slug.toLowerCase() === destParam.toLowerCase() || d.name.toLowerCase() === destParam.toLowerCase()
      )
      if (match) {
        setFormData((prev) => ({ ...prev, destination: match.name }))
      }
    }

    if (serviceParam) {
      const matchService = interactiveServices.find(
        (s) => s.id === serviceParam || s.formValue.toLowerCase().includes(serviceParam.toLowerCase())
      )
      if (matchService) {
        setFormData((prev) => ({ ...prev, travelService: matchService.formValue }))
        setActiveServiceStrip(matchService.id)
      }
    }
  }, [location.search])

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear error for field once user types
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }

    // Sync service strip if travelService changed manually
    if (name === 'travelService') {
      const matchedStrip = interactiveServices.find((s) => s.formValue === value)
      if (matchedStrip) {
        setActiveServiceStrip(matchedStrip.id)
      } else {
        setActiveServiceStrip('')
      }
    }
  }

  // Handle Interactive Service Strip Click
  const handleServiceStripClick = (service) => {
    setActiveServiceStrip(service.id)
    setFormData((prev) => ({ ...prev, travelService: service.formValue }))

    // Smoothly scroll to the enquiry form
    const formElement = document.getElementById('travel-enquiry-form')
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Form Validation
  const validateForm = () => {
    const newErrors = {}

    // Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.'
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters.'
    }

    // Mobile Number
    const cleanedPhone = formData.phone.replace(/[\s\-\(\)\+]/g, '')
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your mobile number.'
    } else if (cleanedPhone.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.'
    }

    // Email (optional, but validate format if entered)
    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address.'
      }
    }

    // Travel Date (prevent past dates)
    if (formData.travelDate && formData.travelDate < todayStr) {
      newErrors.travelDate = 'Travel date cannot be in the past.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Form Submission
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      const firstErrorKey = Object.keys(errors)[0]
      const el = document.getElementById(`field-${firstErrorKey}`)
      if (el) el.focus()
      return
    }

    setIsSubmitting(true)

    // Store in localStorage for actual persistence
    const refCode = 'MT-' + Math.floor(100000 + Math.random() * 900000)
    const newEnquiry = {
      id: refCode,
      ...formData,
      submittedAt: new Date().toISOString(),
    }

    setTimeout(() => {
      try {
        const stored = JSON.parse(localStorage.getItem('mt_contact_enquiries') || '[]')
        stored.unshift(newEnquiry)
        localStorage.setItem('mt_contact_enquiries', JSON.stringify(stored.slice(0, 50)))
      } catch (err) {
        console.warn('Could not save enquiry to localStorage', err)
      }

      setIsSubmitting(false)
      setSubmissionId(refCode)
      setSubmittedData({ ...formData })
    }, 700)
  }

  // Reset form to submit another
  const handleReset = () => {
    setSubmittedData(null)
    setSubmissionId('')
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      destination: '',
      travelService: 'Tour Packages',
      travelDate: '',
      travellers: '2 People (Couple)',
      budget: 'Flexible Budget',
      message: '',
    })
    setErrors({})
  }

  // WhatsApp Pre-filled link generator
  const getWhatsAppEnquiryLink = (data) => {
    const d = data || formData
    const lines = [
      'Hello MangaloreTravells!',
      'I would like to enquire about travel plans:',
      `• Name: ${d.fullName || 'Guest'}`,
      `• Phone: ${d.phone || 'Not provided'}`,
      d.destination ? `• Destination: ${d.destination}` : null,
      d.travelService ? `• Service: ${d.travelService}` : null,
      d.travelDate ? `• Date: ${d.travelDate}` : null,
      d.travellers ? `• Travellers: ${d.travellers}` : null,
      d.budget ? `• Budget: ${d.budget}` : null,
      d.message ? `• Note: ${d.message}` : null,
    ].filter(Boolean)

    return `https://wa.me/919480123456?text=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <div className="contact-page">
      {/* ── Fixed Global Navigation ────────────────────────────── */}
      <Navbar />

      {/* ── JSON-LD Structured Data for Contact Page ──────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact MangaloreTravells',
            description:
              'Get in touch with MangaloreTravells for tour packages, customized itineraries, cab services, and local travel guidance across Coastal Karnataka and beyond.',
            url: 'https://mangaloretravells.com/contact',
            mainEntity: {
              '@type': 'TravelAgency',
              name: 'MangaloreTravells',
              telephone: '+91-824-249-7890',
              email: 'info@mangaloretravells.com',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Mangalore',
                addressRegion: 'Karnataka',
                addressCountry: 'IN',
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '08:00',
                  closes: '19:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: 'Sunday',
                  opens: '09:00',
                  closes: '17:00',
                },
              ],
            },
          }),
        }}
      />

      {/* ── 01. HERO SECTION: Two-Column Header ──────────────── */}
      <section className="contact-hero" aria-label="Contact Us Hero">
        <div className="contact-container contact-hero__container">
          {/* Left Column: Editorial Heading & Content */}
          <div className="contact-hero__content">
            {/* Breadcrumb Navigation */}
            <nav className="contact-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/" className="contact-breadcrumb-link">
                Home
              </Link>
              <ChevronRight size={13} className="contact-breadcrumb-sep" aria-hidden="true" />
              <span className="contact-breadcrumb-current">Contact Us</span>
            </nav>

            {/* Eyebrow */}
            <div className="contact-hero__eyebrow">
              <span className="contact-hero__eyebrow-dot" aria-hidden="true" />
              <span>LET'S CONNECT</span>
            </div>

            {/* H1 Heading with Subtle Wave Underline */}
            <h1 className="contact-hero__title">
              Contact Us
            </h1>

            {/* Subtle Wavy Gold/Green Accent Underline */}
            <div className="contact-hero__wave-accent" aria-hidden="true">
              <svg width="96" height="12" viewBox="0 0 96 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M2 6C16 1.8 28 10.2 42 6C56 1.8 68 10.2 82 6C87 4.5 91 3.5 94 3.5"
                  stroke="#D4AF55"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Description */}
            <p className="contact-hero__desc">
              Have a destination in mind? Reach out to our local travel team and let’s plan a
              comfortable, memorable and affordable journey for you.
            </p>
          </div>

          {/* Right Column: Authentic 1:1 Coastal Beach Photograph */}
          <div className="contact-hero__media-col">
            <div className="contact-hero__photo-card">
              <img
                src={coastalSunsetImg}
                alt="Coastal Karnataka beach sunset with leaning coconut palm trees and calm Arabian Sea waves"
                className="contact-hero__photo-img"
                loading="eager"
              />
              <div className="contact-hero__photo-badge">
                <MapPin size={13} className="contact-hero__badge-icon" />
                <span>Coastal Karnataka</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02. INTERACTIVE TRAVEL SERVICE STRIP ─────────────── */}
      <section className="contact-service-strip-sec" aria-label="Select Travel Service">
        <div className="contact-container">
          <div className="contact-service-strip" role="tablist" aria-label="Travel Services">
            {interactiveServices.map((service, idx) => {
              const Icon = service.icon
              const isSelected = activeServiceStrip === service.id
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleServiceStripClick(service)}
                  className={`contact-service-item ${isSelected ? 'contact-service-item--active' : ''}`}
                >
                  <span className="contact-service-icon-box">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <span className="contact-service-label">{service.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 03. ENQUIRY FORM & CONTACT INFO SECTION ─────────── */}
      <section
        className="contact-main-section"
        id="travel-enquiry-form"
        aria-label="Send Your Travel Enquiry"
      >
        <div className="contact-container contact-main-grid">
          {/* Left Card (65%): Travel Enquiry Form */}
          <div className="contact-form-card">
            {submittedData ? (
              /* Success / Stored State */
              <div className="contact-form-success" role="alert">
                <div className="contact-success-icon-wrap">
                  <CheckCircle2 size={44} className="contact-success-check" />
                </div>
                <div className="contact-success-ref-pill">
                  Enquiry Reference: <strong>{submissionId}</strong>
                </div>
                <h2 className="contact-success-title">Thank You, {submittedData.fullName}!</h2>
                <p className="contact-success-desc">
                  Your travel enquiry has been securely received by our local coordinators. We
                  will review your requirements and reach out via phone or WhatsApp shortly.
                </p>

                <div className="contact-success-summary">
                  <div className="contact-summary-row">
                    <span className="contact-summary-label">Contact:</span>
                    <span className="contact-summary-val">{submittedData.phone}</span>
                  </div>
                  {submittedData.destination && (
                    <div className="contact-summary-row">
                      <span className="contact-summary-label">Preferred Destination:</span>
                      <span className="contact-summary-val">{submittedData.destination}</span>
                    </div>
                  )}
                  {submittedData.travelService && (
                    <div className="contact-summary-row">
                      <span className="contact-summary-label">Selected Service:</span>
                      <span className="contact-summary-val">{submittedData.travelService}</span>
                    </div>
                  )}
                  {submittedData.travelDate && (
                    <div className="contact-summary-row">
                      <span className="contact-summary-label">Travel Date:</span>
                      <span className="contact-summary-val">{submittedData.travelDate}</span>
                    </div>
                  )}
                </div>

                <div className="contact-success-actions">
                  <a
                    href={getWhatsAppEnquiryLink(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-success-btn-wa"
                  >
                    <MessageSquare size={16} />
                    <span>Send Copy to WhatsApp for Instant Response →</span>
                  </a>
                  <button type="button" onClick={handleReset} className="contact-success-btn-reset">
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              /* Active Enquiry Form */
              <form onSubmit={handleSubmit} noValidate className="contact-form" aria-label="Travel Enquiry Form">
                <div className="contact-form__header">
                  <h2 className="contact-form__title">Send Your Travel Enquiry</h2>
                  <p className="contact-form__subtitle">
                    Tell us your travel plans and our team will get back to you shortly.
                  </p>
                </div>

                {/* Form Fields Grid */}
                <div className="contact-fields-grid">
                  {/* Full Name */}
                  <div className={`contact-field ${errors.fullName ? 'contact-field--error' : ''}`}>
                    <label htmlFor="field-fullName" className="contact-field__label">
                      Full Name <span className="contact-field__req">*</span>
                    </label>
                    <div className="contact-input-wrap">
                      <User size={18} className="contact-input-icon" aria-hidden="true" />
                      <input
                        type="text"
                        id="field-fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Rahul Sharma"
                        className="contact-input"
                        autoComplete="name"
                      />
                    </div>
                    {errors.fullName && (
                      <span className="contact-field__err-msg" role="alert">
                        <AlertCircle size={13} /> {errors.fullName}
                      </span>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div className={`contact-field ${errors.phone ? 'contact-field--error' : ''}`}>
                    <label htmlFor="field-phone" className="contact-field__label">
                      Mobile Number <span className="contact-field__req">*</span>
                    </label>
                    <div className="contact-input-wrap">
                      <Phone size={18} className="contact-input-icon" aria-hidden="true" />
                      <input
                        type="tel"
                        id="field-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 94801 23456"
                        className="contact-input"
                        autoComplete="tel"
                      />
                    </div>
                    {errors.phone && (
                      <span className="contact-field__err-msg" role="alert">
                        <AlertCircle size={13} /> {errors.phone}
                      </span>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className={`contact-field ${errors.email ? 'contact-field--error' : ''}`}>
                    <label htmlFor="field-email" className="contact-field__label">
                      Email Address
                    </label>
                    <div className="contact-input-wrap">
                      <Mail size={18} className="contact-input-icon" aria-hidden="true" />
                      <input
                        type="email"
                        id="field-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. rahul@example.com"
                        className="contact-input"
                        autoComplete="email"
                      />
                    </div>
                    {errors.email && (
                      <span className="contact-field__err-msg" role="alert">
                        <AlertCircle size={13} /> {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Preferred Destination (Dynamic) */}
                  <div className="contact-field">
                    <label htmlFor="field-destination" className="contact-field__label">
                      Preferred Destination
                    </label>
                    <div className="contact-input-wrap">
                      <MapPin size={18} className="contact-input-icon" aria-hidden="true" />
                      <select
                        id="field-destination"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        className="contact-select"
                      >
                        <option value="">Select a Destination</option>
                        {destinationsData.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name} {d.subtitle ? `(${d.subtitle})` : ''}
                          </option>
                        ))}
                        <option value="Other Destination">Other Destination</option>
                      </select>
                    </div>
                  </div>

                  {/* Travel Service */}
                  <div className="contact-field">
                    <label htmlFor="field-travelService" className="contact-field__label">
                      Travel Service
                    </label>
                    <div className="contact-input-wrap">
                      <Briefcase size={18} className="contact-input-icon" aria-hidden="true" />
                      <select
                        id="field-travelService"
                        name="travelService"
                        value={formData.travelService}
                        onChange={handleChange}
                        className="contact-select"
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Expected Travel Date */}
                  <div className={`contact-field ${errors.travelDate ? 'contact-field--error' : ''}`}>
                    <label htmlFor="field-travelDate" className="contact-field__label">
                      Expected Travel Date
                    </label>
                    <div className="contact-input-wrap">
                      <Calendar size={18} className="contact-input-icon" aria-hidden="true" />
                      <input
                        type="date"
                        id="field-travelDate"
                        name="travelDate"
                        min={todayStr}
                        value={formData.travelDate}
                        onChange={handleChange}
                        className="contact-input contact-input--date"
                      />
                    </div>
                    {errors.travelDate && (
                      <span className="contact-field__err-msg" role="alert">
                        <AlertCircle size={13} /> {errors.travelDate}
                      </span>
                    )}
                  </div>

                  {/* Number of Travellers */}
                  <div className="contact-field">
                    <label htmlFor="field-travellers" className="contact-field__label">
                      Number of Travellers
                    </label>
                    <div className="contact-input-wrap">
                      <Users size={18} className="contact-input-icon" aria-hidden="true" />
                      <select
                        id="field-travellers"
                        name="travellers"
                        value={formData.travellers}
                        onChange={handleChange}
                        className="contact-select"
                      >
                        {travellerOptions.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Budget Range */}
                  <div className="contact-field">
                    <label htmlFor="field-budget" className="contact-field__label">
                      Budget Range (Optional)
                    </label>
                    <div className="contact-input-wrap">
                      <IndianRupee size={18} className="contact-input-icon" aria-hidden="true" />
                      <select
                        id="field-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="contact-select"
                      >
                        {budgetOptions.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Additional Requirements / Message (Full-width) */}
                  <div className="contact-field contact-field--full">
                    <label htmlFor="field-message" className="contact-field__label">
                      Additional Requirements / Message
                    </label>
                    <div className="contact-input-wrap contact-input-wrap--textarea">
                      <MessageSquare size={18} className="contact-input-icon contact-input-icon--top" aria-hidden="true" />
                      <textarea
                        id="field-message"
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us any specific attractions you'd like to visit, vehicle preferences, or custom requirements..."
                        className="contact-textarea"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Action & Privacy */}
                <div className="contact-form__footer">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="contact-submit-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="contact-spinner" aria-hidden="true" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Travel Enquiry</span>
                        <ArrowRight size={17} className="contact-submit-btn__arrow" />
                      </>
                    )}
                  </button>

                  <div className="contact-form__privacy-note">
                    <span>We respect your privacy. Your information is securely handled to plan your journey.</span>
                    <a href="#privacy" className="contact-privacy-link">Privacy Policy</a>
                  </div>
                </div>

                {/* Alternative Quick WhatsApp Direct Action */}
                <div className="contact-form__wa-alternative">
                  <span>Prefer an instant chat?</span>
                  <a
                    href={getWhatsAppEnquiryLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-wa-direct-link"
                  >
                    <MessageSquare size={15} />
                    <span>Inquire directly on WhatsApp →</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right Card (35%): Deep Forest Green Contact Information */}
          <div className="contact-info-card">
            {/* Header */}
            <div className="contact-info__header">
              <span className="contact-info__eyebrow">GET IN TOUCH</span>
              <h2 className="contact-info__title">
                We Are Here<br />
                to <span className="contact-info__title-highlight">Help.</span>
              </h2>
            </div>

            {/* Information Blocks */}
            <div className="contact-info__blocks">
              {/* Our Location */}
              <div className="contact-info__block">
                <div className="contact-info__icon-box">
                  <MapPin size={20} strokeWidth={2} />
                </div>
                <div className="contact-info__block-text">
                  <span className="contact-info__block-label">Our Location</span>
                  <p className="contact-info__block-val">{footerData.contact.location}</p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="contact-info__block">
                <div className="contact-info__icon-box">
                  <Phone size={20} strokeWidth={2} />
                </div>
                <div className="contact-info__block-text">
                  <span className="contact-info__block-label">Phone & WhatsApp</span>
                  <div className="contact-info__contact-links">
                    <a href={footerData.contact.phoneHref} className="contact-info__link">
                      {footerData.contact.phone} <span className="contact-info__tag">Office</span>
                    </a>
                    <a
                      href={footerData.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info__link contact-info__link--wa"
                    >
                      {footerData.contact.whatsapp} <span className="contact-info__tag contact-info__tag--wa">WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Email Address */}
              <div className="contact-info__block">
                <div className="contact-info__icon-box">
                  <Mail size={20} strokeWidth={2} />
                </div>
                <div className="contact-info__block-text">
                  <span className="contact-info__block-label">Email</span>
                  <a href={footerData.contact.emailHref} className="contact-info__link">
                    {footerData.contact.email}
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="contact-info__block">
                <div className="contact-info__icon-box">
                  <Clock size={20} strokeWidth={2} />
                </div>
                <div className="contact-info__block-text">
                  <span className="contact-info__block-label">Working Hours</span>
                  <p className="contact-info__block-val">
                    Mon – Sat: 8:00 AM – 7:00 PM<br />
                    Sunday: 9:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Coastal Silhouette Line Art Decoration */}
            <div className="contact-info__bottom-decoration" aria-hidden="true">
              <svg viewBox="0 0 240 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="contact-palm-svg">
                {/* Minimal Palm silhouette branches */}
                <path d="M180 70 Q185 35 210 20" stroke="rgba(212, 175, 85, 0.25)" strokeWidth="2" fill="none" />
                <path d="M210 20 Q195 10 175 16" stroke="rgba(212, 175, 85, 0.22)" strokeWidth="1.8" fill="none" />
                <path d="M210 20 Q215 5 235 8" stroke="rgba(212, 175, 85, 0.22)" strokeWidth="1.8" fill="none" />
                <path d="M210 20 Q225 22 240 32" stroke="rgba(212, 175, 85, 0.2)" strokeWidth="1.8" fill="none" />
                <path d="M210 20 Q200 30 188 42" stroke="rgba(212, 175, 85, 0.2)" strokeWidth="1.8" fill="none" />

                {/* Second Palm */}
                <path d="M220 70 Q215 45 228 32" stroke="rgba(212, 175, 85, 0.2)" strokeWidth="1.8" fill="none" />
                <path d="M228 32 Q218 24 205 28" stroke="rgba(212, 175, 85, 0.18)" strokeWidth="1.5" fill="none" />
                <path d="M228 32 Q238 22 250 25" stroke="rgba(212, 175, 85, 0.18)" strokeWidth="1.5" fill="none" />

                {/* Distant gentle shore waves */}
                <path d="M10 65 Q40 60 70 65 T130 65" stroke="rgba(212, 175, 85, 0.15)" strokeWidth="1.5" fill="none" />
                <path d="M40 68 Q70 64 100 68 T160 68" stroke="rgba(212, 175, 85, 0.12)" strokeWidth="1.2" fill="none" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04. QUICK CONTACT CARDS SECTION ─────────────────── */}
      <section className="contact-quick-cards-sec" aria-label="Quick Contact Options">
        <div className="contact-container">
          <div className="contact-quick-cards-grid">
            {/* Card 1: Talk to Us */}
            <a href={footerData.contact.phoneHref} className="contact-quick-card">
              <div className="contact-quick-card__icon-box">
                <Phone size={22} className="contact-quick-card__icon" />
              </div>
              <div className="contact-quick-card__content">
                <h3 className="contact-quick-card__title">Talk to Us</h3>
                <p className="contact-quick-card__desc">Speak directly with our travel team.</p>
              </div>
              <div className="contact-quick-card__arrow-box" aria-hidden="true">
                <ArrowRight size={17} />
              </div>
            </a>

            {/* Card 2: Chat on WhatsApp */}
            <a
              href={footerData.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-quick-card"
            >
              <div className="contact-quick-card__icon-box">
                <MessageSquare size={22} className="contact-quick-card__icon" />
              </div>
              <div className="contact-quick-card__content">
                <h3 className="contact-quick-card__title">Chat on WhatsApp</h3>
                <p className="contact-quick-card__desc">
                  Get travel assistance, trip suggestions and package details.
                </p>
              </div>
              <div className="contact-quick-card__arrow-box" aria-hidden="true">
                <ArrowRight size={17} />
              </div>
            </a>

            {/* Card 3: Email Us */}
            <a href={footerData.contact.emailHref} className="contact-quick-card">
              <div className="contact-quick-card__icon-box">
                <Mail size={22} className="contact-quick-card__icon" />
              </div>
              <div className="contact-quick-card__content">
                <h3 className="contact-quick-card__title">Email Us</h3>
                <p className="contact-quick-card__desc">
                  Send your travel requirements to our team.
                </p>
              </div>
              <div className="contact-quick-card__arrow-box" aria-hidden="true">
                <ArrowRight size={17} />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ── 05. LOCATION AND LOCAL TRAVEL EXPERTISE ─────────── */}
      <section className="contact-location-sec" aria-label="Location and Service Area">
        <div className="contact-container">
          <div className="contact-location-grid">
            {/* Left Column: Functional Google Map */}
            <div className="contact-map-col">
              <div className="contact-map-card">
                <iframe
                  title="MangaloreTravells Service Area - Mangalore, Karnataka"
                  src="https://maps.google.com/maps?q=Mangalore%2C+Karnataka%2C+India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="contact-map-iframe"
                />
                <div className="contact-map-pin-pill">
                  <MapPin size={14} className="contact-map-pin-icon" />
                  <div>
                    <strong>Mangalore</strong>
                    <span>Karnataka, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Local Rooted Content */}
            <div className="contact-location-content">
              <div className="contact-location__eyebrow">
                <span className="contact-location__eyebrow-dash" aria-hidden="true" />
                <span>LOCALLY ROOTED</span>
              </div>

              <h2 className="contact-location__title">
                Based in Mangalore.
                <span className="contact-location__title-sub">
                  Inspired by <em>Coastal Karnataka.</em>
                </span>
              </h2>

              <p className="contact-location__desc">
                Connect with our local travel team to discover Mangalore, Udupi, Coorg, Gokarna and
                beyond through thoughtfully planned travel experiences.
              </p>

              <div className="contact-location__cta-wrap">
                <a
                  href="https://maps.google.com/?q=Mangalore,+Karnataka,+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-location__cta-btn"
                >
                  <MapPin size={16} />
                  <span>Get Directions</span>
                  <ArrowRight size={15} />
                </a>
              </div>

              {/* Minimal Palm Sketch Illustration Accent */}
              <div className="contact-location__decor" aria-hidden="true">
                <svg viewBox="0 0 160 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="contact-location-palm-svg">
                  <path d="M120 80 Q125 45 145 28" stroke="rgba(7, 59, 53, 0.25)" strokeWidth="2" fill="none" />
                  <path d="M145 28 Q135 15 115 22" stroke="rgba(7, 59, 53, 0.22)" strokeWidth="1.6" fill="none" />
                  <path d="M145 28 Q150 12 165 18" stroke="rgba(7, 59, 53, 0.22)" strokeWidth="1.6" fill="none" />
                  <path d="M145 28 Q155 35 160 48" stroke="rgba(7, 59, 53, 0.18)" strokeWidth="1.6" fill="none" />
                  <path d="M145 28 Q135 38 122 52" stroke="rgba(7, 59, 53, 0.18)" strokeWidth="1.6" fill="none" />

                  <path d="M90 80 Q98 50 115 38" stroke="rgba(7, 59, 53, 0.2)" strokeWidth="1.8" fill="none" />
                  <path d="M115 38 Q102 28 88 32" stroke="rgba(7, 59, 53, 0.18)" strokeWidth="1.4" fill="none" />
                  <path d="M115 38 Q125 24 135 28" stroke="rgba(7, 59, 53, 0.18)" strokeWidth="1.4" fill="none" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 06. TRAVEL BENEFITS STRIP (Forest Green) ────────── */}
      <section className="contact-benefits-sec" aria-label="Travel Benefits">
        {/* Shallow Curved Top Boundary */}
        <div className="contact-benefits__wave-divider" aria-hidden="true">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0,24 C360,48 720,0 1080,24 C1260,36 1380,18 1440,12 L1440,48 L0,48 Z"
              fill="#073B35"
            />
          </svg>
        </div>

        <div className="contact-benefits__content-wrap">
          <div className="contact-container">
            <div className="contact-benefits-grid">
              {/* Benefit 1 */}
              <div className="contact-benefit-item">
                <div className="contact-benefit-icon-box">
                  <MapPin size={22} className="contact-benefit-icon" />
                </div>
                <div className="contact-benefit-text">
                  <h3 className="contact-benefit-title">Local Expertise</h3>
                  <p className="contact-benefit-desc">In-depth knowledge of Mangalore and beyond.</p>
                </div>
              </div>

              {/* Benefit 2 */}
              <div className="contact-benefit-item">
                <div className="contact-benefit-icon-box">
                  <ShieldCheck size={22} className="contact-benefit-icon" />
                </div>
                <div className="contact-benefit-text">
                  <h3 className="contact-benefit-title">Trusted Service</h3>
                  <p className="contact-benefit-desc">Reliable and customer-focused travel assistance.</p>
                </div>
              </div>

              {/* Benefit 3 */}
              <div className="contact-benefit-item">
                <div className="contact-benefit-icon-box">
                  <Tag size={22} className="contact-benefit-icon" />
                </div>
                <div className="contact-benefit-text">
                  <h3 className="contact-benefit-title">Best Travel Plans</h3>
                  <p className="contact-benefit-desc">Curated packages for every type of traveller.</p>
                </div>
              </div>

              {/* Benefit 4 */}
              <div className="contact-benefit-item">
                <div className="contact-benefit-icon-box">
                  <Headphones size={22} className="contact-benefit-icon" />
                </div>
                <div className="contact-benefit-text">
                  <h3 className="contact-benefit-title">Dedicated Support</h3>
                  <p className="contact-benefit-desc">Travel assistance before, during and after your trip.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 07. GLOBAL SITE FOOTER ──────────────────────────── */}
      <SiteFooter />
    </div>
  )
}
