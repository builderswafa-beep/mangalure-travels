import React from 'react'
import { Link } from 'react-router-dom'
import { Star, MapPin, ShieldCheck } from 'lucide-react'
import './ReviewCard.css'

/**
 * Reusable compact ReviewCard used consistently on the Travel Journal landing page
 * and the Reviews category view.
 */
export default function ReviewCard({ review, variant = 'compact' }) {
  if (!review) return null

  const placeName = review.placeName || 'Destination Review'
  const categoryLabel = review.category || review.subCategory || 'Destinations'
  const locationLabel = review.location || review.taluk || 'Dakshina Kannada'
  const excerpt = review.quote || review.comment || review.reviewText || ''
  const reviewerName =
    review.reviewerName ||
    (typeof review.author === 'object' && review.author !== null ? review.author.name : review.author) ||
    'Guest Reviewer'
  const reviewDate = review.visitDate || review.date || review.timeAgo || ''
  const isVerifiedReview = Boolean(review.isVerified && review.verificationProcess === 'moderated')

  return (
    <article className={`mt-review-card mt-review-card--${variant}`}>
      <div className="mt-review-card__top">
        {review.image ? (
          <div className="mt-review-card__media">
            <img
              src={review.image}
              alt={placeName}
              className="mt-review-card__img"
              loading="lazy"
            />
          </div>
        ) : null}

        <div className="mt-review-card__head">
          <div className="mt-review-card__meta">
            <span className="mt-review-card__loc">
              <MapPin size={11} aria-hidden="true" />
              <span>{locationLabel}</span>
            </span>
            {review.rating ? (
              <span className="mt-review-card__rating" aria-label={`${review.rating} out of 5 stars`}>
                <Star size={11} fill="#D4AF55" color="#D4AF55" aria-hidden="true" />
                <span>{Number(review.rating).toFixed(1)}</span>
              </span>
            ) : null}
          </div>

          <h3 className="mt-review-card__title">{placeName}</h3>
          <span className="mt-review-card__cat">{categoryLabel}</span>
        </div>
      </div>

      {excerpt ? <p className="mt-review-card__excerpt">&ldquo;{excerpt}&rdquo;</p> : null}

      <div className="mt-review-card__footer">
        <div className="mt-review-card__reviewer">
          <strong>{reviewerName}</strong>
          <span className="mt-review-card__date-row">
            {isVerifiedReview && (
              <span className="mt-review-card__verified">
                <ShieldCheck size={11} aria-hidden="true" />
                <span>Verified</span>
              </span>
            )}
            {reviewDate ? <span>{reviewDate}</span> : null}
          </span>
        </div>

        <Link to="/travel-journal/reviews" className="mt-review-card__cta">
          Read Review →
        </Link>
      </div>
    </article>
  )
}
