import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  PlusCircle,
  Edit3,
  CheckCircle2,
  Upload,
  Sparkles,
  ArrowRight,
  Info,
  ShieldCheck
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import './ExploreContributionPage.css'

export default function ExploreContributionPage() {
  const [activeTab, setActiveTab] = useState('add') // 'add' | 'update'

  // Form State: Add Listing
  const [addForm, setAddForm] = useState({
    authorName: '',
    authorMobile: '',
    category: 'Places to Visit',
    categorySlug: 'places-to-visit',
    subcategory: 'Historic Landmarks',
    placeName: '',
    locality: '',
    address: '',
    description: '',
    facilities: '',
    sourceReference: ''
  })

  // Form State: Suggest Correction
  const [updateForm, setUpdateForm] = useState({
    authorName: '',
    authorMobile: '',
    listingId: '',
    placeName: '',
    fieldToUpdate: 'Opening Timings',
    proposedCorrection: '',
    sourceReference: ''
  })

  const [submittedRef, setSubmittedRef] = useState(null)

  const categories = useMemo(() => exploreMangaloreService.getCategories(), [])
  const listings = useMemo(() => exploreMangaloreService.getListings(), [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Contribute to Explore Mangalore | Community Directory Submissions'
  }, [])

  const handleAddSubmit = (e) => {
    e.preventDefault()
    if (!addForm.placeName.trim() || !addForm.authorName.trim()) return

    const res = exploreMangaloreService.addSubmission(addForm)
    setSubmittedRef(res.refNumber)
    setAddForm({
      authorName: '',
      authorMobile: '',
      category: 'Places to Visit',
      categorySlug: 'places-to-visit',
      subcategory: 'Historic Landmarks',
      placeName: '',
      locality: '',
      address: '',
      description: '',
      facilities: '',
      sourceReference: ''
    })
  }

  const handleUpdateSubmit = (e) => {
    e.preventDefault()
    if (!updateForm.proposedCorrection.trim() || !updateForm.authorName.trim()) return

    const res = exploreMangaloreService.addCorrection(updateForm)
    setSubmittedRef(res.refNumber)
    setUpdateForm({
      authorName: '',
      authorMobile: '',
      listingId: '',
      placeName: '',
      fieldToUpdate: 'Opening Timings',
      proposedCorrection: '',
      sourceReference: ''
    })
  }

  return (
    <div className="contribute-page">
      <Navbar />

      {/* ── Breadcrumb Bar ────────────────────────────────────────── */}
      <div className="contribute-topbar">
        <div className="contribute-container">
          <nav className="contribute-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/explore">Explore Mangalore</Link>
            <span className="sep">/</span>
            <span className="current">Community Contributions</span>
          </nav>
        </div>
      </div>

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <header className="contribute-hero">
        <div className="contribute-container contribute-hero__content">
          <div className="contribute-eyebrow">
            <Sparkles size={14} />
            <span>COMMUNITY-POWERED CITY PLATFORM</span>
          </div>
          <h1 className="contribute-title">Built by Locals. Discovered by Everyone.</h1>
          <p className="contribute-desc">
            Know a great place, hidden sunset spot, authentic eatery, or transit update we missed? Share your local expertise to help fellow travellers and residents experience Mangalore at its best.
          </p>

          {/* Tab Selector */}
          <div className="contribute-tabs">
            <button
              type="button"
              className={`contrib-tab-btn ${activeTab === 'add' ? 'contrib-tab-btn--active' : ''}`}
              onClick={() => {
                setActiveTab('add')
                setSubmittedRef(null)
              }}
            >
              <PlusCircle size={16} />
              <span>Add a New Listing</span>
            </button>
            <button
              type="button"
              className={`contrib-tab-btn ${activeTab === 'update' ? 'contrib-tab-btn--active' : ''}`}
              onClick={() => {
                setActiveTab('update')
                setSubmittedRef(null)
              }}
            >
              <Edit3 size={16} />
              <span>Suggest an Update / Correction</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Form Section ─────────────────────────────────────── */}
      <main className="contribute-container contribute-main-sec">
        {submittedRef && (
          <div className="contribute-success-card">
            <CheckCircle2 size={36} className="success-icon" />
            <div>
              <h3>Submission Successfully Received!</h3>
              <p>
                Your contribution has been assigned reference ID <strong>{submittedRef}</strong> and placed in our moderation queue. Our local verification team will review and publish the listing.
              </p>
              <button
                type="button"
                className="another-btn"
                onClick={() => setSubmittedRef(null)}
              >
                Submit Another Contribution
              </button>
            </div>
          </div>
        )}

        {!submittedRef && activeTab === 'add' && (
          <form onSubmit={handleAddSubmit} className="contribute-form-card">
            <h2 className="form-card-title">Add a New Place or Local Service</h2>
            <p className="form-card-subtitle">
              Every submission is fact-checked against local municipal or public sources before going live.
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Shenoy"
                  value={addForm.authorName}
                  onChange={(e) => setAddForm({ ...addForm, authorName: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Mobile Number (For verification only) *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 94801 23456"
                  value={addForm.authorMobile}
                  onChange={(e) => setAddForm({ ...addForm, authorMobile: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Primary Category *</label>
                <select
                  value={addForm.category}
                  onChange={(e) => {
                    const sel = categories.find((c) => c.title === e.target.value)
                    setAddForm({
                      ...addForm,
                      category: e.target.value,
                      categorySlug: sel?.slug || 'places-to-visit'
                    })
                  }}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Place / Business / Landmark Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sasihithlu Surfing Point or Hotel Ayodhya"
                  value={addForm.placeName}
                  onChange={(e) => setAddForm({ ...addForm, placeName: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Locality / Area *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Panambur, Hampankatta, Kadri, Surathkal"
                  value={addForm.locality}
                  onChange={(e) => setAddForm({ ...addForm, locality: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Detailed Address or Landmark</label>
                <input
                  type="text"
                  placeholder="e.g. Near Old Port Road, Opposite Car Street Circle"
                  value={addForm.address}
                  onChange={(e) => setAddForm({ ...addForm, address: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group form-group--full">
              <label className="form-label">Description & What Makes it Special *</label>
              <textarea
                rows={4}
                required
                placeholder="Describe the place, signature offerings, history, best time to visit, and insider recommendations..."
                value={addForm.description}
                onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
              />
            </div>

            <div className="form-group form-group--full">
              <label className="form-label">Facilities Available (Comma separated)</label>
              <input
                type="text"
                placeholder="e.g. Car Parking, Restrooms, Wheelchair Ramp, UPI Accepted, Pure Veg"
                value={addForm.facilities}
                onChange={(e) => setAddForm({ ...addForm, facilities: e.target.value })}
              />
            </div>

            <div className="form-group form-group--full">
              <label className="form-label">Supporting Link / Source / Social Profile</label>
              <input
                type="text"
                placeholder="e.g. Google Maps link, Instagram page, or official website"
                value={addForm.sourceReference}
                onChange={(e) => setAddForm({ ...addForm, sourceReference: e.target.value })}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-listing-btn">
                <span>Submit Listing for Review</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {!submittedRef && activeTab === 'update' && (
          <form onSubmit={handleUpdateSubmit} className="contribute-form-card">
            <h2 className="form-card-title">Suggest a Correction or Update</h2>
            <p className="form-card-subtitle">
              Noticed changed opening hours, bus route modification, or a relocated landmark? Let our editorial desk know.
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pooja Bhat"
                  value={updateForm.authorName}
                  onChange={(e) => setUpdateForm({ ...updateForm, authorName: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Your Mobile Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={updateForm.authorMobile}
                  onChange={(e) => setUpdateForm({ ...updateForm, authorMobile: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Select Existing Place / Listing *</label>
                <select
                  value={updateForm.listingId}
                  onChange={(e) => {
                    const sel = listings.find((l) => l.id === e.target.value)
                    setUpdateForm({
                      ...updateForm,
                      listingId: e.target.value,
                      placeName: sel ? sel.name : ''
                    })
                  }}
                  required
                >
                  <option value="">-- Choose place to update --</option>
                  {listings.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} ({l.locality})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Information to Correct *</label>
                <select
                  value={updateForm.fieldToUpdate}
                  onChange={(e) => setUpdateForm({ ...updateForm, fieldToUpdate: e.target.value })}
                >
                  <option value="Opening Timings">Opening Hours & Days</option>
                  <option value="Address & Directions">Address / Landmark Directions</option>
                  <option value="Contact Phone">Phone / Contact Details</option>
                  <option value="Safety Advisories">Safety Advisory / Swimming Rules</option>
                  <option value="Facilities">Facilities & Accessibility</option>
                  <option value="Temporary Closure">Temporary Closure / Reopening</option>
                </select>
              </div>
            </div>

            <div className="form-group form-group--full">
              <label className="form-label">Proposed Accurate Information & Details *</label>
              <textarea
                rows={4}
                required
                placeholder="State the accurate updated information clearly..."
                value={updateForm.proposedCorrection}
                onChange={(e) => setUpdateForm({ ...updateForm, proposedCorrection: e.target.value })}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-listing-btn">
                <span>Submit Correction</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
