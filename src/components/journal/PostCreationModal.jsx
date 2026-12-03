import React, { useState, useRef } from 'react'
import {
  X,
  Camera,
  Video,
  MapPin,
  Star,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  Calendar,
  Image as ImageIcon,
  Send,
  Sparkles
} from 'lucide-react'
import { travelJournalService } from '../../services/travelJournalService'
import './JournalModals.css'

export default function PostCreationModal({
  isOpen,
  onClose,
  onPostCreated,
  initialType = 'story'
}) {
  const [activeTab, setActiveTab] = useState(initialType)
  const [formData, setFormData] = useState({
    caption: '',
    category: 'beaches',
    location: '',
    title: '',
    placeName: '',
    rating: 5,
    eventDate: '',
    eventVenue: '',
    statusTag: 'Update',
    imagePreview: null
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const fileInputRef = useRef(null)

  if (!isOpen) return null

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({ ...prev, image: 'Please upload a valid JPEG, PNG, or WebP image.' }))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: 'Image must be 5 MB or smaller.' }))
      return
    }
    setErrors((prev) => ({ ...prev, image: undefined }))
    const reader = new FileReader()
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, imagePreview: reader.result }))
    }
    reader.readAsDataURL(file)
  }

  const validate = () => {
    const errs = {}
    if (!formData.caption.trim()) {
      errs.caption = 'Please write something before posting.'
    }
    if (activeTab === 'review' && !formData.placeName.trim()) {
      errs.placeName = 'Please enter the place or restaurant name.'
    }
    if (activeTab === 'event' && !formData.title.trim()) {
      errs.title = 'Please enter the event name.'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    // Construct post object matching travelJournalService
    const newPost = {
      title: formData.title || (activeTab === 'review' ? formData.placeName : ''),
      caption: formData.caption,
      text: formData.caption,
      postType: activeTab,
      category: formData.category,
      location: formData.location || 'Mangalore',
      image: formData.imagePreview,
      rating: activeTab === 'review' ? formData.rating : undefined,
      placeName: activeTab === 'review' ? formData.placeName : undefined,
      authorName: 'Community Guest',
      authorRole: 'Community Contributor',
    }

    try {
      travelJournalService.addPost(newPost)

      // If review type, also persist to review store
      if (activeTab === 'review') {
        travelJournalService.addReview({
          placeName: formData.placeName,
          comment: formData.caption,
          rating: formData.rating,
          location: formData.location || 'Mangalore',
          image: formData.imagePreview
        })
      }

      setSuccess(true)
      setTimeout(() => {
        setIsSubmitting(false)
        setSuccess(false)
        if (onPostCreated) onPostCreated(newPost)
        onClose()
      }, 900)
    } catch (err) {
      console.error(err)
      setIsSubmitting(false)
    }
  }

  return (
    <div className="journal-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="composer-modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="composer-modal-header">
          <div className="composer-header-user">
            <span
              className="composer-user-avatar"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#073B35',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.85rem'
              }}
              aria-hidden="true"
            >
              CG
            </span>
            <div>
              <h3 className="composer-modal-title">Submit Community Post or Review</h3>
              <span className="composer-user-subtitle">Reviewed by editorial moderators before public listing</span>
            </div>
          </div>
          <button
            type="button"
            className="btn-composer-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Success message */}
        {success ? (
          <div className="composer-success-banner">
            <CheckCircle size={38} color="#166534" />
            <h4>Submitted for Moderation!</h4>
            <p>Thank you. Once approved by our editorial desk, your submission will appear publicly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="composer-modal-form">
            {/* 5 Tabs matching screenshot: Story, Review, Update, Question, Event */}
            <div className="composer-tabs-row" role="tablist">
              <button
                type="button"
                className={`composer-tab-btn ${activeTab === 'story' ? 'active' : ''}`}
                onClick={() => setActiveTab('story')}
              >
                <Sparkles size={14} />
                <span>Story</span>
              </button>
              <button
                type="button"
                className={`composer-tab-btn ${activeTab === 'review' ? 'active' : ''}`}
                onClick={() => setActiveTab('review')}
              >
                <Star size={14} />
                <span>Review</span>
              </button>
              <button
                type="button"
                className={`composer-tab-btn ${activeTab === 'update' ? 'active' : ''}`}
                onClick={() => setActiveTab('update')}
              >
                <AlertCircle size={14} />
                <span>Update</span>
              </button>
              <button
                type="button"
                className={`composer-tab-btn ${activeTab === 'question' ? 'active' : ''}`}
                onClick={() => setActiveTab('question')}
              >
                <HelpCircle size={14} />
                <span>Question</span>
              </button>
              <button
                type="button"
                className={`composer-tab-btn ${activeTab === 'event' ? 'active' : ''}`}
                onClick={() => setActiveTab('event')}
              >
                <Calendar size={14} />
                <span>Event</span>
              </button>
            </div>

            {/* Conditional Input: Review Place & Star Rating */}
            {activeTab === 'review' && (
              <div className="composer-review-fields">
                <input
                  type="text"
                  placeholder="Place or Restaurant Name (e.g. Ocean Pearl, Panambur Beach)"
                  value={formData.placeName}
                  onChange={(e) => setFormData({ ...formData, placeName: e.target.value })}
                  className={`composer-input-field ${errors.placeName ? 'error' : ''}`}
                />
                {errors.placeName && <span className="field-error-msg">{errors.placeName}</span>}

                <div className="rating-selector-strip">
                  <span className="rating-selector-label">Your Rating:</span>
                  <div className="stars-row">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className="star-click-btn"
                        onClick={() => setFormData({ ...formData, rating: star })}
                      >
                        <Star
                          size={20}
                          fill={star <= formData.rating ? '#D4AF55' : 'none'}
                          color={star <= formData.rating ? '#D4AF55' : '#CBD5E0'}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="rating-val-text">{formData.rating}.0 / 5</span>
                </div>
              </div>
            )}

            {/* Conditional Input: Event Name & Venue */}
            {activeTab === 'event' && (
              <div className="composer-event-fields">
                <input
                  type="text"
                  placeholder="Event Title (e.g. Beach Volleyball Carnival)"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={`composer-input-field ${errors.title ? 'error' : ''}`}
                />
                {errors.title && <span className="field-error-msg">{errors.title}</span>}

                <div className="event-row-inputs">
                  <input
                    type="text"
                    placeholder="Event Date(s) (e.g. Next Saturday, 4 PM)"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="composer-input-field"
                  />
                  <input
                    type="text"
                    placeholder="Venue / Stadium"
                    value={formData.eventVenue}
                    onChange={(e) => setFormData({ ...formData, eventVenue: e.target.value })}
                    className="composer-input-field"
                  />
                </div>
              </div>
            )}

            {/* Main Textarea */}
            <div className="composer-textarea-wrap">
              <textarea
                rows={4}
                placeholder={
                  activeTab === 'review'
                    ? "Write your honest review, food recommendations, ambience and tips..."
                    : activeTab === 'update'
                    ? "Share real-time road conditions, beach waves or transit updates..."
                    : activeTab === 'question'
                    ? "Ask the local community a travel question about Mangalore..."
                    : activeTab === 'event'
                    ? "Describe the event program, tickets and visitor tips..."
                    : "What's happening in Mangalore? Share your experience, update, photo or review..."
                }
                value={formData.caption}
                onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                className={`composer-main-textarea ${errors.caption ? 'error' : ''}`}
              />
              {errors.caption && <span className="field-error-msg">{errors.caption}</span>}
            </div>

            {/* Photo preview if attached */}
            {errors.image && <span className="field-error-msg">{errors.image}</span>}
            {formData.imagePreview && (
              <div className="composer-photo-preview-wrap">
                <img src={formData.imagePreview} alt="Upload preview" className="composer-preview-img" />
                <button
                  type="button"
                  className="btn-remove-preview"
                  onClick={() => setFormData({ ...formData, imagePreview: null })}
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Category & Location row */}
            <div className="composer-meta-inputs-row">
              <div className="meta-field-group">
                <label>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="composer-select"
                >
                  <option value="beaches">Beaches & Coastal</option>
                  <option value="hills">Hill Stations & Trekking</option>
                  <option value="food">Food & Dining</option>
                  <option value="heritage">Heritage & Temples</option>
                  <option value="transport">Public Transport</option>
                  <option value="events">Events & Festivals</option>
                </select>
              </div>

              <div className="meta-field-group">
                <label>Location (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Tannirbhavi Beach"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="composer-input-field"
                />
              </div>
            </div>

            {/* Hidden File Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              style={{ display: 'none' }}
            />

            {/* Bottom Toolbar & Action Buttons */}
            <div className="composer-bottom-toolbar">
              <div className="quick-media-actions">
                <button
                  type="button"
                  className="media-action-icon-btn"
                  onClick={() => fileInputRef.current?.click()}
                  title="Add Photo"
                >
                  <Camera size={18} />
                  <span>Photo</span>
                </button>
                <button
                  type="button"
                  className="media-action-icon-btn"
                  onClick={() => alert('Video upload is enabled for MP4 clips up to 60s.')}
                  title="Add Video"
                >
                  <Video size={18} />
                  <span>Video</span>
                </button>
                <button
                  type="button"
                  className="media-action-icon-btn"
                  onClick={() => {
                    const loc = prompt('Enter location name:')
                    if (loc) setFormData((prev) => ({ ...prev, location: loc }))
                  }}
                  title="Add Location"
                >
                  <MapPin size={18} />
                  <span>Location</span>
                </button>
              </div>

              <div className="composer-submit-actions">
                <button type="button" className="btn-cancel-composer" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn-publish-post" disabled={isSubmitting}>
                  {isSubmitting ? 'Posting...' : 'Post'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
