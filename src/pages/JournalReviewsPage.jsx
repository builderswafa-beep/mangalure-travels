import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import PostCreationModal from '../components/journal/PostCreationModal'
import ReviewCard from '../components/journal/ReviewCard'
import { travelJournalService } from '../services/travelJournalService'
import {
  ChevronRight,
  Star,
  ThumbsUp,
  MapPin,
  CheckCircle2,
  Plus,
  Filter,
  Sparkles
} from 'lucide-react'
import './JournalReviewsPage.css'

export default function JournalReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [ratingFilter, setRatingFilter] = useState('all')
  const [isComposerOpen, setIsComposerOpen] = useState(false)

  const loadReviews = () => {
    const list = travelJournalService.getReviews()
    if (ratingFilter === '5') {
      setReviews(list.filter((r) => r.rating === 5))
    } else if (ratingFilter === '4+') {
      setReviews(list.filter((r) => r.rating >= 4))
    } else {
      setReviews(list)
    }
  }

  useEffect(() => {
    loadReviews()
  }, [ratingFilter])

  const handleHelpful = (reviewId) => {
    travelJournalService.toggleHelpfulReview(reviewId)
    loadReviews()
  }

  return (
    <div className="journal-reviews-page">
      <Navbar />

      {/* Top Banner Header */}
      <section className="reviews-topbar-header">
        <div className="reviews-container">
          <nav className="journal-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={14} />
            <span className="current">Reviews</span>
          </nav>

          <div className="reviews-header-row">
            <div>
              <span className="reviews-pill-badge">Genuine Feedback</span>
              <h1 className="reviews-page-title">Popular Reviews & Ratings</h1>
              <p className="reviews-page-subtitle">
                Read authentic recommendations from travellers and locals on the best stays, iconic seafood joints and tourist spots across Mangalore.
              </p>
            </div>

            <button
              type="button"
              className="btn-write-review-cta"
              onClick={() => setIsComposerOpen(true)}
            >
              <Plus size={18} />
              <span>Write a Review</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Reviews Content */}
      <main className="reviews-main-section">
        <div className="reviews-container">
          {/* Controls Bar */}
          <div className="reviews-filter-bar">
            <div className="rating-filter-chips">
              <button
                className={`rating-chip ${ratingFilter === 'all' ? 'active' : ''}`}
                onClick={() => setRatingFilter('all')}
              >
                All Ratings
              </button>
              <button
                className={`rating-chip ${ratingFilter === '5' ? 'active' : ''}`}
                onClick={() => setRatingFilter('5')}
              >
                ★ 5 Stars Only
              </button>
              <button
                className={`rating-chip ${ratingFilter === '4+' ? 'active' : ''}`}
                onClick={() => setRatingFilter('4+')}
              >
                ★ 4 Stars & Above
              </button>
            </div>

            <span className="reviews-count-meta">{reviews.length} Moderated Reviews</span>
          </div>

          {/* Reviews Grid */}
          {reviews.length > 0 ? (
            <div className="reviews-grid">
              {reviews.map((rev) => (
                <ReviewCard key={rev.id} review={rev} variant="grid" />
              ))}
            </div>
          ) : (
            <div className="mt-reviews-empty-box">
              <Star size={34} color="#D4AF55" />
              <h3>Be the first to share your experience</h3>
              <p>
                We display only real traveller reviews approved by our editorial moderators — zero fabricated ratings or templates.
              </p>
              <button
                type="button"
                className="mt-reviews-empty-btn"
                onClick={() => setIsComposerOpen(true)}
              >
                <Plus size={16} />
                <span>Write a Review</span>
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Review Composer Modal */}
      {isComposerOpen && (
        <PostCreationModal
          isOpen={isComposerOpen}
          initialType="review"
          onClose={() => setIsComposerOpen(false)}
          onPostCreated={() => {
            setIsComposerOpen(false)
            loadReviews()
          }}
        />
      )}

      <SiteFooter />
    </div>
  )
}
