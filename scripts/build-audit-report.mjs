import { readFileSync, writeFileSync } from 'node:fs'

const resolved = JSON.parse(readFileSync('scripts/resolved-inventory.json', 'utf8'))
const refs = JSON.parse(readFileSync('scripts/image-inventory.json', 'utf8'))
const dims = JSON.parse(readFileSync('scripts/asset-dimensions.json', 'utf8').replace(/^\uFEFF/, ''))

const dimByFile = {}
for (const d of dims) dimByFile[d.file] = d

const PAGE_BY_FILE = {
  'carouselDestinations.js': 'Homepage hero carousel',
  'customPackageData.js': 'Custom package planner',
  'destinations.js': 'Destinations page',
  'destinationsData.js': 'Destinations page / destination detail',
  'discoverLocationsData.js': 'Homepage Discover Mangalore / Explore',
  'exploreDiscoveryData.js': 'Explore Mangalore',
  'exploreInterestsData.js': 'Explore Mangalore by interest',
  'mangaloreExploreData.js': 'Explore Mangalore',
  'mangaloreTourismData.js': 'Mangalore tourism / attractions',
  'packagesData.js': 'Packages page / package detail',
  'servicesData.js': 'Homepage travel services',
  'travelGuidesContent.js': 'Travel Journal guides',
  'travelJournalData.js': 'Travel Journal',
  'travelTransportData.js': 'Travel Journal transport',
}

const base = (v) => v.split('?')[0].split('/').pop()
const isLocalRef = (v) => v.startsWith('/src/assets/') || (!v.startsWith('http') && !v.startsWith('data:'))
const host = (v) => { try { return new URL(v).host } catch { return '' } }

const csvesc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`

const out = []
out.push([
  'source', 'page', 'record_id', 'record_name', 'image_purpose', 'current_image',
  'image_dimensions', 'image_quality', 'image_accuracy', 'replacement_requirement', 'verification_status', 'notes',
].map(csvesc).join(','))

// 1) Runtime listings + help records
for (const r of [...resolved.listings, ...resolved.help]) {
  let img = r.image
  let dimensions = ''
  let quality = ''
  let accuracy = ''
  let requirement = ''
  let status = ''
  let notes = ''
  if (!img) {
    quality = 'n/a'
    accuracy = 'Missing image'
    requirement = 'Required: verified exact-location photograph'
    status = 'Pending — no licensed image found yet'
    notes = 'Renders clean "Photograph pending verification" placeholder'
  } else if (img.includes('unsplash')) {
    quality = 'Stock'
    accuracy = 'Unverified source'
    requirement = 'Replace with exact-location photo'
    status = 'Pending research'
    notes = 'Generic Unsplash stock'
  } else {
    const f = base(img)
    const d = dimByFile[f]
    dimensions = d ? `${d.w}x${d.h}` : 'unknown'
    if (d && (d.w < 500 || d.h < 300)) { quality = 'Low resolution'; accuracy = 'Likely incorrect/cropped'; requirement = 'Replace with higher-resolution exact photo'; status = 'Pending'; notes = `Small asset (${d.w}x${d.h})` }
    else { quality = 'Usable'; accuracy = 'Verified local asset'; requirement = 'Retain'; status = 'Verified (manifest)' }
  }
  out.push([
    r.type === 'help' ? 'Visitor Help Centre data' : 'Explore Mangalore data',
    r.type === 'help' ? `/explore-mangalore/visitor-help/${r.category}` : `/explore-mangalore/${r.category || 'listing'}`,
    r.recordId, r.recordName, r.type === 'help' ? 'Detail page photo' : 'Card / detail photo',
    img ? base(img) : '(none)', dimensions, quality, accuracy, requirement, status, notes,
  ].map(csvesc).join(','))
}

// 2) Data-file image references (homepage, destinations, packages, journal...)
for (const ref of refs) {
  const v = ref.value
  let img = isLocalRef(v) ? base(v) : v
  let dimensions = ''
  let quality = ''
  let accuracy = ''
  let requirement = ''
  let status = ''
  let notes = ''
  if (v.includes('unsplash')) {
    quality = 'Stock'; accuracy = 'Unverified source / possibly wrong location'
    requirement = 'Replace with verified local photo'; status = 'Pending research'; notes = 'Generic Unsplash URL'
  } else if (v.startsWith('data:')) {
    quality = 'Inline'; accuracy = 'Unverified'; requirement = 'Move to persistent asset'; status = 'Pending'; notes = 'Inline data URI'
  } else {
    const f = base(v)
    const d = dimByFile[f]
    dimensions = d ? `${d.w}x${d.h}` : 'unknown'
    if (d && (d.w < 500 || d.h < 300)) { quality = 'Low resolution'; accuracy = 'Possibly cropped screenshot'; requirement = 'Replace with high-res original'; status = 'Pending'; notes = `Small asset (${d.w}x${d.h})` }
    else { quality = 'Usable'; accuracy = 'Local asset'; requirement = 'Verify subject'; status = d ? 'Review' : 'Unverified'; notes = '' }
  }
  out.push([
    'Data module', PAGE_BY_FILE[ref.file] || ref.file, ref.recordId ?? '', ref.recordName ?? '',
    `${ref.key} (${ref.path})`, img, dimensions, quality, accuracy, requirement, status, notes,
  ].map(csvesc).join(','))
}

writeFileSync('docs/image-audit-report.csv', out.join('\r\n'), 'utf8')
console.log(`Wrote docs/image-audit-report.csv with ${out.length - 1} rows`)

// summary
const count = (pred) => out.slice(1).filter((line) => pred(line)).length
console.log('Missing images:', count((l) => l.includes('"Missing image"')))
console.log('Unsplash/unverified:', count((l) => l.includes('"Unverified source')))
console.log('Low resolution:', count((l) => l.includes('"Low resolution"')))
console.log('Verified local:', count((l) => l.includes('"Verified local asset"')))
