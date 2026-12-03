import React, { useState, useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import { travelJournalService } from '../services/travelJournalService'
import {
  ChevronRight,
  ChevronDown,
  Clock,
  Heart,
  Share2,
  Bookmark,
  Compass,
  MapPin,
  Calendar,
  Tag,
  Users,
  Ticket,
  ShieldCheck,
  CheckCircle2,
  MessageSquare,
  Send,
  ArrowRight,
  Check,
  BookOpen,
  ExternalLink,
  Navigation,
  Car,
  Bus,
  Train,
  Plane,
  Lightbulb,
  Info,
  Accessibility,
  Utensils
} from 'lucide-react'
import './JournalArticleDetailPage.css'

function slugifyId(text, fallback) {
  const clean = String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return clean || fallback
}

function getInitials(name) {
  return String(name || 'MT')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

function calculateReadingTime(article, sections, tipsList, faqs) {
  if (!article) return '4 min read'
  const parts = [
    article.title,
    article.subtitle,
    article.summary,
    ...sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...s.subsections.flatMap((sub) => [sub.title, sub.text])
    ]),
    ...tipsList,
    ...faqs.flatMap((f) => [f.q, f.a])
  ]
  const wordCount = parts
    .filter(Boolean)
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  const minutes = Math.max(2, Math.ceil(wordCount / 165))
  return `${minutes} min read`
}

function buildDynamicSections(article) {
  if (!article) return []

  if (Array.isArray(article.content) && article.content.length > 0) {
    return article.content.map((sec, idx) => {
      const heading = sec.heading || sec.title || `Section ${idx + 1}`
      const id = sec.id || slugifyId(heading, `sec-${idx}`)
      const rawText = sec.paragraphs
        ? sec.paragraphs
        : String(sec.text || sec.content || '')
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean)

      return {
        id,
        heading,
        paragraphs: Array.isArray(rawText) ? rawText : [rawText].filter(Boolean),
        subsections: Array.isArray(sec.subsections)
          ? sec.subsections.map((sub, sIdx) => ({
              id: sub.id || slugifyId(sub.title, `${id}-sub-${sIdx}`),
              title: sub.title,
              text: sub.text
            }))
          : [],
        image: sec.image || null,
        imageCaption: sec.imageCaption || ''
      }
    })
  }

  if (Array.isArray(article.sections) && article.sections.length > 0) {
    return article.sections.map((sec, idx) => ({
      id: sec.id || slugifyId(sec.title || sec.heading, `sec-${idx}`),
      heading: sec.title || sec.heading || `Section ${idx + 1}`,
      paragraphs: String(sec.content || sec.text || '')
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
      subsections: [],
      image: sec.image || null,
      imageCaption: sec.imageCaption || ''
    }))
  }

  if (article.category === 'food') {
    const derived = []
    if (article.summary) {
      derived.push({
        id: 'overview',
        heading: 'Overview',
        paragraphs: [article.summary],
        subsections: []
      })
    }
    if (article.culturalSignificance) {
      derived.push({
        id: 'culinary-heritage',
        heading: 'Culinary Heritage & Local Traditions',
        paragraphs: [article.culturalSignificance],
        subsections: []
      })
    }
    if (Array.isArray(article.ingredients) && article.ingredients.length > 0) {
      derived.push({
        id: 'key-ingredients',
        heading: 'Signature Ingredients & Accompaniments',
        paragraphs: [
          `Authentic preparation highlights: ${article.ingredients.join(', ')}.`,
          article.accompaniments ? `Best enjoyed with: ${article.accompaniments}` : ''
        ].filter(Boolean),
        subsections: []
      })
    }
    return derived
  }

  if (article.category === 'transport') {
    const derived = []
    if (article.summary) {
      derived.push({
        id: 'overview',
        heading: 'Overview',
        paragraphs: [article.summary],
        subsections: []
      })
    }
    if (article.connectivity) {
      derived.push({
        id: 'route-connectivity',
        heading: 'Verified Route Connectivity',
        paragraphs: [
          article.connectivity,
          article.operator ? `Primary Operators: ${article.operator}.` : ''
        ].filter(Boolean),
        subsections: []
      })
    }
    return derived
  }

  return article.summary
    ? [{ id: 'overview', heading: 'Overview', paragraphs: [article.summary], subsections: [] }]
    : []
}

function setMetaTag(selector, attrName, attrVal, content) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrVal)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export default function JournalArticleDetailPage() {
  const { articleSlug } = useParams()
  const [article, setArticle] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [commentInput, setCommentInput] = useState('')
  const [commentAuthor, setCommentAuthor] = useState('')
  const [comments, setComments] = useState([])
  const [activeTocId, setActiveTocId] = useState('')
  const [mobileTocOpen, setMobileTocOpen] = useState(false)
  const [openFaqIdx, setOpenFaqIdx] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const data = travelJournalService.getArticleBySlug(articleSlug)
    if (data) {
      setArticle(data)
      setNotFound(false)
      setIsLiked(Boolean(data.isLiked))
      setIsSaved(Boolean(data.isSaved))
      setComments(data.comments || [])
      setOpenFaqIdx(0)
    } else {
      setArticle(null)
      setNotFound(true)
    }
  }, [articleSlug])

  const sections = useMemo(() => buildDynamicSections(article), [article])
  const articleTitle = article ? article.title || article.name || 'Travel Guide' : 'Guide Not Found'

  const categoryLabel = useMemo(() => {
    if (!article) return 'Travel Guides'
    if (article.category === 'news') return 'Travel News'
    if (article.category === 'food') return 'Food & Dining'
    if (article.category === 'transport') return 'Transport Guides'
    return 'Travel Guides'
  }, [article])

  const categoryPath = useMemo(() => {
    if (!article) return '/travel-journal/guides'
    if (article.category === 'news') return '/travel-journal/news'
    if (article.category === 'food') return '/travel-journal/food'
    if (article.category === 'transport') return '/travel-journal/transport'
    return '/travel-journal/guides'
  }, [article])

  const attractions = useMemo(
    () => (Array.isArray(article?.attractions) ? article.attractions.slice(0, 4) : []),
    [article]
  )

  const tipsList = useMemo(() => {
    if (Array.isArray(article?.tipsList) && article.tipsList.length > 0) return article.tipsList
    if (Array.isArray(article?.travelTips) && article.travelTips.length > 0) {
      return article.travelTips.map((t) => `${t.label}: ${t.value}`)
    }
    return []
  }, [article])

  const faqs = useMemo(() => (Array.isArray(article?.faqs) ? article.faqs : []), [article])
  const relatedGuides = useMemo(
    () => (article ? travelJournalService.getRelatedGuides(article, 3) : []),
    [article]
  )
  const nearbyPlaces = useMemo(
    () => (article ? travelJournalService.getNearbyPlaces(article, 3) : []),
    [article]
  )

  const visitorInfo = useMemo(() => article?.visitorInfo || article?.travelEssentials || {}, [article])
  const hasVisitorInfo = Object.values(visitorInfo).some((v) => Boolean(String(v || '').trim()))

  const howToReach = useMemo(() => article?.howToReach || {}, [article])
  const reachOptions = useMemo(
    () =>
      [
        howToReach.road && { icon: Car, title: 'By Road', text: howToReach.road },
        howToReach.bus && { icon: Bus, title: 'By Bus', text: howToReach.bus },
        howToReach.train && { icon: Train, title: 'By Train', text: howToReach.train },
        howToReach.air && { icon: Plane, title: 'By Air', text: howToReach.air }
      ].filter(Boolean),
    [howToReach]
  )
  const hasHowToReach = reachOptions.length > 0 || Boolean(article?.coordinates?.lat && article?.coordinates?.lng)

  const computedReadTime = useMemo(
    () => calculateReadingTime(article, sections, tipsList, faqs),
    [article, sections, tipsList, faqs]
  )

  // Dynamic Table of Contents strictly matching rendered H2 & H3 headings
  const tocItems = useMemo(() => {
    if (!article) return []
    const items = []
    sections.forEach((sec) => {
      items.push({ id: sec.id, title: sec.heading, level: 2 })
      sec.subsections.forEach((sub) => {
        if (sub.title) {
          items.push({ id: sub.id, title: sub.title, level: 3 })
        }
      })
    })
    if (attractions.length > 0) {
      items.push({ id: 'key-attractions', title: 'Key Attractions', level: 2 })
    }
    if (hasVisitorInfo) {
      items.push({ id: 'visitor-information', title: 'Visitor Information', level: 2 })
    }
    if (hasHowToReach) {
      items.push({ id: 'how-to-reach', title: 'How to Reach', level: 2 })
    }
    if (tipsList.length > 0) {
      items.push({ id: 'travel-tips', title: 'Travel Tips', level: 2 })
    }
    if (faqs.length > 0) {
      items.push({ id: 'faqs', title: 'Frequently Asked Questions', level: 2 })
    }
    return items
  }, [article, sections, attractions.length, hasVisitorInfo, hasHowToReach, tipsList.length, faqs.length])

  // Track active section smoothly while scrolling
  useEffect(() => {
    if (tocItems.length === 0) return
    setActiveTocId(tocItems[0].id)

    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveTocId(visible[0].target.id)
        }
      },
      { rootMargin: '-110px 0px -65% 0px', threshold: 0.05 }
    )

    tocItems.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [tocItems])

  // Dynamic SEO, Open Graph, Canonical & JSON-LD structured data
  useEffect(() => {
    if (!article) return
    const seoTitle = article.seo?.metaTitle || `${articleTitle} | MangaloreTravells Travel Journal`
    const seoDesc =
      article.seo?.metaDescription ||
      article.summary ||
      article.subtitle ||
      `${articleTitle} — Verified travel guide in Mangaluru and Dakshina Kannada.`
    const canonicalHref =
      article.seo?.canonicalUrl || `${window.location.origin}/travel-journal/article/${article.slug}`
    const primaryImg = article.heroImage || article.image || ''

    document.title = seoTitle
    setMetaTag('meta[name="description"]', 'name', 'description', seoDesc)
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seoTitle)
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', seoDesc)
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'article')
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalHref)
    if (primaryImg) {
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', primaryImg)
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonicalHref)

    const jsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: articleTitle,
          description: seoDesc,
          datePublished: article.date || article.updatedDate || undefined,
          dateModified: article.updatedDate || article.lastVerifiedDate || article.date || undefined,
          publisher: { '@type': 'Organization', name: 'MangaloreTravells' },
          mainEntityOfPage: canonicalHref
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Travel Journal',
              item: `${window.location.origin}/travel-journal`
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: categoryLabel,
              item: `${window.location.origin}${categoryPath}`
            },
            { '@type': 'ListItem', position: 4, name: articleTitle, item: canonicalHref }
          ]
        }
      ]
    }

    if (faqs.length > 0) {
      jsonLdPayload['@graph'].push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      })
    }

    let scriptEl = document.getElementById('mt-article-jsonld')
    if (!scriptEl) {
      scriptEl = document.createElement('script')
      scriptEl.id = 'mt-article-jsonld'
      scriptEl.type = 'application/ld+json'
      document.head.appendChild(scriptEl)
    }
    scriptEl.textContent = JSON.stringify(jsonLdPayload)

    return () => {
      const existing = document.getElementById('mt-article-jsonld')
      if (existing) existing.remove()
    }
  }, [article, articleTitle, categoryLabel, categoryPath, faqs])

  const handleLike = () => {
    if (!article) return
    const liked = travelJournalService.toggleLikeArticle(article.id)
    setIsLiked(liked)
    setArticle((prev) =>
      prev
        ? {
            ...prev,
            likes: liked ? (prev.likes || 0) + 1 : Math.max(0, (prev.likes || 1) - 1)
          }
        : prev
    )
  }

  const handleBookmark = () => {
    if (!article) return
    const saved = travelJournalService.toggleBookmarkArticle(article.id)
    setIsSaved(saved)
  }

  const handleShare = async () => {
    const shareUrl = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title: articleTitle, text: article?.subtitle || articleTitle, url: shareUrl })
        return
      } catch {
        // fallback to clipboard
      }
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    }
  }

  const handleAddComment = (e) => {
    e.preventDefault()
    if (!commentInput.trim() || !article) return

    const updatedArt = travelJournalService.addArticleComment(
      article.id,
      commentInput.trim(),
      commentAuthor.trim() || 'Traveller Guest'
    )
    if (updatedArt) {
      setComments(updatedArt.comments || [])
      setCommentInput('')
      setCommentAuthor('')
    }
  }

  const handleTocClick = (e, id) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveTocId(id)
      setMobileTocOpen(false)
    }
  }

  if (notFound) {
    return (
      <div className="journal-article-detail-page">
        <Navbar />
        <main className="article-notfound-main">
          <div className="article-container article-notfound-card">
            <BookOpen size={36} className="notfound-icon" />
            <h1>Travel Guide Not Found</h1>
            <p>We could not find the requested travel guide. Browse our verified coastal and Western Ghats guides below.</p>
            <div className="notfound-actions">
              <Link to="/travel-journal/guides" className="btn-primary-forest">
                Browse All Travel Guides
              </Link>
              <Link to="/travel-journal" className="btn-outline-forest">
                Back to Travel Journal
              </Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  if (!article) {
    return (
      <div className="journal-article-detail-page">
        <Navbar />
        <main className="article-notfound-main">
          <div className="article-container article-notfound-card">
            <p>Loading travel guide...</p>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  const quickInfo = article.quickInfo || {}
  const quickRows = [
    (quickInfo.location || visitorInfo.location) && {
      icon: MapPin,
      label: 'Location',
      value: quickInfo.location || visitorInfo.location
    },
    (quickInfo.categoryLabel || article.categoryTitle || article.subCategory) && {
      icon: Tag,
      label: 'Category',
      value: quickInfo.categoryLabel || article.categoryTitle || article.subCategory
    },
    (quickInfo.bestTime || visitorInfo.bestTime) && {
      icon: Calendar,
      label: 'Best Time to Visit',
      value: quickInfo.bestTime || visitorInfo.bestTime
    },
    quickInfo.idealFor && {
      icon: Users,
      label: 'Ideal For',
      value: quickInfo.idealFor
    }
  ].filter(Boolean)

  const displayDate = article.updatedDate || article.lastVerifiedDate || article.date
  const primaryImage = article.heroImage || article.image
  const mapDirectionsHref =
    article.coordinates?.lat && article.coordinates?.lng
      ? `https://www.google.com/maps/dir/?api=1&destination=${article.coordinates.lat},${article.coordinates.lng}`
      : null

  return (
    <div className="journal-article-detail-page">
      <Navbar />

      <div className="article-page-shell">
        <div className="article-container">
          {/* A. Compact Breadcrumb Navigation */}
          <nav className="editorial-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to="/travel-journal">Travel Journal</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to={categoryPath}>{categoryLabel}</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="current">{articleTitle}</span>
          </nav>

          <div className="article-layout-grid">
            {/* Main Column (~72%) */}
            <article className="article-main-column">
              {/* B. Article Introduction (Category, H1, Intro, Date, Read Time, Save/Like/Share — NO author avatar/credentials) */}
              <header className="article-editorial-header">
                <div className="article-badge-row">
                  <span className="article-category-pill">
                    {article.badge || article.categoryTitle || categoryLabel}
                  </span>
                </div>

                <h1 className="article-main-title">{articleTitle}</h1>

                {article.subtitle && <p className="article-main-subtitle">{article.subtitle}</p>}

                <div className="article-meta-controls-bar">
                  <div className="article-meta-dates">
                    {displayDate && (
                      <span className="meta-chip">
                        <Calendar size={14} aria-hidden="true" />
                        <span>Updated: {displayDate}</span>
                      </span>
                    )}
                    <span className="meta-chip">
                      <Clock size={14} aria-hidden="true" />
                      <span>{computedReadTime}</span>
                    </span>
                  </div>

                  <div className="article-action-buttons">
                    <button
                      type="button"
                      className={`editorial-action-btn ${isLiked ? 'is-liked' : ''}`}
                      onClick={handleLike}
                      aria-pressed={isLiked}
                      aria-label="Like guide"
                    >
                      <Heart
                        size={15}
                        fill={isLiked ? '#C53030' : 'none'}
                        color={isLiked ? '#C53030' : 'currentColor'}
                      />
                      <span>{article.likes || 0}</span>
                    </button>

                    <button
                      type="button"
                      className={`editorial-action-btn ${isSaved ? 'is-saved' : ''}`}
                      onClick={handleBookmark}
                      aria-pressed={isSaved}
                      aria-label="Save guide"
                    >
                      <Bookmark
                        size={15}
                        fill={isSaved ? '#D4AF55' : 'none'}
                        color={isSaved ? '#B8923A' : 'currentColor'}
                      />
                      <span>{isSaved ? 'Saved' : 'Save'}</span>
                    </button>

                    <button
                      type="button"
                      className="editorial-action-btn"
                      onClick={handleShare}
                      aria-label="Share guide"
                    >
                      {copiedLink ? <Check size={15} color="#073B35" /> : <Share2 size={15} />}
                      <span>{copiedLink ? 'Copied' : 'Share'}</span>
                    </button>
                  </div>
                </div>
              </header>

              {/* Mobile Collapsible Table of Contents */}
              {tocItems.length > 0 && (
                <div className="mobile-toc-accordion">
                  <button
                    type="button"
                    className="mobile-toc-trigger"
                    onClick={() => setMobileTocOpen((prev) => !prev)}
                    aria-expanded={mobileTocOpen}
                  >
                    <span className="mobile-toc-label">
                      <BookOpen size={16} />
                      <span>In This Guide</span>
                    </span>
                    <ChevronDown size={18} className={mobileTocOpen ? 'rotated' : ''} />
                  </button>
                  {mobileTocOpen && (
                    <nav className="mobile-toc-list" aria-label="Guide sections">
                      {tocItems.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`toc-link-item level-${item.level}`}
                          onClick={(e) => handleTocClick(e, item.id)}
                        >
                          <ChevronRight size={13} />
                          <span>{item.title}</span>
                        </a>
                      ))}
                    </nav>
                  )}
                </div>
              )}

              {/* C. Main Cover Image (or text-first fallback banner when image absent) */}
              {primaryImage ? (
                <figure className="article-hero-figure">
                  <img
                    src={primaryImage}
                    alt={article.imageCaption || articleTitle}
                    className="article-hero-photo"
                    fetchPriority="high"
                  />
                  {(article.imageCaption || article.imageCredit) && (
                    <figcaption className="article-hero-caption">
                      <span>{article.imageCaption}</span>
                      {article.imageCredit && (
                        <span className="caption-credit">
                          {article.imageCaption ? ' • ' : ''}Photo: {article.imageCredit}
                          {article.imageLicense ? ` (${article.imageLicense})` : ''}
                        </span>
                      )}
                    </figcaption>
                  )}
                </figure>
              ) : (
                <div className="article-textfirst-note">
                  <Info size={16} />
                  <span>Text-first verified guide — destination photography will be added after editorial review.</span>
                </div>
              )}

              {/* D & E. Topic-Specific Overview & History/Context Sections */}
              <div className="article-prose-sections">
                {sections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="editorial-guide-section">
                    <h2 className="editorial-section-h2">{sec.heading}</h2>

                    <div className={`editorial-section-body ${sec.image ? 'has-inline-figure' : ''}`}>
                      {sec.image && (
                        <figure className="editorial-inline-figure">
                          <img src={sec.image} alt={sec.imageCaption || sec.heading} loading="lazy" />
                          {sec.imageCaption && <figcaption>{sec.imageCaption}</figcaption>}
                        </figure>
                      )}

                      <div className="editorial-paragraphs">
                        {sec.paragraphs.map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>
                    </div>

                    {sec.subsections.length > 0 && (
                      <div className="editorial-subsections">
                        {sec.subsections.map((sub) => (
                          <div key={sub.id} id={sub.id} className="editorial-subsection-block">
                            <h3 className="editorial-section-h3">{sub.title}</h3>
                            <p>{sub.text}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Food & Culinary Dish Structured Profile (No Fake Prices or Ratings) */}
              {(article.category === 'food' || article.dietaryType || article.ingredients) && (
                <section className="food-editorial-profile" aria-label="Culinary & Dietary Profile">
                  <div className="food-profile-head">
                    <Utensils size={18} color="#073B35" aria-hidden="true" />
                    <div>
                      <h2>Dish Profile &amp; Culinary Notes</h2>
                      {article.kannadaName && <span className="food-kannada-sub">{article.kannadaName}</span>}
                    </div>
                  </div>

                  <dl className="food-profile-grid">
                    {article.dietaryType && (
                      <div className="food-profile-cell">
                        <dt>Dietary Classification</dt>
                        <dd>{article.dietaryType}</dd>
                      </div>
                    )}
                    {article.allergenInfo && (
                      <div className="food-profile-cell">
                        <dt>Allergen &amp; Ingredient Notice</dt>
                        <dd>{article.allergenInfo}</dd>
                      </div>
                    )}
                    {article.tasteAndPreparation && (
                      <div className="food-profile-cell">
                        <dt>Taste &amp; Preparation Style</dt>
                        <dd>{article.tasteAndPreparation}</dd>
                      </div>
                    )}
                    {article.culturalSignificance && (
                      <div className="food-profile-cell">
                        <dt>Cultural &amp; Culinary Heritage</dt>
                        <dd>{article.culturalSignificance}</dd>
                      </div>
                    )}
                    {Array.isArray(article.ingredients) && article.ingredients.length > 0 && (
                      <div className="food-profile-cell">
                        <dt>Core Ingredients</dt>
                        <dd>{article.ingredients.join(' · ')}</dd>
                      </div>
                    )}
                    {article.accompaniments && (
                      <div className="food-profile-cell">
                        <dt>Traditional Accompaniments</dt>
                        <dd>{article.accompaniments}</dd>
                      </div>
                    )}
                    {article.whereToFind && (
                      <div className="food-profile-cell food-profile-cell--wide">
                        <dt>Where to Try Across Mangaluru &amp; Dakshina Kannada</dt>
                        <dd>{article.whereToFind}</dd>
                      </div>
                    )}
                  </dl>
                </section>
              )}

              {/* News Source & Editorial Verification Metadata */}
              {(article.category === 'news' || article.source || article.lastVerifiedDate) && (
                <aside className="news-verification-strip" aria-label="Verification and Source">
                  <div className="news-ver-row">
                    <span className="news-ver-badge">
                      <ShieldCheck size={14} aria-hidden="true" />
                      <span>Editorial Verification Record</span>
                    </span>
                    {article.lastVerifiedDate && (
                      <span className="news-ver-date">Last Verified: {article.lastVerifiedDate}</span>
                    )}
                  </div>
                  <div className="news-ver-meta">
                    {article.location && <span><strong>Region:</strong> {article.location}</span>}
                    {article.source && (
                      <span>
                        <strong>Source:</strong> {article.source}
                      </span>
                    )}
                    {article.sourceUrl && (
                      <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="news-ver-link">
                        Official Portal <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </aside>
              )}

              {/* F. Key Attractions (Up to 3–4 compact cards with photos & links) */}
              {attractions.length > 0 && (
                <section id="key-attractions" className="editorial-guide-section attractions-block">
                  <h2 className="editorial-section-h2">Key Attractions</h2>
                  <div className="key-attractions-grid">
                    {attractions.map((attr, idx) => {
                      const cardBody = (
                        <>
                          {attr.image && (
                            <div className="attraction-card-img-wrap">
                              <img src={attr.image} alt={attr.name} loading="lazy" />
                            </div>
                          )}
                          <div className="attraction-card-body">
                            <div className="attraction-card-top">
                              <h3 className="attraction-card-name">{attr.name}</h3>
                              {attr.to && (
                                <span className="attraction-arrow-badge" aria-hidden="true">
                                  <ChevronRight size={14} />
                                </span>
                              )}
                            </div>
                            {attr.description && <p className="attraction-card-desc">{attr.description}</p>}
                          </div>
                        </>
                      )

                      return attr.to ? (
                        <Link key={idx} to={attr.to} className="key-attraction-card is-linked">
                          {cardBody}
                        </Link>
                      ) : (
                        <div key={idx} className="key-attraction-card">
                          {cardBody}
                        </div>
                      )
                    })}
                  </div>
                </section>
              )}

              {/* G. Visitor Information (Soft Sage Box) */}
              {hasVisitorInfo && (
                <section
                  id="visitor-information"
                  className="editorial-visitor-info-box"
                  aria-label="Visitor Information"
                >
                  <div className="visitor-box-title-row">
                    <Info size={18} />
                    <h2>Visitor Information</h2>
                  </div>

                  <dl className="visitor-info-grid">
                    {visitorInfo.timings && (
                      <div className="visitor-info-cell">
                        <dt>
                          <Clock size={14} aria-hidden="true" />
                          <span>Opening Hours</span>
                        </dt>
                        <dd>{visitorInfo.timings}</dd>
                      </div>
                    )}
                    {visitorInfo.entryFee && (
                      <div className="visitor-info-cell">
                        <dt>
                          <Ticket size={14} aria-hidden="true" />
                          <span>Entry Fee</span>
                        </dt>
                        <dd>{visitorInfo.entryFee}</dd>
                      </div>
                    )}
                    {visitorInfo.bestTime && (
                      <div className="visitor-info-cell">
                        <dt>
                          <Calendar size={14} aria-hidden="true" />
                          <span>Best Time to Visit</span>
                        </dt>
                        <dd>{visitorInfo.bestTime}</dd>
                      </div>
                    )}
                    {visitorInfo.location && (
                      <div className="visitor-info-cell">
                        <dt>
                          <MapPin size={14} aria-hidden="true" />
                          <span>Location</span>
                        </dt>
                        <dd>{visitorInfo.location}</dd>
                      </div>
                    )}
                    {visitorInfo.duration && (
                      <div className="visitor-info-cell">
                        <dt>
                          <Compass size={14} aria-hidden="true" />
                          <span>Visit Duration</span>
                        </dt>
                        <dd>{visitorInfo.duration}</dd>
                      </div>
                    )}
                    {visitorInfo.accessibility && (
                      <div className="visitor-info-cell">
                        <dt>
                          <Accessibility size={14} aria-hidden="true" />
                          <span>Accessibility</span>
                        </dt>
                        <dd>{visitorInfo.accessibility}</dd>
                      </div>
                    )}
                    {visitorInfo.permits && (
                      <div className="visitor-info-cell">
                        <dt>
                          <ShieldCheck size={14} aria-hidden="true" />
                          <span>Permits / Booking</span>
                        </dt>
                        <dd>{visitorInfo.permits}</dd>
                      </div>
                    )}
                  </dl>
                </section>
              )}

              {/* H. How to Reach (+ Google Maps Directions Link with verified coordinates) */}
              {hasHowToReach && (
                <section id="how-to-reach" className="editorial-guide-section how-to-reach-block">
                  <div className="reach-header-row">
                    <h2 className="editorial-section-h2">How to Reach</h2>
                    {mapDirectionsHref && (
                      <a
                        href={mapDirectionsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="directions-link-btn"
                      >
                        <Navigation size={14} aria-hidden="true" />
                        <span>Get Directions</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {reachOptions.length > 0 && (
                    <div className="reach-options-grid">
                      {reachOptions.map((opt, idx) => {
                        const IconComp = opt.icon
                        return (
                          <div key={idx} className="reach-option-card">
                            <div className="reach-icon-circle" aria-hidden="true">
                              <IconComp size={16} />
                            </div>
                            <div className="reach-option-body">
                              <strong>{opt.title}</strong>
                              <p>{opt.text}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </section>
              )}

              {/* I. Travel Tips (Warm Ivory / Soft Sage Checklist) */}
              {tipsList.length > 0 && (
                <section id="travel-tips" className="editorial-tips-panel" aria-label="Travel Tips">
                  <div className="tips-panel-header">
                    <Lightbulb size={18} />
                    <h2>Travel Tips</h2>
                  </div>
                  <ul className="editorial-tips-checklist">
                    {tipsList.map((tip, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="tip-check-icon" aria-hidden="true" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 6. Frequently Asked Questions (Lightweight Accordion) */}
              {faqs.length > 0 && (
                <section id="faqs" className="editorial-faq-section" aria-label="Frequently Asked Questions">
                  <h2 className="editorial-section-h2">Frequently Asked Questions</h2>
                  <div className="editorial-faq-list">
                    {faqs.map((item, fIdx) => {
                      const isOpen = openFaqIdx === fIdx
                      return (
                        <div key={fIdx} className={`editorial-faq-item ${isOpen ? 'is-open' : ''}`}>
                          <button
                            type="button"
                            className="faq-question-btn"
                            onClick={() => setOpenFaqIdx(isOpen ? -1 : fIdx)}
                            aria-expanded={isOpen}
                          >
                            <span>{item.q}</span>
                            <ChevronDown size={17} className="faq-chevron" />
                          </button>
                          {isOpen && (
                            <div className="faq-answer-body">
                              <p>{item.a}</p>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </section>
              )}

              {/* Connected Explore Mangalore Links & Sources */}
              {((Array.isArray(article.relatedPlaces) && article.relatedPlaces.length > 0) ||
                (Array.isArray(article.sources) && article.sources.length > 0)) && (
                <div className="editorial-connections-bar">
                  {Array.isArray(article.relatedPlaces) && article.relatedPlaces.length > 0 && (
                    <div className="connections-group">
                      <span className="connections-heading">Explore Connected Pages:</span>
                      <div className="connections-links">
                        {article.relatedPlaces.map((pl, idx) => (
                          <Link key={idx} to={pl.to} className="connection-pill-link">
                            <MapPin size={13} />
                            <span>{pl.name}</span>
                            <ExternalLink size={12} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {Array.isArray(article.sources) && article.sources.length > 0 && (
                    <div className="sources-footnote">
                      <span>Sources & References: </span>
                      {article.sources.join(' • ')}
                    </div>
                  )}
                </div>
              )}
            </article>

            {/* 5. Right Sidebar (~28%) */}
            <aside className="article-sidebar-column">
              <div className="article-sticky-sidebar">
                {/* Sidebar 1: In This Guide (Dynamic TOC) */}
                {tocItems.length > 0 && (
                  <div className="sidebar-clean-card sidebar-toc-box">
                    <h2 className="sidebar-card-title">
                      <BookOpen size={16} />
                      <span>In This Guide</span>
                    </h2>
                    <nav className="sidebar-toc-nav" aria-label="Table of Contents">
                      {tocItems.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`toc-link-item level-${item.level} ${
                            activeTocId === item.id ? 'active' : ''
                          }`}
                          onClick={(e) => handleTocClick(e, item.id)}
                        >
                          <ChevronRight size={13} aria-hidden="true" />
                          <span>{item.title}</span>
                        </a>
                      ))}
                    </nav>
                  </div>
                )}

                {/* Sidebar 2: Quick Information */}
                {quickRows.length > 0 && (
                  <div className="sidebar-clean-card sidebar-quickinfo-box">
                    <h2 className="sidebar-card-title">
                      <Info size={16} />
                      <span>Quick Information</span>
                    </h2>
                    <dl className="quickinfo-dl">
                      {quickRows.map((row, idx) => {
                        const IconComp = row.icon
                        return (
                          <div key={idx} className="quickinfo-row">
                            <dt>
                              <IconComp size={14} className="qi-icon" aria-hidden="true" />
                              <span>{row.label}</span>
                            </dt>
                            <dd>{row.value}</dd>
                          </div>
                        )
                      })}
                    </dl>
                  </div>
                )}

                {/* Sidebar 3: Local Travel Assistance CTA */}
                <div className="sidebar-assistance-compact">
                  <h3>Need Help Planning Your Trip?</h3>
                  <p>
                    Get local assistance with transportation, sightseeing and personalized travel plans.
                  </p>
                  <Link to="/contact" className="btn-assistance-gold">
                    <span>Talk to an Expert</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>

                {/* Sidebar 4: Nearby Places (Coordinate-Calculated Real Attractions) */}
                {nearbyPlaces.length > 0 && (
                  <div className="sidebar-clean-card sidebar-nearby-box">
                    <h2 className="sidebar-card-title">
                      <MapPin size={16} />
                      <span>Nearby Places to Explore</span>
                    </h2>
                    <div className="nearby-places-list">
                      {nearbyPlaces.map((place, idx) => (
                        <Link key={idx} to={place.to} className="nearby-place-item">
                          {place.image && (
                            <img src={place.image} alt={place.name} className="nearby-place-thumb" loading="lazy" />
                          )}
                          <div className="nearby-place-info">
                            <strong>{place.name}</strong>
                            {place.distance && <span>({place.distance})</span>}
                          </div>
                          <ChevronRight size={15} className="nearby-place-arrow" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>

          {/* 7. Related Travel Guides (3 Compact Horizontal Cards) */}
          {relatedGuides.length > 0 && (
            <section className="related-guides-bottom-sec" aria-label="Related Travel Guides">
              <div className="related-guides-header">
                <h2 className="related-heading-plain">
                  <BookOpen size={18} />
                  <span>Related Travel Guides</span>
                </h2>
                <Link to="/travel-journal/guides" className="related-all-link">
                  <span>View All Guides</span>
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="related-guides-grid">
                {relatedGuides.map((rel) => (
                  <Link
                    key={rel.id || rel.slug}
                    to={`/travel-journal/article/${rel.slug}`}
                    className="related-guide-horizontal-card"
                  >
                    {rel.image && (
                      <div className="related-horiz-thumb">
                        <img src={rel.image} alt={rel.title || rel.name} loading="lazy" />
                      </div>
                    )}
                    <div className="related-horiz-body">
                      <h3 className="related-horiz-title">{rel.title || rel.name}</h3>
                      <span className="related-horiz-cat">
                        {rel.badge || rel.categoryTitle || 'Travel Guide'}
                      </span>
                      <span className="related-horiz-time">
                        <Clock size={12} aria-hidden="true" />
                        <span>{rel.readTime || '6 min read'}</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Comments & Discussion */}
          <section className="article-comments-bottom" id="comments" aria-label="Comments and Discussion">
            <h2 className="comments-title-heading">
              <MessageSquare size={19} />
              <span>Traveller Comments & Tips ({comments.length})</span>
            </h2>

            <form className="comment-compose-form" onSubmit={handleAddComment}>
              <input
                type="text"
                placeholder="Your name (optional)"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                className="comment-name-field"
              />
              <textarea
                rows="3"
                placeholder="Share helpful travel notes, current conditions, or ask a question..."
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
              />
              <div className="comment-form-footer">
                <span>Constructive local notes help fellow visitors plan better.</span>
                <button type="submit" className="btn-submit-comment" disabled={!commentInput.trim()}>
                  <Send size={14} />
                  <span>Post Comment</span>
                </button>
              </div>
            </form>

            {comments.length > 0 && (
              <div className="comments-thread-list">
                {comments.map((c, idx) => (
                  <div key={c.id || idx} className="comment-thread-card">
                    <div className="comment-initials-badge" aria-hidden="true">
                      {getInitials(c.author || c.user || 'TG')}
                    </div>
                    <div className="comment-thread-content">
                      <div className="comment-thread-meta">
                        <strong>{c.author || c.user || 'Traveller Guest'}</strong>
                        <span>{c.timeAgo || c.time || 'Recent'}</span>
                      </div>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
