import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  X,
  Heart,
  Bookmark,
  Share2,
  Clock,
  Calendar,
  User,
  ArrowRight,
  MessageCircle,
  CheckCircle,
  Compass,
  Send
} from 'lucide-react'
import './JournalModals.css'

export default function ArticleDetailModal({ article, isOpen, onClose, onToggleLike, onToggleBookmark, onAddComment }) {
  const [newComment, setNewComment] = useState('')
  const [userName, setUserName] = useState('')
  const [copied, setCopied] = useState(false)
  const [likes, setLikes] = useState(article?.likes || 142)
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [comments, setComments] = useState(article?.comments || [
    { id: 'c1', user: 'Aditi Pai', text: 'This travel guide is so detailed and helpful. Visiting Kudremukh next month!', time: '1 day ago' },
    { id: 'c2', user: 'Karthik Shenoy', text: 'The tips on leech protection and Mullodi homestays are spot-on.', time: '18 hours ago' },
  ])

  if (!isOpen || !article) return null

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes((prev) => (isLiked ? prev - 1 : prev + 1))
    if (onToggleLike) onToggleLike(article.id)
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
    if (onToggleBookmark) onToggleBookmark(article.id)
  }

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    const c = {
      id: `c-${Date.now()}`,
      user: userName.trim() || 'Traveller Guest',
      text: newComment.trim(),
      time: 'Just now',
    }
    setComments((prev) => [c, ...prev])
    setNewComment('')
    if (onAddComment) onAddComment(article.id, newComment, userName)
  }

  return (
    <div className="journal-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="journal-modal-card journal-modal--article" onClick={(e) => e.stopPropagation()}>
        {/* Sticky Header with Actions */}
        <div className="journal-article__topbar">
          <div className="journal-article__breadcrumbs">
            <Link to="/" onClick={onClose}>Home</Link>
            <span>/</span>
            <Link to="/travel-journal" onClick={onClose}>Travel Journal</Link>
            <span>/</span>
            <span className="journal-article__breadcrumb-active">{article.tag || 'Guide'}</span>
          </div>
          <div className="journal-article__actions">
            <button
              type="button"
              className={`journal-action-pill ${isLiked ? 'journal-action-pill--active' : ''}`}
              onClick={handleLike}
              aria-label="Like story"
            >
              <Heart size={15} fill={isLiked ? '#E53E3E' : 'none'} color={isLiked ? '#E53E3E' : 'currentColor'} />
              <span>{likes}</span>
            </button>
            <button
              type="button"
              className={`journal-action-pill ${isSaved ? 'journal-action-pill--active' : ''}`}
              onClick={handleSave}
              aria-label="Save story"
            >
              <Bookmark size={15} fill={isSaved ? '#D4AF55' : 'none'} color={isSaved ? '#D4AF55' : 'currentColor'} />
            </button>
            <button
              type="button"
              className="journal-action-pill"
              onClick={handleShare}
              aria-label="Share article"
            >
              <Share2 size={15} />
              <span>{copied ? 'Copied Link!' : 'Share'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="journal-modal__close-btn"
              aria-label="Close article"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Article Content Container */}
        <div className="journal-article__scroll-body">
          {/* Header Info */}
          <div className="journal-article__meta-strip">
            <span className="journal-badge journal-badge--gold">{article.badge || article.tag || 'EDITORIAL GUIDE'}</span>
            <span className="journal-meta-item">
              <Calendar size={13} />
              <span>{article.date || 'Jun 2025'}</span>
            </span>
            <span className="journal-meta-item">
              <Clock size={13} />
              <span>{article.readTime || '6 min read'}</span>
            </span>
          </div>

          <h1 className="journal-article__headline">{article.title}</h1>
          {article.subtitle && <p className="journal-article__lead">{article.subtitle}</p>}

          {/* Author Block */}
          <div className="journal-article__author-row">
            {article.author?.avatar ? (
              <img
                src={article.author.avatar}
                alt={article.author?.name || 'Author'}
                className="journal-article__author-avatar"
              />
            ) : (
              <span
                className="journal-article__author-avatar"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#073B35',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.82rem'
                }}
                aria-hidden="true"
              >
                MT
              </span>
            )}
            <div className="journal-article__author-meta">
              <div className="journal-article__author-name">
                {article.author?.name || article.author || 'MangaloreTravells Editorial Team'}
              </div>
              <div className="journal-article__author-role">
                {article.author?.role || 'Verified Local Travel Expert'}
              </div>
            </div>
          </div>

          {/* Hero Image */}
          {article.image && (
            <div className="journal-article__featured-media">
              <img src={article.image} alt={article.title} className="journal-article__featured-img" />
            </div>
          )}

          {/* Table of Contents if available */}
          {article.toc && article.toc.length > 0 && (
            <div className="journal-article__toc">
              <div className="journal-article__toc-title">
                <Compass size={16} />
                <span>Quick Table of Contents</span>
              </div>
              <ul className="journal-article__toc-list">
                {article.toc.map((item, i) => (
                  <li key={i} className="journal-article__toc-item">
                    <span>0{i + 1}.</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Main Body Text */}
          <div className="journal-article__prose">
            {article.content && article.content.length > 0 ? (
              article.content.map((para, i) => (
                <p key={i} className="journal-article__p">
                  {para}
                </p>
              ))
            ) : (
              <p className="journal-article__p">
                {article.summary ||
                  'Explore comprehensive local insights, authentic photographs, and travel recommendations from MangaloreTravells verified experts.'}
              </p>
            )}
          </div>

          {/* Related Tour Package Integration */}
          {article.relatedPackage && (
            <div className="journal-article__package-card">
              <div className="journal-article__pkg-info">
                <span className="journal-article__pkg-tag">RECOMMENDED TOUR ITINERARY</span>
                <h3 className="journal-article__pkg-title">{article.relatedPackage.title}</h3>
                <div className="journal-article__pkg-meta">
                  <span>{article.relatedPackage.duration}</span>
                  <span>•</span>
                  <span>From <strong>{article.relatedPackage.price}</strong> / person</span>
                </div>
              </div>
              <Link
                to={article.relatedPackage.link}
                onClick={onClose}
                className="journal-article__pkg-btn"
              >
                <span>View Itinerary</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {/* Interactive Comments & Discussions */}
          <div className="journal-article__comments-sec">
            <div className="journal-comments__header">
              <MessageCircle size={18} />
              <h3>Community Comments & Tips ({comments.length})</h3>
            </div>

            <form onSubmit={handleCommentSubmit} className="journal-comment__form">
              <div className="journal-comment__input-row">
                <input
                  type="text"
                  placeholder="Your Name (optional)"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="journal-comment__user-input"
                />
                <input
                  type="text"
                  placeholder="Add a travel tip or ask a question about this guide..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="journal-comment__text-input"
                />
                <button type="submit" className="journal-comment__submit-btn" aria-label="Send comment">
                  <Send size={15} />
                </button>
              </div>
            </form>

            <div className="journal-comments__list">
              {comments.map((c) => (
                <div key={c.id} className="journal-comment__item">
                  <div className="journal-comment__avatar">
                    <User size={14} />
                  </div>
                  <div className="journal-comment__body">
                    <div className="journal-comment__author-row">
                      <strong>{c.user}</strong>
                      <span className="journal-comment__time">{c.time}</span>
                    </div>
                    <p className="journal-comment__text">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
