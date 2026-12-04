import { createServer } from 'vite'
import { writeFileSync } from 'node:fs'

const server = await createServer({
  configFile: 'vite.config.js',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

const svc = await server.ssrLoadModule('/src/services/exploreMangaloreService.js')
const explore = svc.exploreMangaloreService
const vh = await server.ssrLoadModule('/src/data/visitorHelpCenterData.js')

const listings = explore.getListings()
const categories = explore.getCategories()

const rows = []
for (const l of listings) {
  rows.push({
    type: 'listing',
    recordId: l.slug || l.id,
    recordName: l.name,
    category: l.primaryCategory || l.category,
    taluk: l.taluk || l.locality || '',
    image: l.image || '',
    galleryCount: Array.isArray(l.gallery) ? l.gallery.length : 0,
    imageSourceUrl: l.imageSourceUrl || '',
    imageLicense: l.imageLicense || '',
    isPublished: l.isPublished !== false && l.published !== false,
  })
}
for (const p of vh.visitorHelpPlaces) {
  rows.push({
    type: 'visitor-help',
    recordId: p.slug || p.id,
    recordName: p.name,
    category: p.category,
    taluk: p.taluk || p.locality || '',
    image: p.image || '',
    galleryCount: 0,
    imageSourceUrl: '',
    imageLicense: '',
    isPublished: p.isPublished !== false,
  })
}

await server.close()
writeFileSync('scripts/resolved-inventory.json', JSON.stringify({ listings: rows.filter(r => r.type === 'listing'), help: rows.filter(r => r.type === 'visitor-help') }, null, 2))

const withImg = rows.filter(r => r.image)
const noImg = rows.filter(r => !r.image)
const unsplash = withImg.filter(r => r.image.includes('unsplash'))
const local = withImg.filter(r => !r.image.includes('unsplash') && !r.image.startsWith('http'))
const external = withImg.filter(r => r.image.startsWith('http'))
console.log(`Listings: ${listings.length}`)
console.log(`Help records: ${vh.visitorHelpPlaces.length}`)
console.log(`Categories: ${categories.length}`)
console.log(`With image: ${withImg.length} | No image: ${noImg.length}`)
console.log(`  local: ${local.length} | unsplash: ${unsplash.length} | other external: ${external.length}`)
console.log(`Help with image: ${rows.filter(r=>r.type==='visitor-help'&&r.image).length} / ${vh.visitorHelpPlaces.length}`)
console.log(`Listings with image: ${rows.filter(r=>r.type==='listing'&&r.image).length} / ${listings.length}`)

// duplicate local images across distinct records
const byImg = {}
for (const r of withImg) { (byImg[r.image] ||= []).push(`${r.recordId}`) }
const dups = Object.entries(byImg).filter(([,v]) => v.length > 1).sort((a,b)=>b[1].length-a[1].length)
console.log(`\nDistinct images reused across multiple records: ${dups.length}`)
for (const [img, names] of dups.slice(0, 30)) console.log(`${names.length}x ${img.split('/').pop()} -> ${names.slice(0,8).join(', ')}${names.length>8?'...':''}`)
