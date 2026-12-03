import { NEARBY_DESTINATIONS, getNearbyDestinationBySlug } from '../data/exploreDiscoveryData'

const STORAGE_KEY = 'mt_nearby_destinations_v1'

const getStored = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(stored) && stored.length ? stored : null
  } catch {
    return null
  }
}

export const nearbyDestinationService = {
  getAll: () => getStored() || NEARBY_DESTINATIONS,

  getPublished: () => nearbyDestinationService.getAll().filter((item) => item.published !== false),

  getBySlug: (slug) => {
    const all = nearbyDestinationService.getAll()
    return all.find((item) => item.slug === slug || item.id === slug) ||
      getNearbyDestinationBySlug(slug)
  },

  update: (slug, changes) => {
    const all = nearbyDestinationService.getAll()
    const next = all.map((item) =>
      item.slug === slug || item.id === slug ? { ...item, ...changes } : item
    )
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    return next.find((item) => item.slug === slug || item.id === slug)
  },

  reset: () => {
    localStorage.removeItem(STORAGE_KEY)
    return NEARBY_DESTINATIONS
  },
}
