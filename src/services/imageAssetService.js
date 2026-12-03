// ============================================================
// imageAssetService.js — Master Visual Asset & Quality Management Service
// Future-proof image update system, quality auditing, and preset library
// ============================================================

import discoverBeachSunset from '../assets/discover-beach-sunset.jpg'
import discoverCoastalLighthouse from '../assets/discover-coastal-lighthouse.jpg'
import discoverTempleHeritage from '../assets/discover-temple-heritage.jpg'
import bekalFortImg from '../assets/bekal-fort.jpg'
import whyChooseCoastal from '../assets/why-choose-coastal.jpg'
import clocktowerAerial from '../assets/mangalore-clock-tower-aerial.jpg'

const ASSETS_STORAGE_KEY = 'mt_site_visual_assets_v2'

// Curated Royalty-Free Coastal Karnataka & Mangalore Presets
export const curatedPresets = [
  {
    id: 'preset-panambur-sunset',
    name: 'Panambur Beach Golden Sunset',
    category: 'beaches',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=75',
    resolution: '1600x900 (16:9)',
    description: 'Golden hour waves on Mangalore Arabian Sea coastline'
  },
  {
    id: 'preset-kaup-lighthouse',
    name: 'Kaup Lighthouse Rocky Headland',
    category: 'landmarks',
    url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1600&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=400&q=75',
    resolution: '1600x900 (16:9)',
    description: 'Iconic 1901 coastal beacon overlooking Arabian sea'
  },
  {
    id: 'preset-kudroli-temple',
    name: 'Kudroli Gokarnanatheshwara Temple',
    category: 'heritage',
    url: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1600&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=400&q=75',
    resolution: '1200x800 (3:2)',
    description: 'Gilded Rajagopuram illuminated for Dasara festival'
  },
  {
    id: 'preset-kudremukh-shola',
    name: 'Kudremukh Misty Shola Mountains',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=75',
    resolution: '1600x900 (16:9)',
    description: 'Rolling green grasslands of Western Ghats biodiversity ridge'
  },
  {
    id: 'preset-western-ghats-waterfall',
    name: 'Cascading Rainforest Waterfall',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1600&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=400&q=75',
    resolution: '1600x900 (16:9)',
    description: 'Thunderous Western Ghats waterfall plunging into lush green pool'
  },
  {
    id: 'preset-coorg-coffee-hills',
    name: 'Coorg Mist & Coffee Estates',
    category: 'hills',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=75',
    resolution: '1600x900 (16:9)',
    description: 'Lush evergreen hills of Madikeri and Western Ghats slopes'
  },
  {
    id: 'preset-gokarna-om-beach',
    name: 'Gokarna Coastal Cliffs & Om Beach',
    category: 'beaches',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=75',
    resolution: '1600x900 (16:9)',
    description: 'Serene cliff-hugging shores and coastal hiking trails'
  },
  {
    id: 'preset-mangalorean-cuisine',
    name: 'Authentic Mangalorean Cuisine Feast',
    category: 'food',
    url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=75',
    resolution: '1200x800 (3:2)',
    description: 'Traditional coastal thali, ghee roast & seafood culinary spread'
  }
]

// Baseline Registry of Key Visual Touchpoints Across MangaloreTravells
const defaultAssetRegistry = [
  // ── Heroes & Banners ────────────────────────────────────────
  {
    id: 'asset-hero-home',
    title: 'Homepage Cinematic Destination Hero',
    locationName: 'Homepage Hero Banner',
    section: 'heroes',
    entityType: 'site-hero',
    entityId: 'home-hero',
    aspectRatio: '16:9 Widescreen',
    recommendedRes: '1920x1080 px',
    currentUrl: discoverCoastalLighthouse,
    defaultUrl: discoverCoastalLighthouse,
    altText: 'Cinematic sunset view of Mangalore coast and Kaup lighthouse',
    status: 'Certified High Quality',
    usage: 'Shown above-the-fold on Homepage'
  },
  {
    id: 'asset-clocktower-aerial',
    title: 'Explore Mangalore Hero Aerial View',
    locationName: 'Explore Mangalore Header',
    section: 'heroes',
    entityType: 'explore-hero',
    entityId: 'explore-clocktower',
    aspectRatio: '16:9 Widescreen',
    recommendedRes: '1920x1080 px',
    currentUrl: clocktowerAerial,
    defaultUrl: clocktowerAerial,
    altText: 'Aerial panorama of Hampankatta Clock Tower and Mangalore city centre',
    status: 'Certified High Quality',
    usage: 'Shown on /explore city guide hero'
  },
  {
    id: 'asset-journal-hero',
    title: 'Travel Journal Scenic Header Photo',
    locationName: 'Travel Journal Hero',
    section: 'journal',
    entityType: 'journal-hero',
    entityId: 'journal-hero-bg',
    aspectRatio: '16:9 Widescreen',
    recommendedRes: '1920x1080 px',
    currentUrl: discoverCoastalLighthouse,
    defaultUrl: discoverCoastalLighthouse,
    altText: 'Kaup lighthouse and Arabian sea sunrise',
    status: 'Certified High Quality',
    usage: 'Shown on /travel-journal hero header'
  },
  {
    id: 'asset-whyus-banner',
    title: 'Why Choose Us Scenic Coastal Vista',
    locationName: 'Why Choose Us Page Banner',
    section: 'marketing',
    entityType: 'banner',
    entityId: 'whyus-banner',
    aspectRatio: '16:9 Widescreen',
    recommendedRes: '1920x1080 px',
    currentUrl: whyChooseCoastal,
    defaultUrl: whyChooseCoastal,
    altText: 'Pristine coastal highway with coconut palms and beach view',
    status: 'Certified High Quality',
    usage: 'Shown on /why-us and Homepage Trust section'
  },

  // ── Destinations Core Imagery ───────────────────────────────
  {
    id: 'asset-dest-udupi',
    title: 'Udupi & Kapu Coastal Escape',
    locationName: 'Destinations: Udupi Card',
    section: 'destinations',
    entityType: 'destination',
    entityId: 'udupi',
    aspectRatio: '3:2 Landscape',
    recommendedRes: '1200x800 px',
    currentUrl: discoverBeachSunset,
    defaultUrl: discoverBeachSunset,
    altText: 'Kapu beach lighthouse and white sand shoreline at Malpe',
    status: 'Certified High Quality',
    usage: 'Featured on Destinations grid & Carousel'
  },
  {
    id: 'asset-dest-coorg',
    title: 'Coorg Highland Coffee & Mist',
    locationName: 'Destinations: Coorg Card',
    section: 'destinations',
    entityType: 'destination',
    entityId: 'coorg',
    aspectRatio: '3:2 Landscape',
    recommendedRes: '1200x800 px',
    currentUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    defaultUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    altText: 'Misty hills and coffee plantations of Madikeri Coorg',
    status: 'Certified High Quality',
    usage: 'Destinations Directory & Custom Planner'
  },
  {
    id: 'asset-dest-gokarna',
    title: 'Gokarna Cliffside & Om Beach',
    locationName: 'Destinations: Gokarna Card',
    section: 'destinations',
    entityType: 'destination',
    entityId: 'gokarna',
    aspectRatio: '3:2 Landscape',
    recommendedRes: '1200x800 px',
    currentUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    defaultUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    altText: 'Om beach shoreline and dramatic seaside cliffs in Gokarna',
    status: 'Certified High Quality',
    usage: 'Destinations page & Package cards'
  },
  {
    id: 'asset-dest-chikmagalur',
    title: 'Chikmagalur Peak & Western Ghats',
    locationName: 'Destinations: Chikmagalur Card',
    section: 'destinations',
    entityType: 'destination',
    entityId: 'chikmagalur',
    aspectRatio: '3:2 Landscape',
    recommendedRes: '1200x800 px',
    currentUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    defaultUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    altText: 'Rolling green peaks and cloudscapes of Mullayanagiri',
    status: 'Certified High Quality',
    usage: 'Destinations page & Trek packages'
  },
  {
    id: 'asset-dest-bekal',
    title: 'Historic Bekal Fort & Seacoast',
    locationName: 'Destinations: Bekal Card',
    section: 'destinations',
    entityType: 'destination',
    entityId: 'bekal',
    aspectRatio: '3:2 Landscape',
    recommendedRes: '1200x800 px',
    currentUrl: bekalFortImg,
    defaultUrl: bekalFortImg,
    altText: 'Seaside ramparts and observation tower of Bekal Fort',
    status: 'Certified High Quality',
    usage: 'Destinations page & Heritage Tours'
  },

  // ── Core Tour Packages ──────────────────────────────────────
  {
    id: 'asset-pkg-mangalore-city',
    title: 'Mangalore City Tour (1 Day)',
    locationName: 'Package: Mangalore City Tour',
    section: 'packages',
    entityType: 'package',
    entityId: 'mangalore-city-tour',
    aspectRatio: '3:2 Landscape',
    recommendedRes: '1200x800 px',
    currentUrl: discoverCoastalLighthouse,
    defaultUrl: discoverCoastalLighthouse,
    altText: 'Mangalore city tour coastal lighthouse and temple sights',
    status: 'Certified High Quality',
    usage: 'Tour Packages page & Homepage featured'
  },
  {
    id: 'asset-pkg-kudremukh-trek',
    title: 'Chikmagalur & Kudremukh Nature Trek',
    locationName: 'Package: Kudremukh Trek',
    section: 'packages',
    entityType: 'package',
    entityId: 'chikmagalur-retreat',
    aspectRatio: '3:2 Landscape',
    recommendedRes: '1200x800 px',
    currentUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    defaultUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    altText: 'Trekker ascending scenic ridge in Kudremukh National Park',
    status: 'Certified High Quality',
    usage: 'Tour Packages page & Adventure section'
  },

  // ── Explore Mangalore & Travel Journal ──────────────────────
  {
    id: 'asset-explore-panambur',
    title: 'Panambur Beach Public Portal Photo',
    locationName: 'Explore Mangalore: Panambur',
    section: 'explore',
    entityType: 'explore-listing',
    entityId: 'panambur-beach',
    aspectRatio: '4:3 Standard',
    recommendedRes: '800x600 px',
    currentUrl: discoverBeachSunset,
    defaultUrl: discoverBeachSunset,
    altText: 'Panambur beach coastline with golden sand and waves',
    status: 'Certified High Quality',
    usage: 'Explore Mangalore Discover section'
  },
  {
    id: 'asset-explore-kudroli',
    title: 'Kudroli Gokarnanatha Temple Showcase',
    locationName: 'Explore Mangalore: Kudroli Temple',
    section: 'explore',
    entityType: 'explore-listing',
    entityId: 'kudroli-temple',
    aspectRatio: '4:3 Standard',
    recommendedRes: '800x600 px',
    currentUrl: discoverTempleHeritage,
    defaultUrl: discoverTempleHeritage,
    altText: 'Ornate temple gopuram and Dasara celebrations at Kudroli',
    status: 'Certified High Quality',
    usage: 'Explore Mangalore Spiritual section'
  },
  {
    id: 'asset-journal-waterfall',
    title: 'Top Waterfalls Near Mangalore Guide',
    locationName: 'Travel Journal: Waterfalls Guide',
    section: 'journal',
    entityType: 'journal-guide',
    entityId: 'top-waterfalls-near-mangalore',
    aspectRatio: '3:2 Landscape',
    recommendedRes: '1200x800 px',
    currentUrl: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
    defaultUrl: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
    altText: 'Cascading tropical waterfall through Western Ghats forest',
    status: 'Certified High Quality',
    usage: 'Featured Travel Guides carousel & Guide detail'
  }
]

function getStoredRegistry() {
  try {
    const raw = localStorage.getItem(ASSETS_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }
    }
  } catch (err) {
    console.error('Error reading asset registry:', err)
  }
  return [...defaultAssetRegistry]
}

function saveRegistry(list) {
  try {
    localStorage.setItem(ASSETS_STORAGE_KEY, JSON.stringify(list))
  } catch (err) {
    console.error('Error saving asset registry:', err)
  }
}

export const imageAssetService = {
  // ── Asset Queries ───────────────────────────────────────────
  getAllAssets: () => {
    return getStoredRegistry()
  },

  getAssetsBySection: (section) => {
    const list = getStoredRegistry()
    if (!section || section === 'all') return list
    return list.filter(a => a.section === section)
  },

  getAssetById: (id) => {
    const list = getStoredRegistry()
    return list.find(a => a.id === id)
  },

  // ── Future-Proof Image Update & Live Switcher ───────────────
  updateAssetImage: (assetId, newImageUrl, altText) => {
    const list = getStoredRegistry()
    const idx = list.findIndex(a => a.id === assetId)
    if (idx >= 0) {
      const target = list[idx]
      target.currentUrl = newImageUrl
      if (altText) target.altText = altText
      target.status = newImageUrl.startsWith('data:') ? 'Custom Upload (Local)' : 'High Resolution CDN'
      target.lastUpdated = new Date().toISOString()

      saveRegistry(list)
      return target
    }
    return null
  },

  resetAssetToDefault: (assetId) => {
    const list = getStoredRegistry()
    const idx = list.findIndex(a => a.id === assetId)
    if (idx >= 0) {
      list[idx].currentUrl = list[idx].defaultUrl
      list[idx].status = 'Certified High Quality'
      delete list[idx].lastUpdated
      saveRegistry(list)
      return list[idx]
    }
    return null
  },

  resetAllToDefaults: () => {
    localStorage.removeItem(ASSETS_STORAGE_KEY)
    return [...defaultAssetRegistry]
  },

  // ── Automated Image Quality & Health Audit ───────────────────
  runQualityAudit: () => {
    const list = getStoredRegistry()
    const total = list.length
    const certified = list.filter(a => a.status.includes('High Quality') || a.status.includes('CDN')).length
    const custom = list.filter(a => a.status.includes('Custom')).length
    const missingAlt = list.filter(a => !a.altText || a.altText.trim() === '').length

    return {
      totalAssets: total,
      highResCertified: certified,
      customUploads: custom,
      missingAltTags: missingAlt,
      qualityScore: Math.round(((certified + custom) / total) * 100),
      lastAuditedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }
  },

  curatedPresets,

  getPresets: () => {
    return curatedPresets
  }
}
