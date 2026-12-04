// ============================================================
// travelJournalService.js — Local state & persistence service
// Master service for articles, guides, alerts, events, topics & community
// ============================================================

import {
  journalHeroData,
  journalCategories,
  featuredGuidesList,
  travelNewsList,
  travelGuidesList,
  foodDiningList,
  transportGuidesList,
  masterArticlesStore,
  liveAlertsData,
  trendingRankingsData,
  latestFromMangaloreData,
  communityFeedData,
  popularReviewsData,
  upcomingEventsData,
  journalTopicsData
} from '../data/travelJournalData'
import { getEventDateGroup } from '../utils/eventUtils'
import {
  transportHubPillars,
  transportRoadwaysData,
  transportRailwaysData,
  transportAirwaysData,
  transportWaterwaysData
} from '../data/travelTransportData'
import { exploreMangaloreService } from './exploreMangaloreService'

const ARTICLES_STORAGE_KEY = 'mt_journal_articles_v9'
const POSTS_STORAGE_KEY = 'mt_journal_community_posts_v5'
const ALERTS_STORAGE_KEY = 'mt_journal_live_alerts_v6'
const REVIEWS_STORAGE_KEY = 'mt_journal_reviews_v7'
const LIKES_STORAGE_KEY = 'mt_journal_user_likes_v3'
const SAVED_STORAGE_KEY = 'mt_journal_saved_items_v3'
const FOLLOWING_STORAGE_KEY = 'mt_journal_following_v3'
const RECENT_SEARCHES_KEY = 'mt_journal_recent_searches_v3'

const HERO_CONFIG_KEY = 'mt_journal_hero_config_v4'
const EVENTS_STORAGE_KEY = 'mt_journal_events_v7'
const LEGACY_EVENT_IMAGE_ASSETS = {
  'mangaluru-dasara': 'dasara_pristine',
  'kambala-buffalo-races': 'real_kambala',
  'yakshagana-theatre-season': 'interest_culture',
  'bhoota-kola-daiva-aradhane': 'real_kadri_temple',
}
const TRENDING_STORAGE_KEY = 'mt_journal_trending_v4'
const TOPICS_STORAGE_KEY = 'mt_journal_topics_v3'
const TRANSPORT_STORAGE_KEY = 'mt_journal_transport_v1'

function getStored(key, fallback) {
  try {
    const val = localStorage.getItem(key)
    if (val) return JSON.parse(val)
  } catch {}
  return fallback
}

function setStored(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val))
  } catch {}
}

export const travelJournalService = {
  // ── Hero & Navigation ─────────────────────────────────────────
  getHeroData: () => {
    const custom = getStored(HERO_CONFIG_KEY, null)
    const base = {
      ...journalHeroData,
      title: journalHeroData.title || `${journalHeroData.titleLine1 || 'Discover Mangalore'} ${journalHeroData.titleLine2 || 'Through Stories.'}`.trim()
    }
    const merged = custom ? { ...base, ...custom } : base
    if (!merged.title) {
      merged.title = `${merged.titleLine1 || 'Discover Mangalore'} ${merged.titleLine2 || 'Through Stories.'}`.trim()
    }
    return merged
  },
  saveHeroData: (custom) => {
    const current = travelJournalService.getHeroData()
    const updated = { ...current, ...custom }
    if (custom.title) {
      // Split into titleLine1 and titleLine2 if appropriate
      const parts = custom.title.split(' ')
      if (parts.length > 2) {
        updated.titleLine1 = parts.slice(0, 2).join(' ')
        updated.titleLine2 = parts.slice(2).join(' ')
      } else {
        updated.titleLine1 = custom.title
        updated.titleLine2 = ''
      }
    }
    setStored(HERO_CONFIG_KEY, updated)
    return updated
  },
  getCategories: () => journalCategories,
  getCategoryBySlug: (slug) => {
    return journalCategories.find(c => c.slug === slug || c.id === slug) || {
      id: slug || 'all',
      slug: slug || 'all-stories',
      label: 'All Stories',
      icon: 'LayoutGrid',
      desc: 'Browse all curated stories and guides.'
    }
  },

  // ── Featured Guides Carousel ─────────────────────────────────
  getFeaturedGuides: () => {
    const all = travelJournalService.getArticles()
    const featured = all.filter(a => a.category === 'guides' || a.tags?.includes('Guide'))
    return featured.length > 0 ? featured : featuredGuidesList
  },

  // ── Master Articles ──────────────────────────────────────────
  getArticles: (filters = {}) => {
    let list = getStored(ARTICLES_STORAGE_KEY, masterArticlesStore)

    if (!filters.includeDrafts) {
      list = list.filter(a => (a.status || 'published').toLowerCase() !== 'draft')
    }

    if (filters.category && filters.category !== 'all' && filters.category !== 'all-stories') {
      list = list.filter(a => a.category === filters.category || a.categoryTitle?.toLowerCase() === filters.category.toLowerCase())
    }

    if (filters.topic && filters.topic !== 'all') {
      list = list.filter(a => a.topic === filters.topic)
    }

    if (filters.tag && filters.tag !== 'all') {
      list = list.filter(a => a.tags && a.tags.some(t => t.toLowerCase() === filters.tag.toLowerCase()))
    }

    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim()
      list = list.filter(a =>
        a.title.toLowerCase().includes(q) ||
        (a.subtitle && a.subtitle.toLowerCase().includes(q)) ||
        (a.summary && a.summary.toLowerCase().includes(q)) ||
        (a.tags && a.tags.some(t => t.toLowerCase().includes(q)))
      )
    }

    if (filters.sort === 'popular') {
      list = [...list].sort((a, b) => (parseInt(b.views) || 0) - (parseInt(a.views) || 0))
    } else if (filters.sort === 'likes') {
      list = [...list].sort((a, b) => (b.likes || 0) - (a.likes || 0))
    } else {
      // default: latest
      list = [...list]
    }

    return list
  },

  getNewsArticles: (filters = {}) => {
    let list = travelJournalService.getArticles({ category: 'news' })
    if (filters.chip && filters.chip !== 'all') {
      const c = filters.chip.toLowerCase()
      list = list.filter(item => {
        const sub = (item.subCategory || '').toLowerCase()
        const badge = (item.badge || '').toLowerCase()
        const tags = (item.tags || []).map(t => t.toLowerCase())
        if (c === 'tourism') return sub.includes('tourism') || tags.includes('tourism') || badge.includes('tourism')
        if (c === 'transport') return sub.includes('transport') || tags.includes('transport') || badge.includes('transport')
        if (c === 'airport') return sub.includes('airport') || tags.includes('aviation') || badge.includes('airport')
        if (c === 'railway') return sub.includes('rail') || tags.includes('railway') || badge.includes('railway')
        if (c === 'govt') return sub.includes('govt') || tags.includes('infrastructure') || tags.includes('notice') || badge.includes('govt')
        return sub.includes(c) || tags.includes(c) || badge.includes(c)
      })
    }
    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim()
      list = list.filter(item =>
        item.title.toLowerCase().includes(q) ||
        (item.summary && item.summary.toLowerCase().includes(q)) ||
        (item.source && item.source.toLowerCase().includes(q)) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(q)))
      )
    }
    return list
  },

  getGuidesArticles: (filters = {}) => {
    let list = travelJournalService.getArticles({ category: 'guides' })
    if (filters.chip && filters.chip !== 'all') {
      const c = filters.chip.toLowerCase()
      list = list.filter(item => {
        const catTitle = (item.categoryTitle || '').toLowerCase()
        const sub = (item.subCategory || '').toLowerCase()
        const tags = (item.tags || []).map(t => t.toLowerCase())
        if (c === 'beaches') return catTitle.includes('beach') || sub.includes('beach') || tags.includes('beaches')
        if (c === 'waterfalls') return catTitle.includes('waterfall') || sub.includes('waterfall') || tags.includes('waterfalls')
        if (c === 'hills') return catTitle.includes('trek') || catTitle.includes('hill') || sub.includes('trek') || tags.includes('trekking') || tags.includes('hills')
        if (c === 'temples') return catTitle.includes('temple') || catTitle.includes('pilgrim') || sub.includes('temple') || tags.includes('temples')
        if (c === 'heritage') return catTitle.includes('heritage') || catTitle.includes('culture') || sub.includes('heritage') || tags.includes('heritage')
        return catTitle.includes(c) || sub.includes(c) || tags.includes(c)
      })
    }
    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim()
      list = list.filter(item =>
        item.title.toLowerCase().includes(q) ||
        (item.summary && item.summary.toLowerCase().includes(q)) ||
        (item.taluk && item.taluk.toLowerCase().includes(q)) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(q)))
      )
    }
    return list
  },

  getFoodStories: (filters = {}) => {
    let list = travelJournalService.getArticles({ category: 'food' })
    if (filters.chip && filters.chip !== 'all') {
      const c = filters.chip.toLowerCase()
      list = list.filter(item => {
        const catTag = (item.categoryTag || '').toLowerCase()
        const sub = (item.subCategory || '').toLowerCase()
        const tags = (item.tags || []).map(t => t.toLowerCase())
        if (c === 'seafood') return catTag.includes('seafood') || sub.includes('seafood') || tags.includes('seafood')
        if (c === 'traditional') return catTag.includes('traditional') || sub.includes('traditional') || tags.includes('traditional')
        if (c === 'snacks') return catTag.includes('snack') || sub.includes('snack') || tags.includes('snacks') || tags.includes('breakfast')
        if (c === 'sweets') return catTag.includes('sweet') || catTag.includes('dessert') || sub.includes('sweet') || tags.includes('dessert')
        return catTag.includes(c) || sub.includes(c) || tags.includes(c)
      })
    }
    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim()
      list = list.filter(item =>
        (item.title || item.name || '').toLowerCase().includes(q) ||
        (item.summary && item.summary.toLowerCase().includes(q)) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(q)))
      )
    }
    return list
  },

  getTransportGuides: (filters = {}) => {
    let list = travelJournalService.getArticles({ category: 'transport' })
    if (filters.chip && filters.chip !== 'all') {
      const c = filters.chip.toLowerCase()
      list = list.filter(item => {
        const mode = (item.mode || '').toLowerCase()
        const sub = (item.subCategory || '').toLowerCase()
        const tags = (item.tags || []).map(t => t.toLowerCase())
        if (c === 'airport') return mode.includes('airport') || sub.includes('flight') || tags.includes('airport')
        if (c === 'railway') return mode.includes('rail') || mode.includes('train') || tags.includes('railway')
        if (c === 'bus') return mode.includes('bus') || sub.includes('bus') || tags.includes('ksrtc') || tags.includes('bus')
        if (c === 'road') return mode.includes('road') || mode.includes('highway') || tags.includes('road')
        if (c === 'cab') return mode.includes('cab') || mode.includes('taxi') || mode.includes('auto') || tags.includes('cab')
        return mode.includes(c) || sub.includes(c) || tags.includes(c)
      })
    }
    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim()
      list = list.filter(item =>
        item.title.toLowerCase().includes(q) ||
        (item.summary && item.summary.toLowerCase().includes(q)) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(q)))
      )
    }
    return list
  },

  getArticleBySlug: (slug, options = {}) => {
    const cleanSlug = String(slug || '').trim().toLowerCase()
    if (!cleanSlug) return null
    const all = travelJournalService.getArticles({ includeDrafts: Boolean(options.includeDrafts) })
    const exact = all.find(
      a => (a.slug && a.slug.toLowerCase() === cleanSlug) || (a.id && String(a.id).toLowerCase() === cleanSlug)
    )
    if (exact) return exact
    // Also check all articles including drafts if previewing via direct link? Keep published strictly if !includeDrafts
    return null
  },

  getRelatedGuides: (article, limit = 4) => {
    if (!article) return []
    const all = travelJournalService.getArticles()
    const currentId = article.id || article.slug
    const candidates = all.filter(a => a.id !== currentId && a.slug !== article.slug)

    // 1. Honor explicit relatedGuideSlugs configured in data or Admin editor first
    const picked = []
    if (Array.isArray(article.relatedGuideSlugs) && article.relatedGuideSlugs.length > 0) {
      article.relatedGuideSlugs.forEach((relSlug) => {
        const match = candidates.find(c => c.slug === relSlug || c.id === relSlug)
        if (match && !picked.some(p => p.slug === match.slug)) {
          picked.push(match)
        }
      })
    }

    if (picked.length >= limit) return picked.slice(0, limit)

    // 2. Score remaining by actual topic/category/tag overlap (preferring guides over generic news)
    const artTags = (article.tags || []).map(t => t.toLowerCase())
    const artSub = (article.subCategory || '').toLowerCase()
    const artCatTitle = (article.categoryTitle || '').toLowerCase()

    const scored = candidates
      .filter(c => !picked.some(p => p.slug === c.slug))
      .map((cand) => {
        let score = 0
        if (cand.category === article.category) score += 2
        if (cand.category === 'guides') score += 2
        if (artSub && (cand.subCategory || '').toLowerCase() === artSub) score += 5
        if (artCatTitle && (cand.categoryTitle || '').toLowerCase() === artCatTitle) score += 4
        const candTags = (cand.tags || []).map(t => t.toLowerCase())
        candTags.forEach((t) => {
          if (artTags.includes(t)) score += 3
        })
        return { cand, score }
      })
      .filter(entry => entry.score > 2)
      .sort((a, b) => b.score - a.score)
      .map(entry => entry.cand)

    return [...picked, ...scored].slice(0, limit)
  },

  getNearbyPlaces: (article, limit = 3) => {
    if (!article) return []

    // Honor explicit Admin-curated nearbyPlaces if populated
    if (Array.isArray(article.nearbyPlaces) && article.nearbyPlaces.length > 0) {
      return article.nearbyPlaces.slice(0, limit)
    }

    const coords = article.coordinates
    if (!coords || typeof coords.lat !== 'number' || typeof coords.lng !== 'number') {
      return []
    }

    const toRad = (deg) => (deg * Math.PI) / 180
    const calcKm = (c1, c2) => {
      const R = 6371
      const dLat = toRad(c2.lat - c1.lat)
      const dLng = toRad(c2.lng - c1.lng)
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(c1.lat)) * Math.cos(toRad(c2.lat)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    }

    const articleTitleLower = (article.title || article.name || '').toLowerCase()
    const allowedAttractionCategories = new Set([
      'beaches',
      'temples',
      'churches',
      'mosques',
      'nature-wildlife',
      'places-to-visit',
      'parks-gardens',
      'heritage-historic',
      'culture-and-heritage',
      'hidden-gems',
      'photography-spots',
      'hills-trekking',
      'waterfalls',
      'religious-places',
      'pilgrimage-destinations'
    ])

    const listings = exploreMangaloreService
      .getListings()
      .filter((l) => {
        if (l.published === false || l.isPublished === false) return false
        if (!l.image) return false
        if (/airport|hospital|college|university|institute|bank|terminal|school/i.test(l.name || '')) return false
        const allCats = [
          l.primaryCategory,
          l.category,
          ...(Array.isArray(l.secondaryCategories) ? l.secondaryCategories : []),
          ...(Array.isArray(l.categories) ? l.categories : [])
        ]
          .filter(Boolean)
          .map((c) => String(c).toLowerCase())
        return allCats.some((c) => allowedAttractionCategories.has(c))
      })

    return listings
      .filter((l) => l.coordinates && typeof l.coordinates.lat === 'number' && typeof l.coordinates.lng === 'number')
      .map((l) => {
        const km = calcKm(coords, l.coordinates)
        return { listing: l, km }
      })
      // Avoid matching exact same landmark (< 0.4 km or matching title word overlap)
      .filter(({ listing, km }) => {
        const lName = (listing.name || '').toLowerCase()
        if (km < 0.4) return false
        if (lName && articleTitleLower.includes(lName.split(' ')[0]) && km < 2) return false
        return true
      })
      .sort((a, b) => a.km - b.km)
      .slice(0, limit)
      .map(({ listing, km }) => ({
        name: listing.name,
        image: listing.image,
        distance: `${Math.max(1, Math.round(km))} km`,
        to: `/explore-mangalore/place/${listing.slug}`
      }))
  },

  toggleLikeArticle: (articleId) => {
    const articles = travelJournalService.getArticles({ includeDrafts: true })
    const likedSet = new Set(getStored(LIKES_STORAGE_KEY, []))
    const isLiked = likedSet.has(articleId)

    if (isLiked) {
      likedSet.delete(articleId)
    } else {
      likedSet.add(articleId)
    }
    setStored(LIKES_STORAGE_KEY, Array.from(likedSet))

    const updated = articles.map(a => {
      if (a.id === articleId || a.slug === articleId) {
        return {
          ...a,
          isLiked: !isLiked,
          likes: !isLiked ? (a.likes || 0) + 1 : Math.max(0, (a.likes || 1) - 1)
        }
      }
      return a
    })
    setStored(ARTICLES_STORAGE_KEY, updated)
    return !isLiked
  },

  toggleBookmarkArticle: (articleId) => {
    const articles = travelJournalService.getArticles({ includeDrafts: true })
    const savedSet = new Set(getStored(SAVED_STORAGE_KEY, []))
    const isSaved = savedSet.has(articleId)

    if (isSaved) {
      savedSet.delete(articleId)
    } else {
      savedSet.add(articleId)
    }
    setStored(SAVED_STORAGE_KEY, Array.from(savedSet))

    const updated = articles.map(a => {
      if (a.id === articleId || a.slug === articleId) {
        return { ...a, isSaved: !isSaved }
      }
      return a
    })
    setStored(ARTICLES_STORAGE_KEY, updated)
    return !isSaved
  },

  addArticleComment: (articleId, commentText, userName = 'Travel Guest') => {
    const articles = travelJournalService.getArticles({ includeDrafts: true })
    const updated = articles.map(a => {
      if (a.id === articleId || a.slug === articleId) {
        const newC = {
          id: `comment-${Date.now()}`,
          author: userName,
          text: commentText,
          timeAgo: 'Just now',
          avatar: null
        }
        return {
          ...a,
          comments: [newC, ...(a.comments || [])]
        }
      }
      return a
    })
    setStored(ARTICLES_STORAGE_KEY, updated)
    return updated.find(a => a.id === articleId || a.slug === articleId)
  },

  // ── Trending Rankings ────────────────────────────────────────
  getTrendingRankings: () => {
    return getStored(TRENDING_STORAGE_KEY, trendingRankingsData)
  },
  saveTrendingRankings: (data) => {
    setStored(TRENDING_STORAGE_KEY, data)
    return data
  },

  // ── Latest from Mangalore Feed ───────────────────────────────
  getLatestFromMangalore: (tab = 'latest') => {
    const all = travelJournalService.getArticles()
    if (tab === 'popular') {
      return [...all].sort((a, b) => (parseInt(b.views) || b.likes || 0) - (parseInt(a.views) || a.likes || 0)).slice(0, 4)
    }
    if (tab === 'following') {
      const followingList = getStored(FOLLOWING_STORAGE_KEY, [])
      if (!followingList || followingList.length === 0) {
        return []
      }
      return all.filter(a => {
        const authorName = typeof a.author === 'object' && a.author ? a.author.name : a.author
        return followingList.includes(authorName)
      }).slice(0, 4)
    }
    return all.slice(0, 4)
  },

  // ── Verified Travel Updates & Alerts ─────────────────────────
  getLiveAlerts: (filters = {}) => {
    let list = getStored(ALERTS_STORAGE_KEY, liveAlertsData)

    const nowTs = Date.now()
    const isNotExpired = (a) => {
      const st = (a.status || '').toLowerCase()
      if (st === 'expired' || st === 'archived') return false
      if (a.isActive === false) return false
      if (a.expiresAt) {
        const exp = Date.parse(a.expiresAt)
        if (!Number.isNaN(exp) && exp < nowTs) return false
      }
      return true
    }

    if (!filters.includeExpired && (!filters.status || filters.status.toLowerCase() !== 'expired')) {
      list = list.filter(isNotExpired)
    }

    if (filters.chip && filters.chip !== 'all') {
      const c = filters.chip.toLowerCase()
      list = list.filter(a => {
        const cat = (a.category || '').toLowerCase()
        const type = (a.alertType || a.type || '').toLowerCase()
        const sev = (a.severity || '').toLowerCase()
        if (c === 'weather') return cat.includes('weather') || type.includes('weather') || sev.includes('weather')
        if (c === 'safety') return cat.includes('safety') || cat.includes('beach') || type.includes('safety') || sev.includes('safety')
        if (c === 'trekking') return cat.includes('trek') || type.includes('trek')
        if (c === 'roads') return cat.includes('road') || cat.includes('traffic') || type.includes('road')
        if (c === 'transport') return cat.includes('transit') || cat.includes('transport') || type.includes('bus')
        return cat.includes(c) || type.includes(c) || sev.includes(c)
      })
    }

    if (filters.status && filters.status !== 'all') {
      list = list.filter(a => a.status && a.status.toLowerCase() === filters.status.toLowerCase())
    }

    if (filters.category && filters.category !== 'all') {
      list = list.filter(a => a.category && a.category.toLowerCase() === filters.category.toLowerCase())
    }

    if (filters.location && filters.location !== 'all') {
      list = list.filter(a => a.location && a.location.toLowerCase().includes(filters.location.toLowerCase()))
    }

    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim()
      list = list.filter(a =>
        (a.title && a.title.toLowerCase().includes(q)) ||
        (a.description && a.description.toLowerCase().includes(q)) ||
        (a.recommendedAction && a.recommendedAction.toLowerCase().includes(q)) ||
        (a.location && a.location.toLowerCase().includes(q)) ||
        (a.officialSource && a.officialSource.toLowerCase().includes(q)) ||
        (a.source && a.source.toLowerCase().includes(q))
      )
    }

    return list
  },

  getAlertById: (id) => {
    const list = travelJournalService.getLiveAlerts({ includeExpired: true })
    return list.find(a => a.id === id) || list[0]
  },

  toggleLikeAlert: (alertId) => {
    const alerts = travelJournalService.getLiveAlerts({ includeExpired: true })
    const updated = alerts.map(a => {
      if (a.id === alertId) {
        const isLiked = !a.isLiked
        return {
          ...a,
          isLiked,
          likes: isLiked ? (a.likes || 0) + 1 : Math.max(0, (a.likes || 1) - 1)
        }
      }
      return a
    })
    setStored(ALERTS_STORAGE_KEY, updated)
    return updated.filter(a => (a.status || '').toLowerCase() !== 'expired' && a.isActive !== false)
  },

  // ── Community Posts ──────────────────────────────────────────
  getPosts: (filterType = 'all', sortTab = 'latest', options = {}) => {
    let posts = getStored(POSTS_STORAGE_KEY, communityFeedData)

    if (!options.includePending) {
      posts = posts.filter(p => (p.status || 'approved').toLowerCase() === 'approved')
    }

    if (filterType && filterType !== 'all') {
      posts = posts.filter(p => (p.postType || 'story').toLowerCase() === filterType.toLowerCase() || p.category?.toLowerCase() === filterType.toLowerCase())
    }

    if (sortTab === 'popular') {
      posts = [...posts].sort((a, b) => (b.likes || 0) - (a.likes || 0))
    } else if (sortTab === 'following') {
      const followingList = getStored(FOLLOWING_STORAGE_KEY, [])
      posts = posts.filter(p => followingList.includes(p.author?.name) || p.isFollowing)
    }

    return posts
  },

  getPostById: (idOrSlug) => {
    const posts = travelJournalService.getPosts('all', 'latest', { includePending: true })
    return posts.find(p => p.id === idOrSlug || p.slug === idOrSlug) || posts[0]
  },

  addPost: (postData) => {
    const posts = getStored(POSTS_STORAGE_KEY, communityFeedData)
    const slug = (postData.title || postData.caption || 'community-post')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 50) + `-${Date.now().toString().slice(-4)}`

    const newPost = {
      id: `post-${Date.now()}`,
      slug,
      postType: postData.postType || 'story',
      author: {
        name: postData.authorName || 'Coastal Guest',
        avatar: postData.avatar || null,
        role: postData.authorRole || 'Community Contributor',
        verified: false,
      },
      timeAgo: 'Submitted',
      timestamp: new Date().toISOString(),
      location: postData.location || 'Mangalore',
      category: postData.category || 'Travel Story',
      title: postData.title || '',
      caption: postData.caption || postData.description || '',
      image: postData.image || null,
      photoLabel: postData.image ? 'Community Submitted Photo (Unverified)' : null,
      rating: postData.rating || null,
      source: postData.source || null,
      likes: 0,
      isLiked: false,
      commentsCount: 0,
      shares: 0,
      isSaved: false,
      isFollowing: false,
      comments: [],
      status: postData.isAdmin ? 'approved' : 'pending'
    }

    const updated = [newPost, ...posts]
    setStored(POSTS_STORAGE_KEY, updated)
    return newPost
  },

  toggleLikePost: (postId) => {
    const posts = travelJournalService.getPosts('all', 'latest', { includePending: true })
    const updated = posts.map((p) => {
      if (p.id === postId || p.slug === postId) {
        const isLiked = !p.isLiked
        return {
          ...p,
          isLiked,
          likes: isLiked ? p.likes + 1 : Math.max(0, p.likes - 1),
        }
      }
      return p
    })
    setStored(POSTS_STORAGE_KEY, updated)
    return updated.filter(p => (p.status || 'approved').toLowerCase() === 'approved')
  },

  toggleBookmarkPost: (postId) => {
    const posts = travelJournalService.getPosts('all', 'latest', { includePending: true })
    const updated = posts.map((p) => {
      if (p.id === postId || p.slug === postId) {
        return { ...p, isSaved: !p.isSaved }
      }
      return p
    })
    setStored(POSTS_STORAGE_KEY, updated)
    return updated.filter(p => (p.status || 'approved').toLowerCase() === 'approved')
  },

  addComment: (postId, commentText, userName = 'Travel Guest') => {
    const posts = travelJournalService.getPosts('all', 'latest', { includePending: true })
    const updated = posts.map((p) => {
      if (p.id === postId || p.slug === postId) {
        const newC = {
          id: `c-${Date.now()}`,
          user: userName,
          text: commentText,
          time: 'Just now',
        }
        return {
          ...p,
          commentsCount: (p.commentsCount || 0) + 1,
          comments: [newC, ...(p.comments || [])],
        }
      }
      return p
    })
    setStored(POSTS_STORAGE_KEY, updated)
    return updated.filter(p => (p.status || 'approved').toLowerCase() === 'approved')
  },

  toggleFollowAuthor: (authorName) => {
    const stored = getStored(FOLLOWING_STORAGE_KEY, [])
    const exists = stored.includes(authorName)
    const next = exists ? stored.filter((n) => n !== authorName) : [...stored, authorName]
    setStored(FOLLOWING_STORAGE_KEY, next)
    return !exists
  },

  isFollowingAuthor: (authorName) => {
    const stored = getStored(FOLLOWING_STORAGE_KEY, [])
    return stored.includes(authorName)
  },

  // ── Genuine Moderated Traveller Reviews ──────────────────────
  getReviews: (filters = {}) => {
    let list = getStored(REVIEWS_STORAGE_KEY, popularReviewsData)

    if (!filters.includePending) {
      list = list.filter(r => (r.status || 'pending').toLowerCase() === 'approved')
    }

    if (filters.chip && filters.chip !== 'all') {
      const c = filters.chip.toLowerCase()
      list = list.filter(r => {
        const cat = (r.category || '').toLowerCase()
        const tags = (r.tags || []).map(t => t.toLowerCase())
        if (c === 'destinations') return cat.includes('beach') || cat.includes('waterfall') || cat.includes('destination') || tags.includes('destination')
        if (c === 'hotels') return cat.includes('hotel') || cat.includes('stay') || cat.includes('resort') || tags.includes('hotel')
        if (c === 'restaurants') return cat.includes('restaurant') || cat.includes('food') || cat.includes('cafe') || tags.includes('restaurant')
        if (c === 'activities') return cat.includes('activity') || cat.includes('watersport') || cat.includes('kayak') || tags.includes('activity')
        return cat.includes(c) || tags.includes(c)
      })
    }

    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim()
      list = list.filter(r =>
        (r.placeName && r.placeName.toLowerCase().includes(q)) ||
        (r.quote && r.quote.toLowerCase().includes(q)) ||
        (r.reviewText && r.reviewText.toLowerCase().includes(q)) ||
        (r.comment && r.comment.toLowerCase().includes(q)) ||
        (r.location && r.location.toLowerCase().includes(q)) ||
        (r.author && (typeof r.author === 'string' ? r.author.toLowerCase().includes(q) : r.author.name?.toLowerCase().includes(q)))
      )
    }

    return list
  },

  addReview: (reviewData) => {
    const reviews = getStored(REVIEWS_STORAGE_KEY, popularReviewsData)
    const newRev = {
      id: `rev-${Date.now()}`,
      placeName: reviewData.placeName,
      placeSlug: reviewData.placeSlug || 'places-to-visit',
      location: reviewData.location || 'Mangalore',
      category: reviewData.category || 'Destination',
      rating: Number(reviewData.rating) || 5,
      reviewsCount: 1,
      author: reviewData.authorName || 'Traveller',
      timeAgo: 'Submitted',
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      comment: reviewData.comment,
      image: reviewData.image || null,
      helpfulVotes: 0,
      isHelpful: false,
      status: reviewData.isAdmin ? 'approved' : 'pending',
      isVerified: false,
      verificationProcess: reviewData.isAdmin ? 'moderated' : 'pending_review',
    }
    const updated = [newRev, ...reviews]
    setStored(REVIEWS_STORAGE_KEY, updated)
    return newRev
  },

  toggleHelpfulReview: (reviewId) => {
    const reviews = travelJournalService.getReviews({ includePending: true })
    const updated = reviews.map(r => {
      if (r.id === reviewId) {
        const isHelpful = !r.isHelpful
        return {
          ...r,
          isHelpful,
          helpfulVotes: isHelpful ? r.helpfulVotes + 1 : Math.max(0, r.helpfulVotes - 1)
        }
      }
      return r
    })
    setStored(REVIEWS_STORAGE_KEY, updated)
    return updated.filter(r => (r.status || 'pending').toLowerCase() === 'approved')
  },

  // ── Upcoming Events & Festivals ──────────────────────────────
  getEvents: (filters = {}) => {
    const storedEvents = getStored(EVENTS_STORAGE_KEY, null)
    let list = Array.isArray(storedEvents)
      ? storedEvents.map((storedEvent) => {
          const defaults = upcomingEventsData.find((event) =>
            event.id === storedEvent.id || event.slug === storedEvent.slug
          )
          const merged = { ...(defaults || {}), ...storedEvent }
          if (!merged.title?.trim()) {
            merged.title = defaults?.title || merged.name ||
              (merged.slug || merged.id || '').replace(/[-_]+/g, ' ')
          }
          const legacyImageAsset = LEGACY_EVENT_IMAGE_ASSETS[storedEvent.id]
          const isLegacyDefaultImage = legacyImageAsset &&
            (storedEvent.image || '').toLowerCase().includes(legacyImageAsset)
          if (isLegacyDefaultImage) {
            merged.image = defaults?.image || ''
            merged.imageMeta = defaults?.imageMeta || null
          } else if (!storedEvent.imageMeta) {
            merged.imageMeta = storedEvent.image && storedEvent.image === defaults?.image
              ? defaults.imageMeta || null
              : null
          }
          if (!storedEvent.dateStatus) {
            merged.dateStatus = storedEvent.startDate ? 'confirmed' : 'awaiting'
          }
          return merged
        })
      : [...upcomingEventsData]

    if (!filters.includeDrafts) {
      list = list.filter((event) => event.status !== 'draft')
    }

    if (filters.chip && filters.chip !== 'all') {
      const c = filters.chip.toLowerCase()
      list = list.filter(e => {
        const cat = (e.category || '').toLowerCase()
        const title = (e.title || '').toLowerCase()
        const tags = (e.tags || []).map(t => t.toLowerCase())
        if (c === 'kambala') return cat.includes('kambala') || title.includes('kambala') || tags.includes('kambala')
        if (c === 'temples') return cat.includes('temple') || title.includes('temple') || tags.includes('temple')
        if (c === 'culture') return cat.includes('cultural') || cat.includes('tradition') || tags.includes('culture')
        if (c === 'upcoming') return getEventDateGroup(e) === 'upcoming'
        if (c === 'ongoing') return getEventDateGroup(e) === 'ongoing'
        if (c === 'past') return getEventDateGroup(e) === 'past'
        if (c === 'seasonal') return getEventDateGroup(e) === 'seasonal'
        return cat.includes(c) || tags.includes(c)
      })
    }

    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim()
      list = list.filter(e =>
        (e.title && e.title.toLowerCase().includes(q)) ||
        (e.description && e.description.toLowerCase().includes(q)) ||
        (e.location && e.location.toLowerCase().includes(q)) ||
        (e.season && e.season.toLowerCase().includes(q))
      )
    }

    return list
  },

  getEventBySlug: (slug) => {
    const list = travelJournalService.getEvents()
    return list.find(e => e.slug === slug || e.id === slug)
  },

  adminSaveEvent: (eventObj) => {
    const events = travelJournalService.getEvents({ includeDrafts: true })
    const idx = events.findIndex(e => e.id === eventObj.id || e.slug === eventObj.slug)
    let updated
    if (idx >= 0) {
      updated = [...events]
      updated[idx] = { ...events[idx], ...eventObj }
    } else {
      updated = [{ status: 'published', ...eventObj }, ...events]
    }
    setStored(EVENTS_STORAGE_KEY, updated)
    return updated
  },

  adminDeleteEvent: (id) => {
    const events = travelJournalService.getEvents({ includeDrafts: true })
    const updated = events.filter(e => e.id !== id && e.slug !== id)
    setStored(EVENTS_STORAGE_KEY, updated)
    return updated
  },

  // ── 10 Explore Topics ────────────────────────────────────────
  getTopics: (includeHidden = false) => {
    const stored = getStored(TOPICS_STORAGE_KEY, journalTopicsData)
    const list = Array.isArray(stored) && stored.length > 0 ? stored : journalTopicsData
    const filtered = includeHidden ? list : list.filter(t => t.visible !== false)
    return [...filtered]
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
      .map(t => ({
        ...t,
        count: travelJournalService.getArticlesByTopicSlug(t.slug).length,
      }))
  },

  getTopicBySlug: (slug) => {
    const topics = travelJournalService.getTopics(true)
    return topics.find(t => t.slug === slug || t.id === slug) || topics[0]
  },

  getArticlesByTopicSlug: (topicSlug) => {
    if (!topicSlug) return []
    const slug = topicSlug.toLowerCase().trim()
    const allArticles = travelJournalService.getArticles().filter(a => a.status !== 'draft' && a.published !== false)

    const TOPIC_KEYWORDS = {
      'beaches': ['beach', 'panambur', 'tannirbhavi', 'someshwar', 'sasihithlu', 'surathkal', 'kapu', 'malpe', 'ullal', 'blue-flag'],
      'hill-stations': ['kudremukh', 'charmadi', 'madikeri', 'coorg', 'chikmagalur', 'agumbe'],
      'trekking': ['trek', 'kudremukh', 'gadaikallu', 'jamalabad', 'bandaje', 'netravati', 'kumara parvatha'],
      'waterfalls': ['waterfall', 'falls', 'ermayi', 'bandaje', 'didupe', 'abbey'],
      'nature-wildlife': ['pilikula', 'aviary', 'wildlife', 'biodiversity', 'ecotourism', 'forest', 'nature', 'sanctuary'],
      'pilgrimage': ['dharmasthala', 'kukke', 'subrahmanya', 'kateel', 'kudroli', 'kadri', 'mangaladevi', 'pilgrimage', 'temple'],
      'food-dining': ['food', 'dining', 'neer dosa', 'kori gassi', 'ghee roast', 'mangalore buns', 'goli baje', 'machali', 'seafood', 'cuisine', 'gadbad', 'breakfast'],
      'events': ['dasara', 'kambala', 'yakshagana', 'festival', 'utsav', 'event', 'deepotsava', 'karavali'],
      'transport': ['airport', 'ksrtc', 'bus', 'railway', 'mangaluru central', 'junction', 'highway', 'shiradi', 'nh-66', 'cruise', 'ferry', 'transport'],
      'photography': ['photography', 'sunset', 'lighthouse', 'viewpoint', 'scenic', 'photo'],
      'nearby-places': ['udupi', 'malpe', 'bekal', 'coorg', 'madikeri', 'murudeshwar', 'gokarna', 'chikmagalur'],
      'culture-heritage': ['tulunadu', 'yakshagana', 'daivaradhane', 'bhoota kola', 'kambala', 'heritage', 'basadi', 'sultan battery', 'aloysius'],
      'family-travel': ['family', 'pilikula', 'panambur', 'park', 'museum', 'science centre'],
      'hidden-gems': ['gadaikallu', 'ermayi', 'sasihithlu', 'nellitheertha', 'hidden', 'offbeat', 'kapu'],
      'monsoon-travel': ['monsoon', 'rain', 'waterfall', 'shiradi', 'western ghats'],
      'temples': ['temple', 'kudroli', 'kadri', 'mangaladevi', 'dharmasthala', 'kukke', 'kateel', 'karinjeshwara', 'polali'],
      'churches': ['church', 'st. aloysius', 'aloysius', 'milagres', 'rosario', 'cathedral', 'chapel'],
      'surfing-water-sports': ['surf', 'mulki', 'sasihithlu', 'kayak', 'water sports', 'jet ski'],
      'shopping-markets': ['market', 'mall', 'city centre', 'fiza', 'central market', 'bunder', 'shopping', 'spices', 'cashew'],
      'itineraries': ['itinerary', 'itineraries', 'days', 'getaway', 'weekend'],
    }

    const keywords = TOPIC_KEYWORDS[slug] || [slug.replace(/-/g, ' ')]

    return allArticles.filter((a) => {
      if (Array.isArray(a.topics) && a.topics.some(t => t.toLowerCase() === slug)) return true
      if (a.topic && a.topic.toLowerCase() === slug) return true
      if (Array.isArray(a.tags) && a.tags.some(t => t.toLowerCase() === slug || t.toLowerCase().replace(/\s+/g, '-') === slug)) return true

      // Strict keyword matching against title/subCategory/tags (never cross-contaminate transport news into hill-stations)
      const haystack = [
        a.title || '',
        a.subCategory || '',
        a.categoryTitle || '',
        ...(Array.isArray(a.tags) ? a.tags : [])
      ].join(' ').toLowerCase()

      return keywords.some((kw) => haystack.includes(kw))
    })
  },

  adminSaveTopic: (topicData) => {
    const list = travelJournalService.getTopics(true)
    const idx = list.findIndex(t => t.id === topicData.id || t.slug === topicData.slug)
    let updated
    if (idx >= 0) {
      updated = list.map((t, i) => (i === idx ? { ...t, ...topicData } : t))
    } else {
      const id = topicData.id || `topic-${Date.now()}`
      const slug = topicData.slug || topicData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
      updated = [...list, { ...topicData, id, slug, visible: true }]
    }
    setStored(TOPICS_STORAGE_KEY, updated)
    return updated
  },

  adminToggleTopicVisibility: (id) => {
    const list = travelJournalService.getTopics(true)
    const updated = list.map(t => (t.id === id ? { ...t, visible: t.visible === false ? true : false } : t))
    setStored(TOPICS_STORAGE_KEY, updated)
    return updated
  },

  // ── Search & Autocomplete with Normalization ─────────────────
  searchAllJournal: (rawQuery, typeFilter = 'all', sortBy = 'relevant') => {
    if (!rawQuery || !rawQuery.trim()) {
      return { results: [], total: 0, counts: { all: 0, guides: 0, news: 0, alerts: 0, posts: 0, events: 0 } }
    }

    // Normalize spellings: Mangalore / Mangaluru / Kudla
    const q = rawQuery.toLowerCase().trim()
      .replace(/\bmangaluru\b/g, 'mangalore')
      .replace(/\bkudla\b/g, 'mangalore')

    const allArticles = travelJournalService.getArticles()
    const allAlerts = travelJournalService.getLiveAlerts()
    const allPosts = travelJournalService.getPosts()
    const allEvents = travelJournalService.getEvents()

    const rawList = []

    // 1. Articles & Guides
    allArticles.forEach(a => {
      const match = (a.title || '').toLowerCase().includes(q) ||
        (a.subtitle || '').toLowerCase().includes(q) ||
        (a.summary || '').toLowerCase().includes(q) ||
        (Array.isArray(a.tags) && a.tags.some(t => (t || '').toLowerCase().includes(q)))

      if (match) {
        const isGuide = a.category === 'guides' || a.tags?.includes('Guide')
        rawList.push({
          id: a.id,
          slug: a.slug,
          type: isGuide ? 'guides' : 'news',
          typeLabel: isGuide ? 'Travel Guide' : 'Travel News',
          title: a.title,
          subtitle: a.subtitle || a.summary,
          image: a.image,
          date: a.date,
          readTime: a.readTime,
          url: `/travel-journal/article/${a.slug}`
        })
      }
    })

    // 2. Live Alerts
    allAlerts.forEach(al => {
      const descText = al.desc || al.description || ''
      const match = (al.title || '').toLowerCase().includes(q) ||
        (al.location || '').toLowerCase().includes(q) ||
        descText.toLowerCase().includes(q)

      if (match) {
        rawList.push({
          id: al.id,
          slug: al.id,
          type: 'alerts',
          typeLabel: 'Travel Alert',
          title: `${al.title || 'Travel Alert'}${al.status ? ` – ${al.status}` : ''}`,
          subtitle: descText,
          image: null,
          date: al.timestamp || al.updatedAt || 'Recent',
          readTime: al.location || 'Dakshina Kannada',
          url: `/travel-journal/live-updates`
        })
      }
    })

    // 3. Community Posts
    allPosts.forEach(p => {
      const match = (p.title || '').toLowerCase().includes(q) ||
        (p.caption || '').toLowerCase().includes(q) ||
        (p.location || '').toLowerCase().includes(q)

      if (match) {
        rawList.push({
          id: p.id,
          slug: p.slug || p.id,
          type: 'posts',
          typeLabel: 'Community Post',
          title: p.title || `Post by ${p.author?.name || 'Traveller'} at ${p.location || 'Mangaluru'}`,
          subtitle: p.caption,
          image: p.image,
          date: p.timeAgo,
          readTime: p.location,
          url: `/travel-journal/community`
        })
      }
    })

    // 4. Events
    allEvents.forEach(ev => {
      const match = (ev.title || '').toLowerCase().includes(q) ||
        (ev.location || '').toLowerCase().includes(q) ||
        (ev.description || '').toLowerCase().includes(q)

      if (match) {
        rawList.push({
          id: ev.id,
          slug: ev.slug,
          type: 'events',
          typeLabel: 'Festival / Event',
          title: ev.title,
          subtitle: ev.description,
          image: ev.image,
          date: ev.dates,
          readTime: ev.location,
          url: `/travel-journal/events/${ev.slug}`
        })
      }
    })

    // Compute category counts
    const counts = {
      all: rawList.length,
      guides: rawList.filter(r => r.type === 'guides').length,
      news: rawList.filter(r => r.type === 'news').length,
      alerts: rawList.filter(r => r.type === 'alerts').length,
      posts: rawList.filter(r => r.type === 'posts').length,
      events: rawList.filter(r => r.type === 'events').length
    }

    // Filter by type
    let filtered = rawList
    if (typeFilter && typeFilter !== 'all') {
      filtered = rawList.filter(r => r.type === typeFilter)
    }

    return {
      results: filtered,
      total: rawList.length,
      counts
    }
  },

  getAutocompleteSuggestions: (rawQuery) => {
    if (!rawQuery || rawQuery.trim().length < 2) return []
    const q = rawQuery.toLowerCase().trim()
      .replace(/\bmangaluru\b/g, 'mangalore')
      .replace(/\bkudla\b/g, 'mangalore')

    const suggestions = []

    // Articles
    const articles = travelJournalService.getArticles()
    articles.forEach(a => {
      if (a.title.toLowerCase().includes(q)) {
        suggestions.push({
          type: 'article',
          categoryGroup: a.category === 'guides' ? 'Travel Guides' : 'Travel News',
          title: a.title,
          subtitle: a.subtitle || a.summary,
          url: `/travel-journal/article/${a.slug}`
        })
      }
    })

    // Topics
    journalTopicsData.forEach(t => {
      if (t.title.toLowerCase().includes(q)) {
        suggestions.push({
          type: 'topic',
          categoryGroup: 'Topics',
          title: `${t.title} in Mangalore`,
          subtitle: t.subtitle,
          url: `/travel-journal/topic/${t.slug}`
        })
      }
    })

    // Events
    upcomingEventsData.forEach(ev => {
      if (ev.title.toLowerCase().includes(q)) {
        suggestions.push({
          type: 'event',
          categoryGroup: 'Events & Festivals',
          title: ev.title,
          subtitle: ev.dates,
          url: `/travel-journal/events/${ev.slug}`
        })
      }
    })

    return suggestions.slice(0, 6)
  },

  getRecentSearches: () => {
    return getStored(RECENT_SEARCHES_KEY, ['Kudremukh Trek', 'Panambur Beach', 'Mangalore Dasara', 'City Bus Update'])
  },

  saveRecentSearch: (query) => {
    if (!query || !query.trim()) return
    const recents = travelJournalService.getRecentSearches()
    const filtered = [query.trim(), ...recents.filter(r => r.toLowerCase() !== query.toLowerCase().trim())].slice(0, 6)
    setStored(RECENT_SEARCHES_KEY, filtered)
  },

  clearRecentSearches: () => {
    setStored(RECENT_SEARCHES_KEY, [])
  },

  // ── Admin Content Management ─────────────────────────────────
  adminSaveArticle: (articleData) => {
    const list = travelJournalService.getArticles({ includeDrafts: true })
    const id = articleData.id || `article-${Date.now()}`
    const slug = (articleData.slug || articleData.title || 'guide')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')

    const newArticle = {
      status: 'published',
      ...articleData,
      id,
      slug,
      date: articleData.date || 'Jun 15, 2025',
      updatedDate: articleData.updatedDate || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      readTime: articleData.readTime || '5 min read',
      views: articleData.views || '1.2K',
      likes: articleData.likes || 0
    }

    const exists = list.some(a => a.id === id)
    const updated = exists ? list.map(a => a.id === id ? newArticle : a) : [newArticle, ...list]
    setStored(ARTICLES_STORAGE_KEY, updated)
    return newArticle
  },

  adminDeleteArticle: (id) => {
    const list = travelJournalService.getArticles({ includeDrafts: true })
    const updated = list.filter(a => a.id !== id && a.slug !== id)
    setStored(ARTICLES_STORAGE_KEY, updated)
    return true
  },

  adminSaveAlert: (alertData) => {
    const list = travelJournalService.getLiveAlerts({ includeExpired: true })
    const id = alertData.id || `alert-${Date.now()}`
    const newAlert = {
      ...alertData,
      id,
      verified: alertData.verified !== false,
      lastVerifiedAt: alertData.lastVerifiedAt || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    }
    const exists = list.some(a => a.id === id)
    const updated = exists ? list.map(a => a.id === id ? newAlert : a) : [newAlert, ...list]
    setStored(ALERTS_STORAGE_KEY, updated)
    return newAlert
  },

  adminDeleteAlert: (id) => {
    const list = travelJournalService.getLiveAlerts({ includeExpired: true })
    const updated = list.filter(a => a.id !== id)
    setStored(ALERTS_STORAGE_KEY, updated)
    return true
  },

  adminModeratePost: (id, status = 'approved', verified = false) => {
    const list = travelJournalService.getPosts('all', 'latest', { includePending: true })
    const updated = list.map(p => (
      p.id === id
        ? {
            ...p,
            status,
            author: p.author ? { ...p.author, verified: Boolean(verified) } : p.author,
            photoLabel: p.image ? (verified ? 'Admin Verified Community Photo' : 'Community Submitted Photo (Unverified)') : null
          }
        : p
    ))
    setStored(POSTS_STORAGE_KEY, updated)
    return updated
  },

  adminDeletePost: (id) => {
    const list = travelJournalService.getPosts('all', 'latest', { includePending: true })
    const updated = list.filter(p => p.id !== id)
    setStored(POSTS_STORAGE_KEY, updated)
    return updated
  },

  adminModerateReview: (id, status = 'approved', verified = false) => {
    const list = travelJournalService.getReviews({ includePending: true })
    const updated = list.map(r => (
      r.id === id
        ? {
            ...r,
            status,
            isVerified: Boolean(verified),
            verificationProcess: verified ? 'moderated' : status
          }
        : r
    ))
    setStored(REVIEWS_STORAGE_KEY, updated)
    return updated
  },

  adminDeleteReview: (id) => {
    const list = travelJournalService.getReviews({ includePending: true })
    const updated = list.filter(r => r.id !== id)
    setStored(REVIEWS_STORAGE_KEY, updated)
    return updated
  },

  // ── Transport Information Centre CMS ─────────────────────────
  getTransportHubData: () => {
    const defaults = {
      pillars: transportHubPillars,
      roadways: transportRoadwaysData,
      railways: transportRailwaysData,
      airways: transportAirwaysData,
      waterways: transportWaterwaysData
    }
    const stored = getStored(TRANSPORT_STORAGE_KEY, null)
    return stored ? { ...defaults, ...stored } : defaults
  },

  adminSaveTransportData: (nextData) => {
    const current = travelJournalService.getTransportHubData()
    const merged = { ...current, ...nextData }
    setStored(TRANSPORT_STORAGE_KEY, merged)
    return merged
  },

  // ── Missing-Image & Unverified Content Audit ─────────────────
  getJournalAuditReport: () => {
    const allArticles = travelJournalService.getArticles({ includeDrafts: true })
    const allAlerts = travelJournalService.getLiveAlerts({ includeExpired: true })
    const allEvents = travelJournalService.getEvents()
    const allReviews = travelJournalService.getReviews({ includePending: true })
    const allPosts = travelJournalService.getPosts('all', 'latest', { includePending: true })

    const missingImages = [
      ...allArticles.filter(a => !a.image).map(a => ({ type: a.category || 'article', id: a.id, title: a.title || a.name })),
      ...allEvents.filter(e => !e.image).map(e => ({ type: 'event', id: e.id, title: e.title }))
    ]
    const unverifiedOrDraftArticles = allArticles.filter(a => a.status === 'draft' || a.verificationStatus === 'pending')
    const expiredAlerts = allAlerts.filter(a => a.status === 'expired' || a.isActive === false || (a.expiresAt && Date.parse(a.expiresAt) < Date.now()))
    const pendingReviews = allReviews.filter(r => (r.status || 'pending') !== 'approved')
    const pendingPosts = allPosts.filter(p => (p.status || 'approved') !== 'approved')

    return {
      totalArticles: allArticles.length,
      publishedArticles: allArticles.length - unverifiedOrDraftArticles.length,
      missingImages,
      unverifiedOrDraftArticles,
      expiredAlerts,
      pendingReviews,
      pendingPosts
    }
  }
}
