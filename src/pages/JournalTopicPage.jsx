import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { travelJournalService } from '../services/travelJournalService'
import {
  ChevronRight,
  Calendar,
  Clock,
  ArrowRight,
  Compass,
} from 'lucide-react'
import './JournalTopicPage.css'

export default function JournalTopicPage() {
  const { topicSlug } = useParams()
  const isDirectoryMode = !topicSlug
  const [topic, setTopic] = useState(null)
  const [allTopics, setAllTopics] = useState([])
  const [activeTab, setActiveTab] = useState('all')
  const [items, setItems] = useState([])
  const [allTopicItems, setAllTopicItems] = useState([])
  const [topicSearch, setTopicSearch] = useState('')
  const [sortBy, setSortBy] = useState('latest')

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const topics = travelJournalService.getTopics()
    setAllTopics(topics)

    if (isDirectoryMode) {
      document.title = 'Explore All Topics | Mangalore Travel Journal'
      return
    }

    const t = travelJournalService.getTopicBySlug(topicSlug)
    setTopic(t)
    document.title = `${t?.title || 'Topic'} | Mangalore Travel Journal`

    // Strictly retrieve only articles explicitly associated with this topic (never fall back to unrelated global articles)
    const related = travelJournalService.getArticlesByTopicSlug(topicSlug)
    setAllTopicItems(related)

    let filtered = related
    if (activeTab === 'guides') {
      filtered = related.filter((a) => a.category !== 'news' && a.category !== 'travel-news')
    } else if (activeTab === 'news') {
      filtered = related.filter((a) => a.category === 'news' || a.category === 'travel-news')
    }

    if (topicSearch.trim()) {
      const q = topicSearch.trim().toLowerCase()
      filtered = filtered.filter(
        (a) =>
          (a.title && a.title.toLowerCase().includes(q)) ||
          (a.summary && a.summary.toLowerCase().includes(q)) ||
          (a.tags && a.tags.some((tg) => tg.toLowerCase().includes(q)))
      )
    }

    if (sortBy === 'popular') {
      filtered = [...filtered].sort((a, b) => (parseInt(b.views, 10) || 0) - (parseInt(a.views, 10) || 0))
    }

    setItems(filtered)
  }, [topicSlug, activeTab, topicSearch, sortBy, isDirectoryMode])

  if (isDirectoryMode) {
    return (
      <div className="journal-topic-page">
        <Navbar />

        <section
          className="topic-hero-banner"
          style={{
            backgroundImage: `linear-gradient(rgba(5, 43, 38, 0.86), rgba(5, 43, 38, 0.94))`
          }}
        >
          <div className="topic-container">
            <nav className="journal-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} />
              <Link to="/travel-journal">Travel Journal</Link>
              <ChevronRight size={14} />
              <span className="current">All Topics</span>
            </nav>

            <div className="topic-hero-copy">
              <span className="topic-pill-tag">Topic Directory</span>
              <h1 className="topic-hero-title">Explore All Travel Topics</h1>
              <p className="topic-hero-subtitle">
                Browse {allTopics.length} curated travel topics across Mangaluru and Dakshina Kannada — from beaches and waterfalls to temples, cuisine, transport, and local heritage.
              </p>
            </div>
          </div>
        </section>

        <main className="topic-content-main">
          <div className="topic-container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '14px',
              }}
            >
              {allTopics.map((t) => (
                <Link
                  key={t.id}
                  to={`/travel-journal/topic/${t.slug}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: '#FFFFFF',
                    border: '1px solid #E5E7E2',
                    borderRadius: '10px',
                    padding: '10px 12px',
                    textDecoration: 'none',
                    color: '#102F2B',
                    boxShadow: '0 2px 6px rgba(7, 59, 53, 0.04)',
                  }}
                >
                  <img
                    src={t.image}
                    alt={t.title}
                    loading="lazy"
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '8px',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ flex: 1, fontWeight: 700, fontSize: '0.92rem' }}>
                    {t.title}
                  </span>
                  <ChevronRight size={16} style={{ color: '#073B35', flexShrink: 0 }} />
                </Link>
              ))}
            </div>
          </div>
        </main>

        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="journal-topic-page">
      <Navbar />

      {/* Hero Banner with Topic Photo */}
      <section
        className="topic-hero-banner"
        style={{
          backgroundImage: `linear-gradient(rgba(5, 43, 38, 0.78), rgba(5, 43, 38, 0.92)), url(${topic?.image || ''})`
        }}
      >
        <div className="topic-container">
          <nav className="journal-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={14} />
            <Link to="/travel-journal/topics">Topics</Link>
            <ChevronRight size={14} />
            <span className="current">{topic?.title || 'Topic'}</span>
          </nav>

          <div className="topic-hero-copy">
            <span className="topic-pill-tag">Curated Topic Channel</span>
            <h1 className="topic-hero-title">{topic?.title || 'Mangalore Travel Topic'}</h1>
            <p className="topic-hero-subtitle">
              {topic?.desc ||
                'Explore curated travel guides, local stories, updates, and recommendations across Mangaluru and Dakshina Kannada.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="topic-content-main">
        <div className="topic-container">
          <div className="topic-filter-tabs-row">
            <div className="filter-tabs-group">
              <button
                className={`topic-tab ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All ({allTopicItems.length})
              </button>
              <button
                className={`topic-tab ${activeTab === 'guides' ? 'active' : ''}`}
                onClick={() => setActiveTab('guides')}
              >
                Guides ({allTopicItems.filter((a) => a.category !== 'news' && a.category !== 'travel-news').length})
              </button>
              <button
                className={`topic-tab ${activeTab === 'news' ? 'active' : ''}`}
                onClick={() => setActiveTab('news')}
              >
                News &amp; Updates ({allTopicItems.filter((a) => a.category === 'news' || a.category === 'travel-news').length})
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <input
                type="search"
                value={topicSearch}
                onChange={(e) => setTopicSearch(e.target.value)}
                placeholder={`Search in ${topic?.title || 'topic'}...`}
                aria-label="Search within this topic"
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #D5DDD2',
                  background: '#FFFFFF',
                  fontSize: '0.85rem',
                  minWidth: '180px',
                }}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort articles"
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #D5DDD2',
                  background: '#FFFFFF',
                  fontSize: '0.85rem',
                }}
              >
                <option value="latest">Latest</option>
                <option value="popular">Popular</option>
              </select>
              <Link to="/travel-journal/topics" className="btn-browse-directory">
                <Compass size={14} />
                <span>Explore All Topics</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {items.length > 0 ? (
            <div className="topic-cards-grid">
              {items.map((item) => (
                <article key={item.id} className="topic-article-card">
                  <div className="topic-card-thumb">
                    <img src={item.image || item.heroImage} alt={item.title} loading="lazy" />
                    <span className="topic-card-type">{item.tag || item.categoryTitle || 'Travel Guide'}</span>
                  </div>

                  <div className="topic-card-body">
                    <div className="topic-card-meta">
                      <span className="meta-text"><Calendar size={12} /> {item.date || 'Editorial'}</span>
                      <span className="meta-text"><Clock size={12} /> {item.readTime || '5 min read'}</span>
                    </div>

                    <h3 className="topic-card-title">
                      <Link to={`/travel-journal/article/${item.slug}`}>{item.title}</Link>
                    </h3>

                    <p className="topic-card-snippet">
                      {item.summary || item.subtitle || 'Discover local insights, travel routes and visitor tips.'}
                    </p>

                    <div className="topic-card-action">
                      <Link to={`/travel-journal/article/${item.slug}`} className="read-topic-link">
                        <span>Read Story</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E6DF',
                borderRadius: '14px',
                padding: '44px 24px',
                textAlign: 'center',
                maxWidth: '640px',
                margin: '16px auto 32px',
              }}
            >
              <Compass size={32} color="#073B35" style={{ marginBottom: '12px' }} />
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: '#073B35', margin: '0 0 8px' }}>
                {topic?.title || 'Travel Topic'}
              </h3>
              <p style={{ color: '#59645F', fontSize: '0.95rem', lineHeight: 1.6, margin: '0 0 20px' }}>
                New stories are coming soon. Explore other travel topics while we prepare more guides.
              </p>
              <Link to="/travel-journal/topics" className="btn-browse-directory" style={{ display: 'inline-flex' }}>
                <span>Explore All Topics</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {/* Related Topics Strip */}
          {allTopics.filter((rt) => rt.slug !== topicSlug).length > 0 && (
            <section style={{ marginTop: '44px', paddingTop: '28px', borderTop: '1px solid #E2E6DF' }} aria-label="Related Topics">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', color: '#073B35', margin: '0 0 14px' }}>
                Related Topics
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {allTopics
                  .filter((rt) => rt.slug !== topicSlug)
                  .slice(0, 6)
                  .map((rt) => (
                    <Link
                      key={rt.id || rt.slug}
                      to={`/travel-journal/topic/${rt.slug}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 14px',
                        borderRadius: '999px',
                        background: '#FFFFFF',
                        border: '1px solid #D5DDD2',
                        color: '#073B35',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                      }}
                    >
                      <span>{rt.title}</span>
                      <ArrowRight size={13} />
                    </Link>
                  ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
