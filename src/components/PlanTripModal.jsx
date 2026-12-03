import { useState, useEffect } from 'react'
import { X, Calendar, Users, MapPin, Send, CheckCircle2 } from 'lucide-react'
import './PlanTripModal.css'

const WHATSAPP_NUMBER = '919480123456'

export function openPlanTripModal(detail = {}) {
  window.dispatchEvent(new CustomEvent('mt:open-plan-trip', { detail }))
}

export default function PlanTripModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    destination: 'Mangaluru City & Beaches',
    travelDate: '',
    travellers: '2',
    notes: '',
  })

  useEffect(() => {
    const handleOpen = (e) => {
      const detail = e?.detail || {}
      if (detail.destination) {
        setForm((prev) => ({ ...prev, destination: detail.destination }))
      }
      setSubmitted(false)
      setIsOpen(true)
    }
    window.addEventListener('mt:open-plan-trip', handleOpen)
    return () => window.removeEventListener('mt:open-plan-trip', handleOpen)
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen])

  if (!isOpen) return null

  const buildWhatsAppUrl = () => {
    const lines = [
      'Hello MangaloreTravells! I would like to plan a trip:',
      `• Name: ${form.name || 'Traveler'}`,
      `• Phone: ${form.phone || 'Not provided'}`,
      `• Destination: ${form.destination}`,
      `• Travellers: ${form.travellers || '2'}`,
      form.travelDate ? `• Preferred Date: ${form.travelDate}` : null,
      form.notes ? `• Notes: ${form.notes}` : null,
    ].filter(Boolean)
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    try {
      const existing = JSON.parse(localStorage.getItem('mt_contact_enquiries') || '[]')
      const entry = {
        id: `trip-${Date.now()}`,
        name: form.name.trim(),
        phone: form.phone.trim(),
        destination: form.destination,
        travelDate: form.travelDate,
        travellers: form.travellers,
        message: form.notes.trim() || `Plan a Trip enquiry for ${form.destination}`,
        createdAt: new Date().toISOString(),
        status: 'New',
        source: 'Plan a Trip Popup',
      }
      localStorage.setItem('mt_contact_enquiries', JSON.stringify([entry, ...existing]))
    } catch {}
    setSubmitted(true)
  }

  return (
    <div
      className="plan-trip-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-trip-modal-title"
      onClick={() => setIsOpen(false)}
    >
      <div className="plan-trip-modal" onClick={(e) => e.stopPropagation()}>
        <div className="plan-trip-modal__header">
          <div>
            <span className="plan-trip-modal__eyebrow">CUSTOM COASTAL PLANNING</span>
            <h2 id="plan-trip-modal-title" className="plan-trip-modal__title">
              Plan Your Mangalore Trip
            </h2>
          </div>
          <button
            type="button"
            className="plan-trip-modal__close"
            onClick={() => setIsOpen(false)}
            aria-label="Close Plan a Trip popup"
          >
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="plan-trip-modal__success">
            <CheckCircle2 size={42} className="plan-trip-success-icon" />
            <h3>Trip Request Received</h3>
            <p>
              Thank you, <strong>{form.name || 'Traveler'}</strong>! Our local Mangalore travel
              team will reach out shortly, or you can continue instantly on WhatsApp.
            </p>
            <div className="plan-trip-modal__actions">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="plan-trip-btn plan-trip-btn--whatsapp"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
              <button
                type="button"
                className="plan-trip-btn plan-trip-btn--outline"
                onClick={() => setIsOpen(false)}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="plan-trip-modal__form">
            <div className="plan-trip-form-row">
              <div className="plan-trip-field">
                <label htmlFor="pt-name">Full Name *</label>
                <input
                  id="pt-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="plan-trip-field">
                <label htmlFor="pt-phone">Phone / WhatsApp *</label>
                <input
                  id="pt-phone"
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="plan-trip-field">
              <label htmlFor="pt-destination">
                <MapPin size={13} /> Destination / Circuit
              </label>
              <select
                id="pt-destination"
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
              >
                <option value="Mangaluru City & Beaches">Mangaluru City &amp; Beaches</option>
                <option value="Udupi & Malpe">Udupi &amp; Malpe</option>
                <option value="Coorg / Madikeri">Coorg / Madikeri</option>
                <option value="Chikmagalur Hills">Chikmagalur Hills</option>
                <option value="Gokarna & Murudeshwar">Gokarna &amp; Murudeshwar</option>
                <option value="Dharmasthala & Kukke Subramanya">Dharmasthala &amp; Kukke Subramanya</option>
                <option value="Custom Dakshina Kannada Trip">Custom Dakshina Kannada Trip</option>
              </select>
            </div>

            <div className="plan-trip-form-row">
              <div className="plan-trip-field">
                <label htmlFor="pt-date">
                  <Calendar size={13} /> Travel Date
                </label>
                <input
                  id="pt-date"
                  type="date"
                  value={form.travelDate}
                  onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
                />
              </div>
              <div className="plan-trip-field">
                <label htmlFor="pt-travellers">
                  <Users size={13} /> Travellers
                </label>
                <input
                  id="pt-travellers"
                  type="number"
                  min="1"
                  max="50"
                  value={form.travellers}
                  onChange={(e) => setForm({ ...form, travellers: e.target.value })}
                />
              </div>
            </div>

            <div className="plan-trip-field">
              <label htmlFor="pt-notes">Trip Preferences</label>
              <textarea
                id="pt-notes"
                rows="3"
                placeholder="Pickup point, hotel category, temples/beaches to include..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            <div className="plan-trip-modal__actions">
              <button type="submit" className="plan-trip-btn plan-trip-btn--primary">
                <Send size={15} />
                <span>Submit Trip Request</span>
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="plan-trip-btn plan-trip-btn--whatsapp"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
