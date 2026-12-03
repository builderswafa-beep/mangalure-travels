import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import PostCreationModal from '../components/journal/PostCreationModal'
import { travelJournalService } from '../services/travelJournalService'
import {
  ChevronRight,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Plus,
  Check,
  Send,
  MapPin,
  Filter,
  Sparkles,
  Camera,
  Compass,
  AlertCircle
} from 'lucide-react'
import './JournalCommunityPage.css'

export default function JournalCommunityPage() {
  const { postId } = useParams()
  const [activeTab, setActiveTab] = useState('latest')
  const [activeFilter, setActiveFilter] = useState('all')
  const [locationFilter, setLocationFilter] = useState('all')
  const [posts, setPosts] = useState([])
  const [isComposerOpen, setIsComposerOpen] = useState(false)
  const [composerDefaultType, setComposerDefaultType] = useState('story')
  const [expandedComments, setExpandedComments] = useState({})
  const [commentInputs, setCommentInputs] = useState({})
  const [savedPosts, setSavedPosts] = useState({})
  const [followingMap, setFollowingMap] = useState({})

  const loadPosts = () => {
    const list = travelJournalService.getPosts(activeFilter, activeTab)
    if (locationFilter !== 'all') {
      setPosts(list.filter((p) => p.location?.toLowerCase().includes(locationFilter.toLowerCase())))
    } else {
      setPosts(list)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [activeTab, activeFilter, locationFilter])

  const handleLike = (post) => {
    travelJournalService.toggleLikePost(post.id)
    loadPosts()
  }

  const handleBookmark = (post) => {
    const isSaved = travelJournalService.toggleBookmarkPost(post.id)
    setSavedPosts((prev) => ({ ...prev, [post.id]: isSaved }))
  }

  const handleFollow = (authorName) => {
    const isNowFollowing = travelJournalService.toggleFollowAuthor(authorName)
    setFollowingMap((prev) => ({ ...prev, [authorName]: isNowFollowing }))
    loadPosts()
  }

  const toggleCommentBox = (postId) => {
    setExpandedComments((prev) => ({ ...prev, [postId]: !prev[postId] }))
  }

  const handleAddComment = (e, postId) => {
    e.preventDefault()
    const text = commentInputs[postId] || ''
    if (!text.trim()) return

    travelJournalService.addComment(postId, text.trim(), 'Local Traveller')
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }))
    loadPosts()
  }

  const filterOptions = [
    { id: 'all', label: 'All Posts' },
    { id: 'story', label: 'Travel Stories' },
    { id: 'review', label: 'Place Reviews' },
    { id: 'update', label: 'Live Updates' },
    { id: 'question', label: 'Questions' },
    { id: 'event', label: 'Events' }
  ]

  return (
    <div className="journal-community-page">
      <Navbar />

      {/* Top Banner Header */}
      <section className="community-topbar-header">
        <div className="community-container">
          <nav className="journal-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={14} />
            <span className="current">Community</span>
          </nav>

          <div className="community-header-row">
            <div>
              <span className="community-pill-badge">Local Voices & Experiences</span>
              <h1 className="community-page-title">Community Feed</h1>
              <p className="community-page-subtitle">
                Real stories, photos, reviews and travel updates from travellers and Mangalore locals.
              </p>
            </div>

            <button
              type="button"
              className="btn-create-community-post"
              onClick={() => {
                setComposerDefaultType('story')
                setIsComposerOpen(true)
              }}
            >
              <Plus size={18} />
              <span>Create Post</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Feed Section with Filter Sidebar */}
      <main className="community-main-section">
        <div className="community-container community-grid-layout">
          {/* Left Column: Filter Sidebar */}
          <aside className="community-filter-sidebar">
            <div className="filter-card">
              <h4 className="filter-card-heading">
                <Filter size={16} />
                <span>Filter Posts</span>
              </h4>

              <div className="filter-types-list">
                {filterOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`filter-type-btn ${activeFilter === opt.id ? 'active' : ''}`}
                    onClick={() => setActiveFilter(opt.id)}
                  >
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>

              {/* Location Select */}
              <div className="location-filter-box">
                <label htmlFor="locFilter">Location:</label>
                <select
                  id="locFilter"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="location-select"
                >
                  <option value="all">All Locations</option>
                  <option value="mangalore">Mangalore City</option>
                  <option value="panambur">Panambur & Tannirbhavi</option>
                  <option value="udupi">Udupi & Malpe</option>
                  <option value="kudremukh">Kudremukh & Hills</option>
                </select>
              </div>
            </div>

            {/* Community Guidelines Card */}
            <div className="guidelines-card">
              <h5>Community Spirit</h5>
              <p>
                Help travellers explore responsibly. Share accurate road conditions, authentic eateries, and respectful beach advice.
              </p>
            </div>
          </aside>

          {/* Right Column: Main Feed */}
          <section className="community-feed-column">
            {/* Sort Tabs Bar */}
            <div className="feed-sort-bar">
              <div className="feed-tabs">
                <button
                  className={`feed-tab ${activeTab === 'latest' ? 'active' : ''}`}
                  onClick={() => setActiveTab('latest')}
                >
                  Latest
                </button>
                <button
                  className={`feed-tab ${activeTab === 'popular' ? 'active' : ''}`}
                  onClick={() => setActiveTab('popular')}
                >
                  Popular
                </button>
                <button
                  className={`feed-tab ${activeTab === 'following' ? 'active' : ''}`}
                  onClick={() => setActiveTab('following')}
                >
                  Following
                </button>
              </div>

              <span className="feed-counter">{posts.length} posts</span>
            </div>

            {/* Posts Stream */}
            {posts.length > 0 ? (
              <div className="community-posts-list">
                {posts.map((post) => {
                  const isFollowing = followingMap[post.author?.name] ?? travelJournalService.isFollowingAuthor(post.author?.name)
                  const isSaved = savedPosts[post.id] ?? post.isSaved
                  const isCommentsOpen = expandedComments[post.id]

                  return (
                    <article key={post.id} className="community-post-card" id={post.id}>
                      {/* Author Header */}
                      <div className="post-header-row">
                        <div className="post-author-block">
                          {post.author?.avatar ? (
                            <img
                              src={post.author.avatar}
                              alt={post.author?.name}
                              className="post-author-avatar"
                            />
                          ) : (
                            <span
                              className="post-author-avatar"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: '#073B35',
                                color: '#FFFFFF',
                                fontWeight: 700,
                                fontSize: '0.78rem'
                              }}
                              aria-hidden="true"
                            >
                              {(post.author?.name || 'C').slice(0, 2).toUpperCase()}
                            </span>
                          )}
                          <div>
                            <div className="post-author-title-line">
                              <span className="author-name-text">{post.author?.name || 'Community Contributor'}</span>
                              {post.author?.verified && (
                                <span className="verified-check" title="Admin Verified Contributor">
                                  ✓
                                </span>
                              )}
                            </div>
                            <span className="post-time-meta">
                              {post.author?.role || 'Traveller'} • {post.timestamp || post.timeAgo || 'Community Entry'}
                            </span>
                          </div>
                        </div>

                        <div className="post-header-actions">
                          <button
                            type="button"
                            className={`btn-follow-author ${isFollowing ? 'following' : ''}`}
                            onClick={() => handleFollow(post.author?.name)}
                          >
                            {isFollowing ? 'Following' : '+ Follow'}
                          </button>
                        </div>
                      </div>

                      {/* Post Caption / Content */}
                      <div className="post-content-body">
                        {post.title && <h3 className="post-title-line">{post.title}</h3>}
                        <p className="post-text">{post.caption || post.text || post.content}</p>

                        {post.location && (
                          <div className="post-location-tag">
                            <MapPin size={13} />
                            <span>{post.location}</span>
                          </div>
                        )}
                      </div>

                      {/* Media Image */}
                      {post.image && (
                        <div className="post-media-wrap">
                          <img src={post.image} alt={post.caption || 'Community submitted travel photo'} loading="lazy" />
                          <span
                            style={{
                              display: 'inline-block',
                              marginTop: '0.4rem',
                              fontSize: '0.72rem',
                              fontWeight: 600,
                              color: '#4A5A55',
                              background: '#E8EDE5',
                              padding: '0.18rem 0.55rem',
                              borderRadius: '4px'
                            }}
                          >
                            {post.photoLabel || 'Community Submitted Photo (Unverified)'}
                          </span>
                        </div>
                      )}

                      {/* Interactions Bar */}
                      <div className="post-actions-bar">
                        <button
                          type="button"
                          className={`post-action-btn ${post.isLiked ? 'liked' : ''}`}
                          onClick={() => handleLike(post)}
                        >
                          <Heart size={18} fill={post.isLiked ? '#E53E3E' : 'none'} color={post.isLiked ? '#E53E3E' : 'currentColor'} />
                          <span>{post.likes || 0}</span>
                        </button>

                        <button
                          type="button"
                          className="post-action-btn"
                          onClick={() => toggleCommentBox(post.id)}
                        >
                          <MessageCircle size={18} />
                          <span>{post.comments?.length || post.commentsCount || 0}</span>
                        </button>

                        <button
                          type="button"
                          className="post-action-btn"
                          onClick={() => {
                            if (navigator.clipboard) {
                              navigator.clipboard.writeText(`${window.location.origin}/travel-journal/community#${post.id}`)
                              alert('Link copied to clipboard!')
                            }
                          }}
                        >
                          <Share2 size={18} />
                          <span>Share</span>
                        </button>

                        <button
                          type="button"
                          className={`post-action-btn save-btn ${isSaved ? 'saved' : ''}`}
                          onClick={() => handleBookmark(post)}
                        >
                          <Bookmark size={18} fill={isSaved ? '#D4AF55' : 'none'} color={isSaved ? '#D4AF55' : 'currentColor'} />
                        </button>
                      </div>

                      {/* Expandable Comments Drawer */}
                      {isCommentsOpen && (
                        <div className="post-comments-drawer">
                          <form
                            className="inline-comment-form"
                            onSubmit={(e) => handleAddComment(e, post.id)}
                          >
                            <input
                              type="text"
                              placeholder="Write a comment..."
                              value={commentInputs[post.id] || ''}
                              onChange={(e) =>
                                setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                              }
                            />
                            <button type="submit" className="btn-inline-submit">
                              <Send size={14} />
                            </button>
                          </form>

                          {post.comments && post.comments.length > 0 && (
                            <div className="inline-comments-list">
                              {post.comments.map((c, i) => (
                                <div key={c.id || i} className="inline-comment-row">
                                  <strong>{c.author || c.user || 'Traveller'}:</strong> <span>{c.text}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="community-empty-feed">
                <h4>No posts found for this filter</h4>
                <p>Be the first to share an update or question in this category.</p>
                <button
                  type="button"
                  className="btn-create-first-post"
                  onClick={() => setIsComposerOpen(true)}
                >
                  Create Post Now
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Post Creation Modal */}
      {isComposerOpen && (
        <PostCreationModal
          isOpen={isComposerOpen}
          initialType={composerDefaultType}
          onClose={() => setIsComposerOpen(false)}
          onPostCreated={() => {
            setIsComposerOpen(false)
            loadPosts()
          }}
        />
      )}

      <SiteFooter />
    </div>
  )
}
