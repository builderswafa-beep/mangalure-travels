import { useState, useMemo, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  MapPin,
  Clock,
  Calendar,
  Compass,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Car,
  Bed,
  Utensils,
  Phone,
  MessageCircle,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  Share2,
  Heart,
  Send,
  Star,
  Check
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { getPackageBySlug, packagesData } from '../data/packagesData'
import './PackageDetailPage.css'

export default function PackageDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()

  // Find package by slug (fallback to first package)
  const pkg = useMemo(() => getPackageBySlug(slug), [slug])

  // Active gallery image
  const [selectedImage, setSelectedImage] = useState(pkg.image)

  useEffect(() => {
    setSelectedImage(pkg.image)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = `${pkg.title} | Tour Packages — MangaloreTravells`
  }, [pkg])

  // Wishlist state
  const [isWishlisted, setIsWishlisted] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('mt_wishlist_packages') || '[]')
      return saved.includes(pkg.id)
    } catch {
      return false
    }
  })

  const toggleWishlist = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('mt_wishlist_packages') || '[]')
      const next = saved.includes(pkg.id) ? saved.filter((id) => id !== pkg.id) : [...saved, pkg.id]
      localStorage.setItem('mt_wishlist_packages', JSON.stringify(next))
      setIsWishlisted(!isWishlisted)
    } catch {}
  }

  // Active itinerary day tab
  const [activeDay, setActiveDay] = useState(1)

  // Booking Enquiry Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    guests: '2 Adults',
    vehicle: 'Private AC Sedan (1-3 Pax)',
    notes: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [bookingRef, setBookingRef] = useState('')

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) {
      alert('Please enter your name and phone number.')
      return
    }

    const ref = 'MT-BOOK-' + Math.floor(100000 + Math.random() * 900000)
    const booking = {
      id: ref,
      packageTitle: pkg.title,
      packageSlug: pkg.slug,
      packagePrice: pkg.price,
      ...formData,
      status: 'Enquiry Received',
      submittedAt: new Date().toISOString()
    }

    try {
      const existing = JSON.parse(localStorage.getItem('mt_package_enquiries') || '[]')
      existing.unshift(booking)
      localStorage.setItem('mt_package_enquiries', JSON.stringify(existing.slice(0, 30)))
    } catch {}

    setBookingRef(ref)
    setIsSubmitted(true)
  }

  // Related Packages (exclude current package)
  const relatedPackages = useMemo(() => {
    return packagesData.filter((p) => p.slug !== pkg.slug).slice(0, 3)
  }, [pkg])

  // Direct WhatsApp Link
  const whatsappUrl = `https://wa.me/918242497890?text=${encodeURIComponent(
    `Hello MangaloreTravells! I am interested in booking the "${pkg.title}" (${pkg.duration}, starting ₹${pkg.price}). Please share customized itinerary details and available dates.`
  )}`

  return (
    <div className="pkg-detail-page">
      {/* ── Fixed Navigation Bar ───────────────────────────────── */}
      <Navbar />

      {/* ── Breadcrumbs & Back Navigation ───────────────────────── */}
      <div className="pkg-detail-breadcrumbs-bar">
        <div className="pkg-container pkg-detail-breadcrumbs-inner">
          <Link to="/packages" className="pkg-detail-back-link">
            <ArrowLeft size={16} />
            <span>All Packages</span>
          </Link>

          <nav className="pkg-detail-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/packages">Tour Packages</Link>
            <span>/</span>
            <span className="pkg-detail-crumb-active">{pkg.title}</span>
          </nav>
        </div>
      </div>

      {/* ── Main Detail Content (Two Columns) ───────────────────── */}
      <main className="pkg-container pkg-detail-layout">
        {/* Left Column: Visual Gallery, Overview, Itinerary & Inclusions */}
        <div className="pkg-detail-main">
          {/* Header Title & Badges */}
          <div className="pkg-detail-header">
            <div className="pkg-detail-badge-row">
              <span className="pkg-detail-badge">{pkg.badge}</span>
              <span className="pkg-detail-rating">
                <Star size={13} fill="#D4AF55" color="#D4AF55" />
                <span>{pkg.rating} ({pkg.reviewsCount} verified reviews)</span>
              </span>
            </div>

            <h1 className="pkg-detail-title">{pkg.title}</h1>

            <div className="pkg-detail-meta-row">
              <span className="pkg-detail-meta-item">
                <Clock size={16} />
                <strong>{pkg.duration}</strong>
              </span>
              <span className="pkg-detail-meta-sep">•</span>
              <span className="pkg-detail-meta-item">
                <MapPin size={16} />
                <strong>{pkg.destination}</strong>
              </span>
              <span className="pkg-detail-meta-sep">•</span>
              <span className="pkg-detail-meta-item">
                <Car size={16} />
                <span>Private Chauffeur Included</span>
              </span>
            </div>
          </div>

          {/* Interactive Image Gallery */}
          <div className="pkg-gallery">
            <div className="pkg-gallery__main">
              <img src={selectedImage} alt={pkg.title} className="pkg-gallery__main-img" />
              <button
                type="button"
                onClick={toggleWishlist}
                className={`pkg-gallery__wishlist-btn ${isWishlisted ? 'pkg-gallery__wishlist-btn--active' : ''}`}
                aria-label="Save to Wishlist"
              >
                <Heart size={18} fill={isWishlisted ? '#E74C3C' : 'none'} color={isWishlisted ? '#E74C3C' : '#FFFFFF'} />
              </button>
            </div>

            {pkg.gallery && pkg.gallery.length > 1 && (
              <div className="pkg-gallery__thumbs">
                {pkg.gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`pkg-gallery__thumb-btn ${selectedImage === img ? 'pkg-gallery__thumb-btn--active' : ''}`}
                  >
                    <img src={img} alt={`${pkg.title} photo ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Tour Overview Section */}
          <section className="pkg-detail-sec">
            <h2 className="pkg-detail-sec-title">Tour Overview</h2>
            <p className="pkg-detail-desc">{pkg.description}</p>

            <h3 className="pkg-detail-subsec-title">Tour Highlights</h3>
            <div className="pkg-highlights-grid">
              {pkg.highlights.map((h, i) => (
                <div key={i} className="pkg-highlight-item">
                  <CheckCircle2 size={16} className="pkg-highlight-icon" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Places Covered Strip */}
          <section className="pkg-detail-sec">
            <h2 className="pkg-detail-sec-title">Key Places Covered</h2>
            <div className="pkg-places-tags">
              {pkg.placesCovered.map((place, idx) => (
                <span key={idx} className="pkg-place-tag">
                  <Compass size={13} />
                  <span>{place}</span>
                </span>
              ))}
            </div>
          </section>

          {/* Day-by-Day Itinerary Section */}
          <section className="pkg-detail-sec">
            <h2 className="pkg-detail-sec-title">Day-by-Day Itinerary</h2>
            <div className="pkg-itinerary-timeline">
              {pkg.itinerary.map((dayPlan) => (
                <div key={dayPlan.day} className="pkg-day-card">
                  <div className="pkg-day-card__header">
                    <span className="pkg-day-card__num">Day {dayPlan.day}</span>
                    <h3 className="pkg-day-card__title">{dayPlan.title}</h3>
                  </div>
                  <ul className="pkg-day-activities-list">
                    {dayPlan.activities.map((act, idx) => (
                      <li key={idx} className="pkg-day-activity-item">
                        <span className="pkg-activity-bullet" aria-hidden="true" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Accommodation & Transportation Details */}
          <section className="pkg-detail-sec">
            <h2 className="pkg-detail-sec-title">Accommodation & Travel Facilities</h2>
            <div className="pkg-facilities-grid">
              <div className="pkg-facility-card">
                <Bed size={24} className="pkg-facility-icon" />
                <div>
                  <h4>Hotel & Resort Stay</h4>
                  <p>{pkg.hotelInfo}</p>
                </div>
              </div>

              <div className="pkg-facility-card">
                <Car size={24} className="pkg-facility-icon" />
                <div>
                  <h4>Private Transportation</h4>
                  <p>{pkg.transportInfo}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Inclusions & Exclusions */}
          <section className="pkg-detail-sec">
            <h2 className="pkg-detail-sec-title">Package Inclusions & Exclusions</h2>
            <div className="pkg-inclusions-exclusions-grid">
              {/* Inclusions */}
              <div className="pkg-inc-card">
                <h3 className="pkg-inc-title">
                  <CheckCircle2 size={18} className="pkg-inc-icon" />
                  <span>What’s Included</span>
                </h3>
                <ul className="pkg-inc-list">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i}>
                      <Check size={14} />
                      <span>{inc}</span>
                    </li>
                  ))}
                  {pkg.inclusionsDetailed &&
                    pkg.inclusionsDetailed.map((det, i) => (
                      <li key={`det-${i}`}>
                        <Check size={14} />
                        <span>{det.label}</span>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="pkg-exc-card">
                <h3 className="pkg-exc-title">
                  <XCircle size={18} className="pkg-exc-icon" />
                  <span>What’s Not Included</span>
                </h3>
                <ul className="pkg-exc-list">
                  {pkg.exclusions.map((exc, i) => (
                    <li key={i}>
                      <span>✕</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Package Specific FAQs */}
          {pkg.faqs && pkg.faqs.length > 0 && (
            <section className="pkg-detail-sec">
              <h2 className="pkg-detail-sec-title">Frequently Asked Questions</h2>
              <div className="pkg-detail-faqs">
                {pkg.faqs.map((f, i) => (
                  <div key={i} className="pkg-detail-faq-item">
                    <h4>{f.q}</h4>
                    <p>{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Sidebar: Sticky Booking Enquiry Form */}
        <aside className="pkg-detail-sidebar">
          <div className="pkg-booking-card">
            <div className="pkg-booking-price-header">
              <div>
                <span className="pkg-booking-from">Starting Price</span>
                <div className="pkg-booking-price-row">
                  <span className="pkg-booking-price">₹{pkg.price.toLocaleString('en-IN')}</span>
                  <span className="pkg-booking-unit">{pkg.pricingUnit}</span>
                  {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                    <span className="pkg-booking-orig">₹{pkg.originalPrice.toLocaleString('en-IN')}</span>
                  )}
                </div>
              </div>
              <span className="pkg-booking-save-badge">Save ₹{(pkg.originalPrice - pkg.price).toLocaleString('en-IN')}</span>
            </div>

            <div className="pkg-booking-benefits">
              <div className="pkg-benefit-item">
                <ShieldCheck size={16} />
                <span>Zero advance cancellation up to 7 days</span>
              </div>
              <div className="pkg-benefit-item">
                <Sparkles size={16} />
                <span>100% Private tour & custom itinerary</span>
              </div>
            </div>

            {/* Booking Form */}
            {isSubmitted ? (
              <div className="pkg-booking-success">
                <CheckCircle2 size={44} className="pkg-booking-success-icon" />
                <h3>Enquiry Received!</h3>
                <div className="pkg-booking-ref">Ref: {bookingRef}</div>
                <p>
                  Thank you, <strong>{formData.name}</strong>! Our travel specialist will call/WhatsApp you at{' '}
                  <strong>{formData.phone}</strong> within 15 minutes with complete itinerary details.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="pkg-booking-reset-btn"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="pkg-booking-form">
                <div className="pkg-booking-field">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anand Rao"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="pkg-booking-field">
                  <label>Mobile Number (with WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="pkg-booking-field">
                  <label>Approx Travel Date</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>

                <div className="pkg-booking-field">
                  <label>Number of Travellers</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  >
                    <option>1 Adult</option>
                    <option>2 Adults (Couple / Friends)</option>
                    <option>3 Adults</option>
                    <option>4-6 Guests (Family)</option>
                    <option>7+ Guests (Large Group)</option>
                  </select>
                </div>

                <div className="pkg-booking-field">
                  <label>Preferred Vehicle</label>
                  <select
                    value={formData.vehicle}
                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                  >
                    <option>Private AC Sedan (1-3 Pax)</option>
                    <option>Private AC Ertiga (3-5 Pax)</option>
                    <option>Private AC Innova Crysta (5-6 Pax)</option>
                    <option>AC Tempo Traveller (12-16 Pax)</option>
                  </select>
                </div>

                <button type="submit" className="pkg-booking-submit-btn">
                  <Send size={15} />
                  <span>Request Booking Quote</span>
                </button>
              </form>
            )}

            {/* Direct WhatsApp Action */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pkg-booking-whatsapp-btn"
            >
              <MessageCircle size={16} />
              <span>Chat on WhatsApp Now</span>
            </a>

            {/* Phone Help */}
            <div className="pkg-booking-call-help">
              <span>Prefer to book over the phone?</span>
              <a href="tel:+918242497890">+91 824 249 7890</a>
            </div>
          </div>
        </aside>
      </main>

      {/* ── Related Tour Packages ───────────────────────────────── */}
      {relatedPackages.length > 0 && (
        <section className="pkg-related-sec">
          <div className="pkg-container">
            <h2 className="pkg-related-title">You May Also Like</h2>
            <div className="pkg-related-grid">
              {relatedPackages.map((rel) => (
                <article key={rel.id} className="pkg-card">
                  <div className="pkg-card__media">
                    <img src={rel.image} alt={rel.title} className="pkg-card__img" />
                    <span className="pkg-card__badge">{rel.badge}</span>
                  </div>
                  <div className="pkg-card__body">
                    <h3 className="pkg-card__title">
                      <Link to={`/packages/${rel.slug}`}>{rel.title}</Link>
                    </h3>
                    <div className="pkg-card__meta-row">
                      <span>{rel.duration}</span>
                      <span>•</span>
                      <span>{rel.destination}</span>
                    </div>
                    <div className="pkg-card__price-row">
                      <div className="pkg-card__price-box">
                        <span className="pkg-card__price">₹{rel.price.toLocaleString('en-IN')}</span>
                        <span className="pkg-card__unit">{rel.pricingUnit}</span>
                      </div>
                    </div>
                    <Link to={`/packages/${rel.slug}`} className="pkg-card__btn-view">
                      <span>View Package</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Sticky Mobile Booking Bar ───────────────────────────── */}
      <div className="pkg-mobile-booking-bar">
        <div>
          <span className="pkg-mobile-from">Starting From</span>
          <div className="pkg-mobile-price">₹{pkg.price.toLocaleString('en-IN')}</div>
        </div>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="pkg-mobile-enq-btn">
          <span>Book / Enquire</span>
          <ArrowRight size={14} />
        </a>
      </div>

      {/* ── Global Footer ───────────────────────────────────────── */}
      <SiteFooter />
    </div>
  )
}
