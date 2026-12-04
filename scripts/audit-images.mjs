import { createServer } from 'vite'
import { writeFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const IMAGE_KEYS = new Set([
  'image', 'heroImage', 'spotlightImage', 'thumbnail', 'thumb', 'photo',
  'coverImage', 'bgImage', 'backgroundImage', 'bannerImage', 'cardImage',
  'modalImage', 'avatar', 'images', 'gallery', 'imageUrl', 'url',
])

const isImageString = (s) =>
  typeof s === 'string' &&
  (/\.(jpe?g|png|webp|avif|gif|svg)(\?|$)/i.test(s) ||
    /^data:image\//.test(s) ||
    /images\.unsplash\.com|upload\.wikimedia\.org|commons\.wikimedia\.org/.test(s) ||
    /^\/src\/assets\//.test(s))

const server = await createServer({
  configFile: 'vite.config.js',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

const dataDir = join(process.cwd(), 'src', 'data')
const files = readdirSync(dataDir).filter((f) => /\.(js|json)$/.test(f))

const rows = []
const seen = new WeakSet()

function identify(obj) {
  return {
    id: obj.id ?? obj.slug ?? obj.key ?? obj.recordId ?? null,
    name: obj.name ?? obj.title ?? obj.label ?? obj.heading ?? obj.caption ?? null,
  }
}

function walk(node, file, parent, path) {
  if (!node || typeof node !== 'object') return
  if (seen.has(node)) return
  seen.add(node)
  if (Array.isArray(node)) {
    node.forEach((v, i) => walk(v, file, parent, `${path}[${i}]`))
    return
  }
  const { id, name } = identify(node)
  for (const [k, v] of Object.entries(node)) {
    if (IMAGE_KEYS.has(k)) {
      const vals = Array.isArray(v) ? v : [v]
      vals.forEach((val, i) => {
        if (isImageString(val)) {
          rows.push({
            file,
            path: `${path}.${k}${Array.isArray(v) ? `[${i}]` : ''}`,
            recordId: id,
            recordName: name,
            key: k,
            value: val,
          })
        } else if (val && typeof val === 'object' && isImageString(val.url || val.src || val.image)) {
          rows.push({
            file,
            path: `${path}.${k}${Array.isArray(v) ? `[${i}]` : ''}`,
            recordId: id,
            recordName: name,
            key: k,
            value: val.url || val.src || val.image,
          })
        }
      })
    }
    if (v && typeof v === 'object') walk(v, file, node, `${path}.${k}`)
  }
}

for (const f of files) {
  try {
    const mod = await server.ssrLoadModule(`/src/data/${f}`)
    for (const [exportName, val] of Object.entries(mod)) {
      walk(val, f, null, exportName)
    }
  } catch (err) {
    console.error(`SKIP ${f}: ${err.message}`)
  }
}

await server.close()

writeFileSync('scripts/image-inventory.json', JSON.stringify(rows, null, 2))
console.log(`Wrote ${rows.length} image references to scripts/image-inventory.json`)

// Summary by file
const byFile = {}
for (const r of rows) byFile[r.file] = (byFile[r.file] || 0) + 1
console.log(byFile)

// Host summary
const host = (u) => {
  if (/^\/src\/assets\//.test(u)) return 'LOCAL:' + u.split('/').pop()
  if (/^data:/.test(u)) return 'DATA_URI'
  try { return new URL(u).host } catch { return 'OTHER' }
}
const hosts = {}
for (const r of rows) { const h = host(r.value); hosts[h] = (hosts[h] || 0) + 1 }
console.log(hosts)
