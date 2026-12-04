import { NEARBY_DESTINATIONS } from '../data/exploreDiscoveryData'

const STORAGE_KEY = 'mt_nearby_destinations_v2'
const LEGACY_STORAGE_KEY = 'mt_nearby_destinations_v1'
const DELETED_KEY = `${STORAGE_KEY}_deleted`

const getStored = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (Array.isArray(stored) && stored.length) return stored

    const legacy = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY) || '[]')
    if (Array.isArray(legacy) && legacy.length) {
      const defaultSlugs = new Set(NEARBY_DESTINATIONS.map((item) => item.slug))
      const customLegacy = legacy.filter((item) => item?.slug && !defaultSlugs.has(item.slug))
      if (customLegacy.length) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(customLegacy))
        return customLegacy
      }
    }
    return null
  } catch {
    return null
  }
}

const getDeletedSlugs = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(DELETED_KEY) || '[]')
    return Array.isArray(stored) ? stored : []
  } catch {
    return []
  }
}

const getMediaById = (id) => {
  if (!id) return null
  try {
    const media = JSON.parse(localStorage.getItem('mt_media_library') || '[]')
    return Array.isArray(media) ? media.find((item) => item.id === id) || null : null
  } catch (error) {
    console.error('Unable to read the Nearby Destinations Media Library reference.', error)
    return null
  }
}

const resolveMedia = (destination) => {
  if (!destination.imageMediaId) return destination
  const media = getMediaById(destination.imageMediaId)
  if (!media || !media.url) {
    console.warn(`Nearby destination "${destination.name}" references a missing media item.`)
    return { ...destination, image: '', imageReviewStatus: 'pending' }
  }
  return {
    ...destination,
    image: media.url,
    imageAlt: destination.imageAlt || media.altText || '',
  }
}

const persistDestinations = (destinations) => {
  const stored = destinations.map((destination) => (
    destination.imageMediaId
      ? { ...destination, image: '' }
      : destination
  ))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stored))
}

const isLegacyNearbyJpeg = (image) =>
  typeof image === 'string' && /\/src\/assets\/nearby\/[^/]+\.jpg(?:\?.*)?$/i.test(image)

const migratePhotoList = (savedPhotos, defaultPhotos, imageField) => {
  if (!Array.isArray(savedPhotos) || !Array.isArray(defaultPhotos)) return savedPhotos
  return savedPhotos.map((photo) => {
    const savedImage = photo?.[imageField]
    if (!isLegacyNearbyJpeg(savedImage)) return photo
    const sourceUrl = photo.imageSourceUrl || photo.sourceUrl
    const license = photo.imageLicense || photo.license
    const original = defaultPhotos.find((item) =>
      (item.imageSourceUrl || item.sourceUrl) === sourceUrl &&
      (item.imageLicense || item.license) === license,
    )
    if (!original) {
      return { ...photo, [imageField]: '', imageReviewStatus: 'pending' }
    }

    return {
      ...photo,
      [imageField]: original[imageField],
      ...(original.imageReviewStatus ? { imageReviewStatus: original.imageReviewStatus } : {}),
      ...(original.imageAlt ? { imageAlt: original.imageAlt } : {}),
      ...(original.alt ? { alt: original.alt } : {}),
    }
  })
}

const getAll = () => {
  const stored = getStored()
  const deletedSlugs = new Set(getDeletedSlugs())
  const storedBySlug = new Map((stored || []).map((item) => [item.slug, item]))
  const defaults = NEARBY_DESTINATIONS
    .filter((item) => !deletedSlugs.has(item.slug))
    .map((item) => {
      const saved = storedBySlug.get(item.slug)
      if (!saved) return item
      const merged = { ...item, ...saved }
      const staleNearbyJpeg =
        isLegacyNearbyJpeg(saved.image) &&
        saved.imageSourceUrl === item.imageSourceUrl &&
        saved.imageLicense === item.imageLicense
      if (staleNearbyJpeg) {
        merged.image = item.image
        merged.imageReviewStatus = item.imageReviewStatus
      } else if (isLegacyNearbyJpeg(saved.image)) {
        merged.image = ''
        merged.imageReviewStatus = 'pending'
      } else if (saved.image && saved.image !== item.image && !saved.imageReviewStatus) {
        merged.imageReviewStatus = 'pending'
      }
      if (Array.isArray(saved.placesToExplore)) {
        merged.placesToExplore = migratePhotoList(
          saved.placesToExplore,
          item.placesToExplore,
          'image',
        )
      }
      if (Array.isArray(saved.gallery)) {
        merged.gallery = migratePhotoList(
          saved.gallery,
          item.gallery,
          saved.gallery.some((photo) => photo.src) ? 'src' : 'image',
        )
      }
      return resolveMedia(merged)
    })
  const defaultSlugs = new Set(NEARBY_DESTINATIONS.map((item) => item.slug))
  const custom = (stored || []).filter(
    (item) => !defaultSlugs.has(item.slug) && !deletedSlugs.has(item.slug)
  ).map(resolveMedia)
  return [...defaults, ...custom]
    .map((item, index) => ({ item, index }))
    .sort((left, right) => {
      const leftOrder = Number.isFinite(Number(left.item.displayOrder)) && left.item.displayOrder !== ''
        ? Number(left.item.displayOrder)
        : Number.MAX_SAFE_INTEGER
      const rightOrder = Number.isFinite(Number(right.item.displayOrder)) && right.item.displayOrder !== ''
        ? Number(right.item.displayOrder)
        : Number.MAX_SAFE_INTEGER
      return leftOrder - rightOrder || left.index - right.index
    })
    .map(({ item }) => item)
}

export const nearbyDestinationService = {
  getAll,

  getPublished: () => nearbyDestinationService.getAll().filter((item) => item.published !== false),

  getBySlug: (slug) => {
    return getAll().find(
      (item) => (item.slug === slug || item.id === slug) && item.published !== false
    )
  },

  update: (slug, changes) => {
    const all = getAll()
    if (!all.some((item) => item.slug === slug || item.id === slug)) {
      throw new Error(`Nearby destination "${slug}" no longer exists.`)
    }
    const next = all.map((item) =>
      item.slug === slug || item.id === slug ? { ...item, ...changes } : item
    )
    persistDestinations(next)
    return next.find((item) => item.slug === slug || item.id === slug)
  },

  create: (destination) => {
    const all = getAll()
    if (!destination.slug || all.some((item) => item.slug === destination.slug)) {
      throw new Error('A unique destination slug is required.')
    }
    const nextDestination = {
      ...destination,
      id: destination.id || `nearby-${destination.slug}`,
      published: destination.published === true,
    }
    const next = [...all, nextDestination]
    persistDestinations(next)
    const deleted = getDeletedSlugs().filter((slug) => slug !== destination.slug)
    localStorage.setItem(DELETED_KEY, JSON.stringify(deleted))
    return nextDestination
  },

  remove: (slug) => {
    const all = getAll()
    const next = all.filter((item) => item.slug !== slug)
    if (next.length === all.length) return false
    persistDestinations(next)
    const deleted = new Set(getDeletedSlugs())
    deleted.add(slug)
    localStorage.setItem(DELETED_KEY, JSON.stringify([...deleted]))
    return true
  },

  reset: () => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(DELETED_KEY)
    return NEARBY_DESTINATIONS
  },
}
