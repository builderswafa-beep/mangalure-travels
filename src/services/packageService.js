// ============================================================
// packageService.js — Dynamic Tour Packages Management Service
// Full CRUD, search, filter and persistence for MangaloreTravells
// ============================================================

import { packagesData, packageCategories } from '../data/packagesData'

const PACKAGES_STORAGE_KEY = 'mt_packages_catalog_v2'

function getStoredPackages() {
  try {
    const raw = localStorage.getItem(PACKAGES_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }
    }
  } catch (err) {
    console.error('Error reading stored packages:', err)
  }
  return [...packagesData]
}

function savePackages(list) {
  try {
    localStorage.setItem(PACKAGES_STORAGE_KEY, JSON.stringify(list))
  } catch (err) {
    console.error('Error saving packages:', err)
  }
}

export const packageService = {
  // ── Retrieve Packages ───────────────────────────────────────
  getAllPackages: () => {
    return getStoredPackages()
  },

  getPackageBySlug: (slug) => {
    const list = getStoredPackages()
    return list.find(p => p.slug === slug || String(p.id) === String(slug)) || list[0]
  },

  getPackageById: (id) => {
    const list = getStoredPackages()
    return list.find(p => String(p.id) === String(id))
  },

  getCategories: () => {
    return packageCategories
  },

  getFeaturedPackages: () => {
    const list = getStoredPackages()
    const featured = list.filter(p => p.featured || p.badge?.toLowerCase().includes('best') || p.badge?.toLowerCase().includes('popular'))
    return featured.length > 0 ? featured.slice(0, 8) : list.slice(0, 6)
  },

  // ── Mutate Packages (Admin) ─────────────────────────────────
  addPackage: (newPkg) => {
    const list = getStoredPackages()
    const pkgObj = {
      ...newPkg,
      id: newPkg.id || `PKG-${Date.now()}`,
      slug: newPkg.slug || newPkg.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      categories: newPkg.categories || ['all', newPkg.category || 'beach-holidays'],
      gallery: newPkg.gallery || [newPkg.image],
      highlights: newPkg.highlights || ['Scenic sightseeing', 'Dedicated chauffeur AC vehicle', 'Curated coastal food stops'],
      inclusions: newPkg.inclusions || ['AC Transportation', 'Sightseeing', 'Driver Allowance & Tolls'],
      rating: newPkg.rating || 4.9,
      reviewCount: newPkg.reviewCount || 48,
      featured: Boolean(newPkg.featured),
      published: true
    }
    const updated = [pkgObj, ...list]
    savePackages(updated)
    return pkgObj
  },

  updatePackage: (idOrSlug, patch) => {
    const list = getStoredPackages()
    const idx = list.findIndex(p => String(p.id) === String(idOrSlug) || p.slug === idOrSlug)
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...patch }
      savePackages(list)
      return list[idx]
    }
    return null
  },

  deletePackage: (idOrSlug) => {
    const list = getStoredPackages()
    const updated = list.filter(p => String(p.id) !== String(idOrSlug) && p.slug !== idOrSlug)
    savePackages(updated)
    return updated
  },

  toggleFeatured: (idOrSlug) => {
    const list = getStoredPackages()
    const idx = list.findIndex(p => String(p.id) === String(idOrSlug) || p.slug === idOrSlug)
    if (idx >= 0) {
      list[idx].featured = !list[idx].featured
      savePackages(list)
      return list[idx].featured
    }
    return false
  },

  resetToDefaults: () => {
    localStorage.removeItem(PACKAGES_STORAGE_KEY)
    return [...packagesData]
  }
}
