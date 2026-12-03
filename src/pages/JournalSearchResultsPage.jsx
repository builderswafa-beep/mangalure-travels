import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { travelJournalService } from '../services/travelJournalService'
import {
  Search,
  ArrowLeft,
  Calendar,
  Clock,
  ChevronRight,
  Filter,
  Compass,
  FileText,
  AlertTriangle,
  MessageSquare,
  CalendarDays,
  Sparkles,
  ArrowUpRight
} from 'lucide-react'
import './JournalSearchResultsPage.css'

export default function JournalSearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawQ = searchParams.get('q') || ''
  const typeParam = searchParams.get('type') || 'all'

  const [searchQuery, setSearchQuery] = useState(rawQ)
  const [activeType, setActiveType] = useState(typeParam)
  const [sortBy, setSortBy] = useState('relevant')
  const [searchResults, setSearchResults] = useState({ results: [], total: 0, counts: { all: 0, guides: 0, news: 0, alerts: 0, posts: 0, events: 0 } })

  useEffect(() => {
    setSearchQuery(rawQ)
    setActiveType(typeParam)
  }, [rawQ, typeParam])

  useEffect(() => {
    if (searchQuery.trim()) {
      const res = travelJournalService.searchAllJournal(searchQuery, activeType, sortBy)
      setSearchResults(res)
    } else {
      setSearchResults({ results: [], total: 0, counts: { all: 0, guides: 0, news: 0, alerts: 0, posts: 0, events: 0 } })
    }
  }, [searchQuery, activeType, sortBy])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery.trim(), type: activeType })
    }
  }

  const handleTypeSelect = (type) => {
    setActiveType(type)
    setSearchParams({ q: searchQuery, type })
  }

  const popularSearches = [
    'Kudremukh Trek',
    'Panambur Beach',
    'Mangalore Dasara',
    'City Bus Update',
    'Food in Mangalore',
    'Gokarna',
    'Coorg'
  ]

  return (
    <div className="journal-search-page">
      <Navbar />

      {/* Top Banner with Dark Header */}
      <section className="search-page-topbar">
        <div className="search-page-container">
          {/* Breadcrumbs */}
          <nav className="journal-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={14} />
            <span className="current">Search Results</span>
          </nav>

          {/* Search Bar Form */}
          <div className="search-page-hero">
            <h1 className="search-page-title">
              {searchQuery ? (
                <>
                  Search Results for <span className="highlight-query">"{searchQuery}"</span>
                </>
              ) : (
                'Search Travel Journal'
              )}
            </h1>
            <p className="search-page-subtitle">
              {searchResults.total > 0
                ? `${searchResults.total} results found across guides, local news, travel alerts, posts and events.`
                : searchQuery
                ? 'No direct matches found. Try browsing topics or alternate keywords.'
                : 'Search any place, travel guide, alert, bus update or local story.'}
            </p>

            <form className="search-input-wrapper" onSubmit={handleSearchSubmit}>
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search guides, news, places, bus updates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="submit" className="search-submit-btn">
                Search
              </button>
            </form>

            {/* Quick Keyword Pills */}
            <div className="search-pills-row">
              <span className="pills-label">Popular:</span>
              {popularSearches.map((pill) => (
                <button
                  key={pill}
                  type="button"
                  className={`search-pill-btn ${searchQuery.toLowerCase() === pill.toLowerCase() ? 'active' : ''}`}
                  onClick={() => {
                    setSearchQuery(pill)
                    setSearchParams({ q: pill, type: 'all' })
                  }}
                >
                  {pill}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Content Area */}
      <main className="search-page-content">
        <div className="search-page-container">
          {/* Filter Bar & Sort */}
          <div className="search-filter-controls">
            <div className="filter-tabs">
              <button
                className={`filter-tab ${activeType === 'all' ? 'active' : ''}`}
                onClick={() => handleTypeSelect('all')}
              >
                All ({searchResults.counts.all || 0})
              </button>
              <button
                className={`filter-tab ${activeType === 'guides' ? 'active' : ''}`}
                onClick={() => handleTypeSelect('guides')}
              >
                Guides ({searchResults.counts.guides || 0})
              </button>
              <button
                className={`filter-tab ${activeType === 'news' ? 'active' : ''}`}
                onClick={() => handleTypeSelect('news')}
              >
                News ({searchResults.counts.news || 0})
              </button>
              <button
                className={`filter-tab ${activeType === 'alerts' ? 'active' : ''}`}
                onClick={() => handleTypeSelect('alerts')}
              >
                Updates ({searchResults.counts.alerts || 0})
              </button>
              <button
                className={`filter-tab ${activeType === 'posts' ? 'active' : ''}`}
                onClick={() => handleTypeSelect('posts')}
              >
                Posts ({searchResults.counts.posts || 0})
              </button>
              <button
                className={`filter-tab ${activeType === 'events' ? 'active' : ''}`}
                onClick={() => handleTypeSelect('events')}
              >
                Events ({searchResults.counts.events || 0})
              </button>
            </div>

            <div className="sort-control">
              <label htmlFor="sortSelect">Sort:</label>
              <select
                id="sortSelect"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-dropdown"
              >
                <option value="relevant">Most Relevant</option>
                <option value="latest">Latest First</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Results List */}
          {searchResults.results && searchResults.results.length > 0 ? (
            <div className="search-results-list">
              {searchResults.results.map((item) => {
                const linkHref =
                  item.type === 'alerts'
                    ? '/travel-journal/live-updates'
                    : item.type === 'posts'
                    ? `/travel-journal/community`
                    : item.type === 'events'
                    ? `/travel-journal/events/${item.slug}`
                    : `/travel-journal/article/${item.slug}`

                return (
                  <article key={`${item.type}-${item.id}`} className="search-result-card">
                    {item.image && (
                      <div className="result-card-media">
                        <img src={item.image} alt={item.title} loading="lazy" />
                      </div>
                    )}

                    <div className="result-card-body">
                      <div className="result-badge-row">
                        <span className={`result-type-badge ${item.type}`}>
                          {item.typeLabel || item.type}
                        </span>
                        {item.tag && <span className="result-tag-badge">{item.tag}</span>}
                        {item.date && (
                          <span className="result-meta-item">
                            <Calendar size={13} /> {item.date}
                          </span>
                        )}
                        {item.readTime && (
                          <span className="result-meta-item">
                            <Clock size={13} /> {item.readTime}
                          </span>
                        )}
                      </div>

                      <h2 className="result-card-title">
                        <Link to={linkHref}>{item.title}</Link>
                      </h2>

                      {item.summary && <p className="result-card-summary">{item.summary}</p>}

                      <div className="result-card-footer">
                        <Link to={linkHref} className="read-more-link">
                          <span>{item.type === 'alerts' ? 'View Live Update' : item.type === 'events' ? 'View Event Details' : 'Read Full Story'}</span>
                          <ArrowUpRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="search-empty-state">
              <div className="empty-icon-wrap">
                <Compass size={40} />
              </div>
              <h3>No results matched your query</h3>
              <p>
                We couldn't find anything matching "<strong>{searchQuery}</strong>". Try searching for "Kudremukh", "Panambur Beach", or explore curated categories below.
              </p>
              <div className="empty-actions">
                <Link to="/travel-journal" className="btn-return-journal">
                  Back to Travel Journal
                </Link>
                <Link to="/travel-journal/category/travel-guides" className="btn-explore-guides">
                  Browse Travel Guides
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
