import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search,
  ArrowRight,
  BookOpen,
  Newspaper,
  AlertTriangle,
  Calendar,
  Utensils,
  Bus,
  Star,
  Users,
  LayoutGrid,
  Radio,
  Plus,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  TrendingUp,
  Clock,
  Compass,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Camera,
  Video,
  MapPin,
  Briefcase,
  X,
  Maximize2,
  ExternalLink,
  Flame,
  Bell
} from 'lucide-react'

import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import PostCreationModal from '../components/journal/PostCreationModal'
import ReviewCard from '../components/journal/ReviewCard'

import {
  journalCategories,
  featuredGuidesList,
} from '../data/travelJournalData'
import discoverBeachSunsetImg from '../assets/discover-beach-sunset.jpg'
import { travelJournalService } from '../services/travelJournalService'
import { getEventDateBadge, getEventDateStatusLabel } from '../utils/eventUtils'

import './TravelJournalPage.css'

const categoryIconMap = {
  LayoutGrid: LayoutGrid,
  Newspaper: Newspaper,
  BookOpen: BookOpen,
  AlertTriangle: AlertTriangle,
  Calendar: Calendar,
  Utensils: Utensils,
  Bus: Bus,
  Star: Star,
  Users: Users,
}

export default function TravelJournalPage() {
  const navigate = useNavigate()

  // State
  const [activeCategory, setActiveCategory] = useState('all')
  const [latestTab, setLatestTab] = useState('latest') // 'latest' | 'popular' | 'following'
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [autocompleteSuggestions, setAutocompleteSuggestions] = useState([])
  const [recentSearches, setRecentSearches] = useState([])
  const searchBoxRef = useRef(null)

  // Dynamic CMS Data
  const [heroData, setHeroData] = useState(() => travelJournalService.getHeroData())
  const [trendingRankings, setTrendingRankings] = useState(() => travelJournalService.getTrendingRankings())
  const [liveAlerts, setLiveAlerts] = useState(() => travelJournalService.getLiveAlerts())
  const [upcomingEvents, setUpcomingEvents] = useState(() => travelJournalService.getEvents())

  // Carousel State for Featured Guides & Horizontal Editorial Rows
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [isCarouselPaused, setIsCarouselPaused] = useState(false)
  const carouselViewportRef = useRef(null)
  const topicsScrollRef = useRef(null)
  const reviewsScrollRef = useRef(null)
  const [topicsScrollState, setTopicsScrollState] = useState({ canPrev: false, canNext: true })
  const [reviewsScrollState, setReviewsScrollState] = useState({ canPrev: false, canNext: true })
  const [featuredGuides, setFeaturedGuides] = useState(() => travelJournalService.getFeaturedGuides())
  const [topicsList, setTopicsList] = useState(() => travelJournalService.getTopics())

  // Modals state
  const [isPostModalOpen, setIsPostModalOpen] = useState(false)
  const [postModalDefaultType, setPostModalDefaultType] = useState('story')

  // Dynamic Data & Interactions
  const [communityPosts, setCommunityPosts] = useState([])
  const [reviewsList, setReviewsList] = useState([])
  const [followingMap, setFollowingMap] = useState({})
  const [latestList, setLatestList] = useState([])
  const [postImageRatios, setPostImageRatios] = useState({})
  const [communityLightbox, setCommunityLightbox] = useState(null)

  useEffect(() => {
    if (!communityLightbox) return undefined
    const handleEsc = (e) => {
      if (e.key === 'Escape') setCommunityLightbox(null)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [communityLightbox])

  const handleCommunityImgLoad = (postId, event) => {
    const { naturalWidth, naturalHeight } = event.currentTarget
    if (!naturalWidth || !naturalHeight) return
    const nextOrientation = naturalHeight > naturalWidth ? 'portrait' : 'landscape'
    setPostImageRatios((prev) =>
      prev[postId] === nextOrientation ? prev : { ...prev, [postId]: nextOrientation }
    )
  }

  // Initialize data
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Mangalore Travel Journal | Local News, Guides & Community'
    
    // Refresh all reactive data from service & storage
    setHeroData(travelJournalService.getHeroData())
    setCommunityPosts(travelJournalService.getPosts())
    setReviewsList(travelJournalService.getReviews())
    setRecentSearches(travelJournalService.getRecentSearches())
    setLatestList(travelJournalService.getLatestFromMangalore('latest'))
    setTrendingRankings(travelJournalService.getTrendingRankings())
    setLiveAlerts(travelJournalService.getLiveAlerts())
    setUpcomingEvents(travelJournalService.getEvents())
    setFeaturedGuides(travelJournalService.getFeaturedGuides())
    setTopicsList(travelJournalService.getTopics())
  }, [])

  // Scroll carousel to a specific card index
  const scrollToGuideIndex = (idx) => {
    const viewport = carouselViewportRef.current
    if (!viewport) return
    const firstSlide = viewport.querySelector('.featured-guide-slide')
    const stepWidth = firstSlide ? firstSlide.offsetWidth + 20 : 300
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
    const targetLeft = Math.min(idx * stepWidth, maxScroll)
    viewport.scrollTo({ left: targetLeft, behavior: 'smooth' })
    setFeaturedIndex(idx)
  }

  const syncScrollControls = (el, setter) => {
    if (!el) return
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    setter({
      canPrev: el.scrollLeft > 8,
      canNext: maxScroll > 8 && el.scrollLeft < maxScroll - 8
    })
  }

  const scrollHorizontalTrack = (ref, direction, setter) => {
    const el = ref.current
    if (!el) return
    const step = Math.max(280, Math.round(el.clientWidth * 0.72))
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
    setTimeout(() => syncScrollControls(el, setter), 320)
  }

  useEffect(() => {
    const updateAllScrollStates = () => {
      syncScrollControls(topicsScrollRef.current, setTopicsScrollState)
      syncScrollControls(reviewsScrollRef.current, setReviewsScrollState)
    }
    const timerId = setTimeout(updateAllScrollStates, 60)
    window.addEventListener('resize', updateAllScrollStates)
    return () => {
      clearTimeout(timerId)
      window.removeEventListener('resize', updateAllScrollStates)
    }
  }, [topicsList.length, reviewsList.length])

  // Auto-scroll Featured Guides row (pauses on hover/touch/focus & respects reduced motion)
  useEffect(() => {
    if (isCarouselPaused || featuredGuides.length <= 1) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = setInterval(() => {
      const viewport = carouselViewportRef.current
      if (!viewport) return
      const firstSlide = viewport.querySelector('.featured-guide-slide')
      const stepWidth = firstSlide ? firstSlide.offsetWidth + 20 : 300
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
      if (maxScroll <= 10) return

      if (viewport.scrollLeft >= maxScroll - 12) {
        viewport.scrollTo({ left: 0, behavior: 'smooth' })
        setFeaturedIndex(0)
      } else {
        const nextLeft = Math.min(viewport.scrollLeft + stepWidth, maxScroll)
        viewport.scrollTo({ left: nextLeft, behavior: 'smooth' })
        setFeaturedIndex(Math.round(nextLeft / stepWidth))
      }
    }, 4000)
    return () => clearInterval(timer)
  }, [isCarouselPaused, featuredGuides.length])

  // Update latest list on tab change
  useEffect(() => {
    setLatestList(travelJournalService.getLatestFromMangalore(latestTab))
  }, [latestTab])

  // Close search autocomplete on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setIsSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  // Debounced search autocomplete
  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      const suggestions = travelJournalService.getAutocompleteSuggestions(searchQuery)
      setAutocompleteSuggestions(suggestions)
    } else {
      setAutocompleteSuggestions([])
    }
  }, [searchQuery])

  const handleSearchSubmit = (e, overrideQuery) => {
    if (e && e.preventDefault) e.preventDefault()
    const q = overrideQuery !== undefined ? overrideQuery : searchQuery
    if (!q || !q.trim()) return

    travelJournalService.saveRecentSearch(q)
    setRecentSearches(travelJournalService.getRecentSearches())
    setIsSearchFocused(false)
    navigate(`/travel-journal/search?q=${encodeURIComponent(q.trim())}`)
  }

  const handleOpenPostModal = (type = 'story') => {
    setPostModalDefaultType(type)
    setIsPostModalOpen(true)
  }

  const handlePostCreated = (postData) => {
    const created = travelJournalService.addPost(postData)
    setCommunityPosts([created, ...communityPosts])
    setIsPostModalOpen(false)
  }

  const handleToggleLikePost = (postId) => {
    const updated = travelJournalService.toggleLikePost(postId)
    setCommunityPosts(updated)
  }

  const handleToggleBookmarkPost = (postId) => {
    const updated = travelJournalService.toggleBookmarkPost(postId)
    setCommunityPosts(updated)
  }

  const handleToggleFollow = (authorName) => {
    const isNowFollowing = travelJournalService.toggleFollowAuthor(authorName)
    setFollowingMap((prev) => ({ ...prev, [authorName]: isNowFollowing }))
  }

  // Carousel navigation
  const maxIndex = Math.max(0, featuredGuides.length - 1)
  const handlePrevGuide = () => {
    const prevIdx = featuredIndex > 0 ? featuredIndex - 1 : maxIndex
    scrollToGuideIndex(prevIdx)
  }
  const handleNextGuide = () => {
    const viewport = carouselViewportRef.current
    if (viewport) {
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
      if (viewport.scrollLeft >= maxScroll - 12) {
        scrollToGuideIndex(0)
        return
      }
    }
    scrollToGuideIndex(featuredIndex < maxIndex ? featuredIndex + 1 : 0)
  }

  const handleCarouselScroll = () => {
    const viewport = carouselViewportRef.current
    if (!viewport) return
    const firstSlide = viewport.querySelector('.featured-guide-slide')
    const stepWidth = firstSlide ? firstSlide.offsetWidth + 20 : 300
    if (stepWidth > 0) {
      setFeaturedIndex(Math.round(viewport.scrollLeft / stepWidth))
    }
  }

  // Active community post for spotlight
  const activePost = communityPosts[0] || {
    id: 'post-1',
    author: { name: 'CoastalExplorer', role: 'Local Traveller', verified: true },
    timeAgo: '4 hours ago',
    location: 'Tannirbhavi Beach',
    caption: 'A beautiful sunrise at Tannirbhavi Beach this morning! The pine forest breeze and golden waves make it the perfect morning escape. 🌅',
    image: discoverBeachSunsetImg,
    likes: 487,
    commentsCount: 64
  }

  return (
    <div className="travel-journal-page">
      {/* ── Fixed High-Contrast Navbar ───────────────────────────── */}
      <Navbar />

      {/* ── 01. EDITORIAL HERO WITH CLEAN SCENIC PHOTOGRAPH ─────── */}
      <header className="journal-hero" aria-label="Mangalore Travel Journal Hero">
        <div className="journal-hero__bg">
          <img
            src={heroData.bgImage}
            alt="Scenic coastline of Mangalore with Kaup lighthouse and Arabian sea"
            className="journal-hero__img"
            loading="eager"
          />
          <div className="journal-hero__overlay" />
        </div>

        <div className="journal-container journal-hero__container">
          <div className="journal-hero__row">
            {/* Left Content Column */}
            <div className="journal-hero__left">
              {/* Eyebrow */}
              <div className="journal-hero__eyebrow">
                <BookOpen size={14} className="journal-hero__book-icon" />
                <span>{heroData.eyebrow}</span>
              </div>

              {/* Heading */}
              <div className="journal-hero__title-wrap">
                <h1 className="journal-hero__title">
                  {heroData.titleLine1}
                  <br />
                  <span>{heroData.titleLine2}</span>
                </h1>
                <svg className="journal-hero__gold-flourish" viewBox="0 0 160 12" fill="none" aria-hidden="true">
                  <path d="M2 8C50 2 110 2 158 9" stroke="#E9B43D" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Subtitle */}
              <p className="journal-hero__desc">{heroData.subtitle}</p>

              {/* Universal Search Bar */}
              <div className="journal-hero__search-box" ref={searchBoxRef}>
                <form onSubmit={handleSearchSubmit} className="journal-search-bar" role="search">
                  <Search size={18} className="journal-search-bar__icon" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    placeholder={heroData.searchPlaceholder}
                    className="journal-search-bar__input"
                    aria-label="Search travel news, guides and updates"
                  />
                  <button type="submit" className="journal-search-bar__submit" aria-label="Execute search">
                    <ArrowRight size={17} />
                  </button>
                </form>

                {/* Autocomplete Dropdown */}
                {isSearchFocused && (
                  <div className="journal-search-dropdown" role="listbox">
                    {searchQuery.trim().length >= 2 ? (
                      autocompleteSuggestions.length > 0 ? (
                        <div className="journal-search-results">
                          <span className="journal-search-label">MATCHING STORIES & GUIDES</span>
                          {autocompleteSuggestions.map((item, idx) => (
                            <Link
                              key={idx}
                              to={item.url}
                              onClick={() => setIsSearchFocused(false)}
                              className="journal-search-item"
                            >
                              <span className="search-group-badge">{item.categoryGroup}</span>
                              <div className="search-item-info">
                                <strong>{item.title}</strong>
                                <span>{item.subtitle}</span>
                              </div>
                              <ArrowRight size={14} className="search-item-arrow" />
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <div className="journal-search-empty">
                          <p>No results matching "{searchQuery}"</p>
                          <button
                            type="button"
                            onClick={() => handleSearchSubmit(null, searchQuery)}
                            className="search-full-btn"
                          >
                            Search all journal archives for "{searchQuery}" →
                          </button>
                        </div>
                      )
                    ) : (
                      <div className="journal-search-recents">
                        <span className="journal-search-label">RECENT SEARCHES</span>
                        <div className="journal-recents-list">
                          {recentSearches.map((term, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => handleSearchSubmit(null, term)}
                              className="journal-recent-pill"
                            >
                              <Clock size={12} />
                              <span>{term}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Trending Keywords Strip */}
              <div className="journal-hero__trending">
                <span className="journal-trending-label">Trending:</span>
                <div className="journal-trending-pills">
                  {(heroData.trendingKeywords || ['Kudremukh Trek', 'Panambur Beach', 'Mangalore Dasara', 'Food in Mangalore']).map((kw, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSearchSubmit(null, kw)}
                      className="journal-trending-pill"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Shallow Asymmetric Curved Divider Transition */}
        <div className="journal-hero__curve" aria-hidden="true">
          <svg viewBox="0 0 1440 50" fill="none" preserveAspectRatio="none" className="journal-hero__curve-svg">
            <path
              d="M0,0 C420,44 1020,48 1440,12 L1440,50 L0,50 Z"
              fill="#F7F5EF"
            />
            <path
              d="M920,40 Q1180,32 1440,12"
              stroke="#D4AF55"
              strokeWidth="2"
              fill="none"
              opacity="0.65"
            />
          </svg>
        </div>
      </header>

      {/* ── 02. PROMINENT COMPACT POST CREATION STRIP ─────────── */}
      <section className="journal-post-strip-sec" aria-label="Community Post Prompt">
        <div className="journal-container">
          <div className="journal-post-strip">
            <div className="journal-post-strip__left">
              <span
                className="journal-post-strip__avatar"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#073B35',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  flexShrink: 0
                }}
                aria-hidden="true"
              >
                MT
              </span>
              <div className="journal-post-strip__text">
                <h3 className="journal-post-strip__prompt">What's happening in Mangalore?</h3>
                <p className="journal-post-strip__sub">Share a travel story, update, photo, review or ask a question...</p>
              </div>
            </div>

            <div className="journal-post-strip__actions">
              <div className="journal-post-strip__shortcuts">
                <button
                  type="button"
                  className="journal-shortcut-btn"
                  onClick={() => handleOpenPostModal('story')}
                  aria-label="Upload photo"
                >
                  <Camera size={15} />
                  <span>Photo</span>
                </button>
                <button
                  type="button"
                  className="journal-shortcut-btn"
                  onClick={() => handleOpenPostModal('story')}
                  aria-label="Post video"
                >
                  <Video size={15} />
                  <span>Video</span>
                </button>
                <button
                  type="button"
                  className="journal-shortcut-btn"
                  onClick={() => handleOpenPostModal('update')}
                  aria-label="Add location update"
                >
                  <MapPin size={15} />
                  <span>Location</span>
                </button>
                <button
                  type="button"
                  className="journal-shortcut-btn"
                  onClick={() => handleOpenPostModal('review')}
                  aria-label="Write a review"
                >
                  <Star size={15} />
                  <span>Review</span>
                </button>
              </div>

              <button
                type="button"
                className="journal-post-btn"
                onClick={() => handleOpenPostModal('story')}
                aria-label="Open post creation composer"
              >
                <Plus size={16} />
                <span>Create Post</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. COMPACT CATEGORY NAVIGATION STRIP ───────────────── */}
      <nav className="journal-categories-sec" aria-label="Journal Categories Navigation">
        <div className="journal-container">
          <div className="journal-categories-grid">
            {journalCategories.map((cat) => {
              const Icon = categoryIconMap[cat.icon] || LayoutGrid
              const isActive = activeCategory === cat.id
              const targetUrl = cat.path || (cat.id === 'all'
                ? '/travel-journal'
                : `/travel-journal/${cat.id}`)

              return (
                <Link
                  key={cat.id}
                  to={targetUrl}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`journal-cat-card ${isActive ? 'journal-cat-card--active' : ''}`}
                >
                  <Icon size={19} className="journal-cat-card__icon" />
                  <span className="journal-cat-card__label">{cat.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </nav>

      {/* ── 04. FEATURED TRAVEL GUIDES CAROUSEL ─────────────────── */}
      <section className="journal-featured-carousel-sec" aria-label="Featured Travel Guides">
        <div className="journal-container">
          <div className="journal-sec-header">
            <div className="journal-sec-title-wrap">
              <BookOpen size={20} className="journal-sec-icon" />
              <h2 className="journal-sec-title">Featured Travel Guides</h2>
            </div>
            <div className="journal-sec-actions">
              <div className="carousel-nav-arrows">
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={handlePrevGuide}
                  aria-label="Previous guide"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={handleNextGuide}
                  aria-label="Next guide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              <Link to="/travel-journal/category/travel-guides" className="journal-view-all-link">
                <span>View All Guides</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Multi-Card Horizontal Scrollable Row */}
          <div
            ref={carouselViewportRef}
            className="featured-carousel-viewport"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onTouchStart={() => setIsCarouselPaused(true)}
            onTouchEnd={() => setIsCarouselPaused(false)}
            onFocus={() => setIsCarouselPaused(true)}
            onBlur={() => setIsCarouselPaused(false)}
            onScroll={handleCarouselScroll}
          >
            <div className="featured-carousel-track">
              {featuredGuides.map((guide) => (
                <article key={guide.id} className="featured-guide-slide">
                  <div className="featured-guide-slide__inner">
                    <Link to={`/travel-journal/article/${guide.slug}`} className="guide-card-media">
                      <img src={guide.image} alt={guide.title} className="guide-card-img" loading="lazy" />
                      <div className="guide-card-overlay" />
                    </Link>

                    <div className="guide-card-content">
                      <h3 className="guide-card-title">
                        <Link to={`/travel-journal/article/${guide.slug}`}>{guide.title}</Link>
                      </h3>
                      
                      <div className="guide-card-tags">
                        {guide.tags && guide.tags.slice(0, 2).map((t, idx) => (
                          <span key={idx} className="guide-pill">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Carousel dots indicator */}
          <div className="carousel-dots-row">
            {featuredGuides.slice(0, 6).map((_, i) => (
              <button
                key={i}
                type="button"
                className={`carousel-dot ${featuredIndex === i ? 'carousel-dot--active' : ''}`}
                onClick={() => scrollToGuideIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 05. ASYMMETRIC EDITORIAL SPLIT (65% MAIN / 35% SIDEBAR) ─── */}
      {/* Zero stretched cards: both columns use independent natural content-driven heights! */}
      <section className="journal-editorial-section" aria-label="Editorial News, Community and Travel Updates">
        <div className="journal-container">
          <div className="journal-editorial-split">
            {/* ── LEFT COLUMN: MAIN EDITORIAL CONTENT (~65%) ──────── */}
            <main className="journal-editorial-main">
              {/* Latest from Mangalore Feed */}
              <div className="journal-card-box journal-latest-box">
                <div className="card-box-header">
                  <div className="box-title-row">
                    <Newspaper size={19} className="box-ico" />
                    <h3 className="box-title">Latest from Mangalore</h3>
                  </div>

                  <div className="box-segmented-tabs" role="tablist">
                    <button
                      type="button"
                      className={`tab-btn ${latestTab === 'latest' ? 'tab-btn--active' : ''}`}
                      onClick={() => setLatestTab('latest')}
                    >
                      Latest
                    </button>
                    <button
                      type="button"
                      className={`tab-btn ${latestTab === 'popular' ? 'tab-btn--active' : ''}`}
                      onClick={() => setLatestTab('popular')}
                    >
                      Popular
                    </button>
                    <button
                      type="button"
                      className={`tab-btn ${latestTab === 'following' ? 'tab-btn--active' : ''}`}
                      onClick={() => setLatestTab('following')}
                    >
                      Following
                    </button>
                  </div>
                </div>

                <div className="latest-announcements-list">
                  {latestList.length > 0 ? (
                    latestList.map((story, sIdx) => (
                      <article key={story.id || story.slug || `story-${sIdx}`} className="latest-announcement-card">
                        <Link to={`/travel-journal/article/${story.slug}`} className="announcement-thumb-link">
                          <img src={story.image} alt={story.title} className="announcement-thumb" loading="lazy" />
                        </Link>
                        <div className="announcement-content">
                          <div className="announcement-tag-row">
                            <span className="announcement-tag">{story.badge || story.tags?.[0] || 'CITY UPDATES'}</span>
                            <span className="announcement-date">{story.date || 'Jun 2026'}</span>
                          </div>
                          <h4 className="announcement-title">
                            <Link to={`/travel-journal/article/${story.slug}`}>{story.title}</Link>
                          </h4>
                          <p className="announcement-excerpt">
                            {story.summary || story.subtitle || 'Discover essential visitor guidelines, practical travel recommendations and scenic coastal highlights.'}
                          </p>
                          <div className="announcement-meta">
                            <span>{story.readTime || '5 min read'}</span>
                            <span className="dot">•</span>
                            <Link to={`/travel-journal/article/${story.slug}`} className="announcement-read-more">
                              Read Story →
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))
                  ) : (
                    <div className="latest-empty-state">
                      <p>You are not following any authors yet. Follow local travellers and storytellers to see their updates here.</p>
                      <button
                        type="button"
                        onClick={() => setLatestTab('latest')}
                        className="empty-state-btn"
                      >
                        Explore Latest Stories
                      </button>
                    </div>
                  )}
                </div>

                <div className="card-box-footer">
                  <Link to="/travel-journal/category/travel-news" className="box-footer-link">
                    <span>View All Stories from Mangalore</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* From Our Community Stories */}
              <div className="journal-card-box journal-community-box">
                <div className="card-box-header">
                  <div className="box-title-row">
                    <Users size={19} className="box-ico" />
                    <h3 className="box-title">From Our Community</h3>
                  </div>
                  <Link to="/travel-journal/community" className="box-header-action">
                    <span>View All Community Posts</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="community-posts-stream">
                  {communityPosts.slice(0, 2).map((post) => (
                    <div key={post.id} className="community-post-spotlight">
                      <div className="spotlight-author-row">
                        <div className="author-info">
                          {post.author?.avatar ? (
                            <img
                              src={post.author.avatar}
                              alt={post.author?.name || 'Contributor'}
                              className="author-avatar"
                            />
                          ) : (
                            <span
                              className="author-avatar"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: '#073B35',
                                color: '#FFFFFF',
                                fontWeight: 700,
                                fontSize: '0.72rem',
                                flexShrink: 0
                              }}
                              aria-hidden="true"
                            >
                              {(post.author?.name || 'C').slice(0, 2).toUpperCase()}
                            </span>
                          )}
                          <div>
                            <div className="author-name-wrap">
                              <strong className="author-name">{post.author?.name}</strong>
                              {post.author?.verified && <CheckCircle size={13} className="verified-check" />}
                            </div>
                            <div className="author-meta-sub">
                              <span className="author-meta">{post.timestamp || post.timeAgo || 'Community Entry'}</span>
                              {post.location && (
                                <>
                                  <span className="dot">•</span>
                                  <span className="author-loc"><MapPin size={11} /> {post.location}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          className={`follow-toggle-btn ${followingMap[post.author?.name] ? 'follow-toggle-btn--following' : ''}`}
                          onClick={() => handleToggleFollow(post.author?.name)}
                        >
                          {followingMap[post.author?.name] ? 'Following' : '+ Follow'}
                        </button>
                      </div>

                      <p className="spotlight-caption">{post.caption}</p>

                      {post.image && (() => {
                        const orientation = postImageRatios[post.id] || 'landscape'
                        const openLightbox = () =>
                          setCommunityLightbox({
                            src: post.image,
                            caption: post.caption,
                            author: post.author?.name,
                            location: post.location,
                          })
                        return (
                          <div
                            className={`spotlight-image-wrap spotlight-image-wrap--${orientation}`}
                            role="button"
                            tabIndex={0}
                            aria-label={`View full photo by ${post.author?.name || 'community member'}`}
                            onClick={openLightbox}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                                openLightbox()
                              }
                            }}
                          >
                            {orientation === 'portrait' && (
                              <img
                                src={post.image}
                                alt=""
                                aria-hidden="true"
                                className="spotlight-img-backdrop"
                              />
                            )}
                            <img
                              src={post.image}
                              alt={`Community travel moment${post.location ? ` at ${post.location}` : ''}`}
                              className={`spotlight-img ${orientation === 'portrait' ? 'spotlight-img--portrait' : ''}`}
                              loading="lazy"
                              onLoad={(e) => handleCommunityImgLoad(post.id, e)}
                            />
                            <span className="spotlight-zoom-hint" aria-hidden="true">
                              <Maximize2 size={13} />
                            </span>
                          </div>
                        )
                      })()}

                      <div className="spotlight-actions-row">
                        <button
                          type="button"
                          className={`action-btn ${post.isLiked ? 'action-btn--active' : ''}`}
                          onClick={() => handleToggleLikePost(post.id)}
                        >
                          <Heart size={15} fill={post.isLiked ? '#DC2626' : 'none'} color={post.isLiked ? '#DC2626' : 'currentColor'} />
                          <span>{post.likes}</span>
                        </button>
                        <Link to="/travel-journal/community" className="action-btn">
                          <MessageCircle size={15} />
                          <span>{post.commentsCount || 0}</span>
                        </Link>
                        <button
                          type="button"
                          className="action-btn"
                          onClick={() => {
                            if (navigator.share) {
                              navigator.share({ title: 'Mangalore Travel Story', url: window.location.href })
                            } else {
                              navigator.clipboard.writeText(window.location.href)
                              alert('Story link copied to clipboard!')
                            }
                          }}
                        >
                          <Share2 size={15} />
                          <span>Share</span>
                        </button>
                        <button
                          type="button"
                          className={`action-btn action-btn--save ${post.isSaved ? 'action-btn--active' : ''}`}
                          onClick={() => handleToggleBookmarkPost(post.id)}
                        >
                          <Bookmark size={15} fill={post.isSaved ? '#D4AF55' : 'none'} />
                          <span>Save</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </main>

            {/* ── RIGHT COLUMN: SUPPORTING SIDEBAR (~35%) ─────────── */}
            <aside className="journal-editorial-sidebar">
              {/* Section 11: Trending Now in Mangalore (Forest Green Card) */}
              <div className="journal-card-box journal-trending-box">
                <div className="card-box-header">
                  <div className="box-title-row">
                    <Flame size={19} className="box-ico box-ico--fire" />
                    <h3 className="box-title box-title--light">Trending Now in Mangalore</h3>
                  </div>
                </div>

                <div className="trending-rankings-list">
                  {trendingRankings.slice(0, 3).map((item, tIdx) => (
                    <Link
                      key={item.id || `trend-${tIdx}`}
                      to={`/travel-journal/article/${item.slug || 'kudremukh-trek-complete-guide'}`}
                      className="trending-ranking-item"
                    >
                      <span className="ranking-num">{item.rank}</span>
                      <div className="ranking-info">
                        <h4 className="ranking-title">{item.title}</h4>
                        <span className="ranking-views">
                          <Compass size={11} /> {item.category || 'Verified Guide'}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="card-box-footer card-box-footer--dark">
                  <Link to="/travel-journal/category/travel-guides" className="box-footer-link box-footer-link--light">
                    <span>View All Trending Stories</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* Section 13: Latest Verified Travel Updates & Advisories */}
              <div className="journal-card-box journal-alerts-box">
                <div className="card-box-header">
                  <div className="box-title-row">
                    <Bell size={18} className="box-ico" />
                    <h3 className="box-title">Verified Travel Updates</h3>
                  </div>
                </div>

                <div className="alerts-feed-list">
                  {liveAlerts.slice(0, 3).map((alert, aIdx) => (
                    <div key={alert.id || `alert-${aIdx}`} className="live-alert-card">
                      <div className="alert-card-top">
                        <div className="alert-header-info">
                          <h4 className="alert-title">{alert.title}</h4>
                          <span className={`alert-badge alert-badge--${alert.statusType || 'success'}`}>
                            {alert.status || 'Active'}
                          </span>
                        </div>
                      </div>
                      <p className="alert-desc">{alert.recommendedAction || alert.desc || alert.description}</p>
                      <div className="alert-meta-row">
                        <span className="alert-source">{alert.officialSource || alert.source || 'Local Authority'}</span>
                        <span className="alert-time">{alert.lastVerifiedAt || alert.publishedAt || alert.timestamp || alert.date}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card-box-footer">
                  <Link to="/travel-journal/alerts" className="box-footer-link">
                    <span>View All Travel Updates</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* Section 16: Cultural Events & Seasonal Calendar */}
              <div className="journal-card-box journal-events-box">
                <div className="card-box-header">
                  <div className="box-title-row">
                    <Calendar size={18} className="box-ico" />
                    <h3 className="box-title">Events &amp; Festivals</h3>
                  </div>
                  <Link to="/travel-journal/events" className="box-header-action">
                    <span>View Calendar</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="events-sidebar-list">
                  {upcomingEvents.slice(0, 2).map((ev, evIdx) => {
                    const dateBadge = getEventDateBadge(ev)

                    return (
                      <Link
                        key={ev.id || `event-${evIdx}`}
                        to={`/travel-journal/events/${ev.slug}`}
                        className="event-sidebar-item"
                        aria-label={`${ev.title}, ${dateBadge.primary}, ${dateBadge.secondary}`}
                      >
                        <div className="event-date-badge" aria-hidden="true">
                          <span className="event-date-month">{dateBadge.primary}</span>
                          <span className="event-date-day">{dateBadge.secondary}</span>
                        </div>
                        <div className="event-sidebar-info">
                          <span className="event-sidebar-tag">{ev.badge || ev.category || 'Festival'}</span>
                          <h4 className="event-sidebar-title">{ev.title}</h4>
                          <span className="event-sidebar-loc"><MapPin size={11} /> {ev.venue || ev.location || 'Dakshina Kannada'}</span>
                        </div>
                        <span className="event-sidebar-status">{getEventDateStatusLabel(ev)}</span>
                        <ArrowRight size={14} className="event-sidebar-arrow" aria-hidden="true" />
                      </Link>
                    )
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── 06. FULL-WIDTH POPULAR REVIEWS SECTION ──────────────── */}
      <section className="journal-reviews-full-sec" aria-label="Popular Reviews">
        <div className="journal-container">
          <div className="journal-sec-header">
            <div className="journal-sec-title-wrap">
              <Star size={20} className="journal-sec-icon journal-sec-icon--gold" />
              <h2 className="journal-sec-title">Popular Reviews</h2>
            </div>
            <div className="journal-sec-controls journal-row-controls">
              <div className="carousel-nav-arrows" aria-label="Scroll Popular Reviews">
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={() => scrollHorizontalTrack(reviewsScrollRef, -1, setReviewsScrollState)}
                  disabled={!reviewsScrollState.canPrev}
                  aria-label="Previous reviews"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={() => scrollHorizontalTrack(reviewsScrollRef, 1, setReviewsScrollState)}
                  disabled={!reviewsScrollState.canNext}
                  aria-label="Next reviews"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              <Link to="/travel-journal/reviews" className="journal-view-all-link">
                <span>View All Reviews</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {reviewsList.length > 0 ? (
            <div
              className="reviews-full-grid"
              ref={reviewsScrollRef}
              onScroll={() => syncScrollControls(reviewsScrollRef.current, setReviewsScrollState)}
            >
              {reviewsList.map((rev, rIdx) => (
                <ReviewCard key={rev.id || `rev-${rIdx}`} review={rev} variant="compact" />
              ))}
            </div>
          ) : (
            <div className="mt-reviews-empty-box">
              <Star size={28} color="#D4AF55" />
              <h3>Be the first to share your experience</h3>
              <p>
                Verified traveller reviews appear here once submitted and reviewed by our moderation team — zero fabricated testimonials.
              </p>
              <button
                type="button"
                className="mt-reviews-empty-btn"
                onClick={() => handleOpenPostModal('review')}
              >
                <Plus size={15} />
                <span>Write a Traveller Review</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── 07. EDITORIAL IMAGE-LED TOPICS SECTION ──────────────── */}
      <section className="journal-topics-sec" aria-label="Explore Travel Topics">
        <div className="journal-container">
          <div className="journal-sec-header">
            <div className="journal-sec-title-wrap">
              <Compass size={20} className="journal-sec-icon" />
              <h2 className="journal-sec-title">Explore by Topic</h2>
            </div>
            <div className="journal-sec-controls journal-row-controls">
              <div className="carousel-nav-arrows" aria-label="Scroll Explore by Topic">
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={() => scrollHorizontalTrack(topicsScrollRef, -1, setTopicsScrollState)}
                  disabled={!topicsScrollState.canPrev}
                  aria-label="Previous topics"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={() => scrollHorizontalTrack(topicsScrollRef, 1, setTopicsScrollState)}
                  disabled={!topicsScrollState.canNext}
                  aria-label="Next topics"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              <Link to="/travel-journal/topics" className="journal-view-all-link">
                <span>Explore All Topics</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div
            className="journal-topics-grid"
            ref={topicsScrollRef}
            onScroll={() => syncScrollControls(topicsScrollRef.current, setTopicsScrollState)}
          >
            {topicsList.map((topic, tpIdx) => (
              <Link
                key={topic.id || topic.slug || `topic-${tpIdx}`}
                to={`/travel-journal/topic/${topic.slug}`}
                className="journal-topic-item"
              >
                <div className="topic-media">
                  <img src={topic.image} alt={topic.title} className="topic-img" loading="lazy" />
                  <div className="topic-scrim" aria-hidden="true" />
                </div>
                <div className="topic-overlay-content">
                  <span className="topic-eyebrow">
                    {topic.count
                      ? `${topic.count} ${topic.count === 1 ? 'Story' : 'Stories'}`
                      : 'Travel Topic'}
                  </span>
                  <div className="topic-title-row">
                    <span className="topic-name">{topic.title}</span>
                    <ChevronRight size={14} className="topic-arrow" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 07. TRAVEL PACKAGES CTA BANNER ─────────────────────── */}
      <section className="journal-cta-sec" aria-label="Travel Planning CTA">
        <div className="journal-container">
          <div className="journal-cta-banner">
            <div className="cta-left">
              <div className="cta-icon-box">
                <Briefcase size={26} />
              </div>
              <div>
                <h3 className="cta-title">Turn Your Inspiration Into a Journey.</h3>
                <p className="cta-desc">Discover curated tour packages, personalized itineraries and authentic coastal Karnataka experiences inspired by our latest travel stories.</p>
              </div>
            </div>

            <div className="cta-right">
              <Link to="/packages" className="cta-btn cta-btn--gold">
                <span>Explore Packages</span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/packages#customize-package" className="cta-btn cta-btn--outline">
                <span>Customize Your Trip</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Modal: Post Creation Composer ──────────────────────── */}
      {isPostModalOpen && (
        <PostCreationModal
          isOpen={isPostModalOpen}
          defaultType={postModalDefaultType}
          onClose={() => setIsPostModalOpen(false)}
          onSubmit={handlePostCreated}
        />
      )}

      {/* ── Modal: Community Photo Full-View Lightbox ──────────── */}
      {communityLightbox && (
        <div
          className="community-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Full resolution community photo"
          onClick={() => setCommunityLightbox(null)}
        >
          <div className="community-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="community-lightbox-close"
              aria-label="Close full image view"
              onClick={() => setCommunityLightbox(null)}
            >
              <X size={20} />
            </button>
            <div className="community-lightbox-media">
              <img
                src={communityLightbox.src}
                alt={communityLightbox.caption || 'Community travel photo'}
                className="community-lightbox-img"
              />
            </div>
            {(communityLightbox.author || communityLightbox.location || communityLightbox.caption) && (
              <div className="community-lightbox-meta">
                {(communityLightbox.author || communityLightbox.location) && (
                  <div className="community-lightbox-author">
                    {communityLightbox.author && <strong>{communityLightbox.author}</strong>}
                    {communityLightbox.location && (
                      <span>
                        <MapPin size={12} /> {communityLightbox.location}
                      </span>
                    )}
                  </div>
                )}
                {communityLightbox.caption && <p>{communityLightbox.caption}</p>}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Global Footer ───────────────────────────────────────── */}
      <SiteFooter />
    </div>
  )
}
