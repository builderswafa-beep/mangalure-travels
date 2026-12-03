import React, { useState, useEffect } from 'react'
import { X, Plus, Trash2, ArrowUp, ArrowDown, Save, ShieldCheck, BookOpen } from 'lucide-react'

function normalizeInitialArticle(art) {
  const authorObj =
    typeof art?.author === 'object' && art.author !== null
      ? art.author
      : { name: art?.author || 'MangaloreTravells Editorial', role: 'Travel Writer' }

  const rawSections = Array.isArray(art?.content) && art.content.length > 0
    ? art.content.map((sec) => ({
        heading: sec.heading || sec.title || '',
        text: Array.isArray(sec.paragraphs)
          ? sec.paragraphs.join('\n\n')
          : sec.text || sec.content || '',
        image: sec.image || '',
        imageCaption: sec.imageCaption || '',
        tip: sec.tip || '',
        subsectionTitle: sec.subsections?.[0]?.title || '',
        subsectionText: sec.subsections?.[0]?.text || ''
      }))
    : Array.isArray(art?.sections) && art.sections.length > 0
    ? art.sections.map((sec) => ({
        heading: sec.title || sec.heading || '',
        text: sec.content || sec.text || '',
        image: sec.image || '',
        imageCaption: sec.imageCaption || '',
        tip: sec.tip || '',
        subsectionTitle: '',
        subsectionText: ''
      }))
    : [{ heading: 'Overview', text: art?.summary || '', image: '', imageCaption: '', tip: '', subsectionTitle: '', subsectionText: '' }]

  return {
    id: art?.id || '',
    slug: art?.slug || '',
    title: art?.title || art?.name || '',
    subtitle: art?.subtitle || '',
    category: art?.category || 'guides',
    subCategory: art?.subCategory || 'Heritage & Culture',
    categoryTitle: art?.categoryTitle || 'Heritage & Culture',
    badge: art?.badge || 'TRAVEL GUIDE',
    status: art?.status || 'published',
    verified: art?.verified !== false,
    authorName: authorObj.name || 'MangaloreTravells Editorial',
    authorRole: authorObj.role || 'Travel Specialist',
    date: art?.date || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    updatedDate: art?.updatedDate || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    lastVerifiedDate: art?.lastVerifiedDate || art?.updatedDate || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    readTime: art?.readTime || '7 min read',
    image: art?.heroImage || art?.image || '',
    imageCaption: art?.imageCaption || '',
    imageCredit: art?.imageCredit || 'MangaloreTravells Archive',
    imageLicense: art?.imageLicense || 'Original Editorial Archive',
    coordinatesLat: art?.coordinates?.lat !== undefined ? String(art.coordinates.lat) : '',
    coordinatesLng: art?.coordinates?.lng !== undefined ? String(art.coordinates.lng) : '',
    summary: art?.summary || '',
    tags: Array.isArray(art?.tags) ? art.tags.join(', ') : '',
    sections: rawSections,
    quickInfo: {
      location: art?.quickInfo?.location || art?.visitorInfo?.location || '',
      categoryLabel: art?.quickInfo?.categoryLabel || '',
      bestTime: art?.quickInfo?.bestTime || art?.visitorInfo?.bestTime || art?.travelEssentials?.bestTime || '',
      timings: art?.visitorInfo?.timings || art?.quickInfo?.timings || '',
      entryFee: art?.visitorInfo?.entryFee || art?.quickInfo?.entryFee || art?.travelEssentials?.entryFee || '',
      permitInfo: art?.visitorInfo?.permits || art?.quickInfo?.permitInfo || '',
      duration: art?.visitorInfo?.duration || art?.quickInfo?.duration || art?.travelEssentials?.duration || '',
      accessibility: art?.visitorInfo?.accessibility || '',
      difficulty: art?.quickInfo?.difficulty || art?.travelEssentials?.difficulty || '',
      howToReach: art?.quickInfo?.howToReach || art?.travelEssentials?.howToReach || '',
      idealFor: art?.quickInfo?.idealFor || ''
    },
    howToReach: {
      road: art?.howToReach?.road || '',
      bus: art?.howToReach?.bus || '',
      train: art?.howToReach?.train || '',
      air: art?.howToReach?.air || ''
    },
    attractions: Array.isArray(art?.attractions)
      ? art.attractions.map((a) => ({
          name: a.name || '',
          description: a.description || '',
          image: a.image || '',
          to: a.to || ''
        }))
      : [],
    tipsListText: Array.isArray(art?.tipsList) ? art.tipsList.join('\n') : '',
    nearbyPlacesText: Array.isArray(art?.nearbyPlaces)
      ? art.nearbyPlaces.map((n) => `${n.name} | ${n.to} | ${n.distance || ''} | ${n.image || ''}`).join('\n')
      : '',
    travelTips: Array.isArray(art?.travelTips) && art.travelTips.length > 0
      ? art.travelTips.map((t) => ({ label: t.label || '', value: t.value || '' }))
      : [],
    faqs: Array.isArray(art?.faqs) && art.faqs.length > 0
      ? art.faqs.map((f) => ({ q: f.q || '', a: f.a || '' }))
      : [],
    relatedGuideSlugs: Array.isArray(art?.relatedGuideSlugs) ? art.relatedGuideSlugs.join(', ') : '',
    relatedPlacesText: Array.isArray(art?.relatedPlaces)
      ? art.relatedPlaces.map((p) => `${p.name} | ${p.to}`).join('\n')
      : '',
    sourcesText: Array.isArray(art?.sources) ? art.sources.join('\n') : (art?.source || ''),
    seo: {
      metaTitle: art?.seo?.metaTitle || '',
      metaDescription: art?.seo?.metaDescription || '',
      canonicalUrl: art?.seo?.canonicalUrl || ''
    }
  }
}

export default function JournalArticleEditorModal({
  isOpen,
  initialArticle,
  allArticles = [],
  onClose,
  onSave
}) {
  const [form, setForm] = useState(() => normalizeInitialArticle(initialArticle))

  useEffect(() => {
    if (isOpen) {
      setForm(normalizeInitialArticle(initialArticle))
    }
  }, [isOpen, initialArticle])

  if (!isOpen) return null

  const updateField = (key, val) => setForm((prev) => ({ ...prev, [key]: val }))
  const updateQuickInfo = (key, val) =>
    setForm((prev) => ({ ...prev, quickInfo: { ...prev.quickInfo, [key]: val } }))
  const updateSeo = (key, val) =>
    setForm((prev) => ({ ...prev, seo: { ...prev.seo, [key]: val } }))

  const updateSection = (idx, key, val) => {
    setForm((prev) => {
      const next = [...prev.sections]
      next[idx] = { ...next[idx], [key]: val }
      return { ...prev, sections: next }
    })
  }

  const addSection = () => {
    setForm((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        { heading: '', text: '', image: '', imageCaption: '', tip: '', subsectionTitle: '', subsectionText: '' }
      ]
    }))
  }

  const removeSection = (idx) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== idx)
    }))
  }

  const moveSection = (idx, dir) => {
    setForm((prev) => {
      const target = idx + dir
      if (target < 0 || target >= prev.sections.length) return prev
      const next = [...prev.sections]
      const temp = next[idx]
      next[idx] = next[target]
      next[target] = temp
      return { ...prev, sections: next }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return

    const content = form.sections
      .filter((s) => s.heading.trim() || s.text.trim())
      .map((s) => ({
        heading: s.heading.trim() || 'Section',
        paragraphs: s.text
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean),
        text: s.text.trim(),
        ...(s.image.trim() ? { image: s.image.trim(), imageCaption: s.imageCaption.trim() } : {}),
        ...(s.tip.trim() ? { tip: s.tip.trim() } : {}),
        ...(s.subsectionTitle.trim() && s.subsectionText.trim()
          ? { subsections: [{ title: s.subsectionTitle.trim(), text: s.subsectionText.trim() }] }
          : {})
      }))

    const cleanedQuickInfo = Object.fromEntries(
      Object.entries(form.quickInfo).filter(([, v]) => String(v || '').trim() !== '')
    )

    const parsedLat = parseFloat(form.coordinatesLat)
    const parsedLng = parseFloat(form.coordinatesLng)
    const hasCoords = Number.isFinite(parsedLat) && Number.isFinite(parsedLng)

    const visitorInfoPayload = Object.fromEntries(
      Object.entries({
        location: form.quickInfo.location,
        timings: form.quickInfo.timings,
        entryFee: form.quickInfo.entryFee,
        bestTime: form.quickInfo.bestTime,
        duration: form.quickInfo.duration,
        accessibility: form.quickInfo.accessibility,
        permits: form.quickInfo.permitInfo
      }).filter(([, v]) => String(v || '').trim() !== '')
    )

    const howToReachPayload = Object.fromEntries(
      Object.entries(form.howToReach).filter(([, v]) => String(v || '').trim() !== '')
    )

    const payload = {
      ...(initialArticle || {}),
      id: form.id || undefined,
      slug:
        form.slug.trim() ||
        form.title
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, ''),
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      category: form.category,
      subCategory: form.subCategory.trim(),
      categoryTitle: form.categoryTitle.trim(),
      badge: form.badge.trim() || 'TRAVEL GUIDE',
      status: form.status,
      verified: Boolean(form.verified),
      author: {
        name: form.authorName.trim() || 'MangaloreTravells Editorial',
        role: form.authorRole.trim() || 'Travel Specialist'
      },
      date: form.date.trim(),
      updatedDate: form.updatedDate.trim(),
      lastVerifiedDate: form.lastVerifiedDate.trim() || form.updatedDate.trim(),
      readTime: form.readTime.trim() || '7 min read',
      image: form.image.trim(),
      heroImage: form.image.trim(),
      imageCaption: form.imageCaption.trim(),
      imageCredit: form.imageCredit.trim(),
      imageLicense: form.imageLicense.trim(),
      ...(hasCoords ? { coordinates: { lat: parsedLat, lng: parsedLng } } : {}),
      summary: form.summary.trim(),
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      content,
      quickInfo: cleanedQuickInfo,
      visitorInfo: visitorInfoPayload,
      howToReach: howToReachPayload,
      attractions: form.attractions
        .filter((a) => a.name.trim())
        .map((a) => ({
          name: a.name.trim(),
          description: a.description.trim(),
          ...(a.image.trim() ? { image: a.image.trim() } : {}),
          ...(a.to.trim() ? { to: a.to.trim() } : {})
        })),
      tipsList: form.tipsListText
        .split('\n')
        .map((t) => t.trim())
        .filter(Boolean),
      nearbyPlaces: form.nearbyPlacesText
        .split('\n')
        .map((line) => line.split('|').map((x) => x.trim()))
        .filter(([name, to]) => name && to)
        .map(([name, to, distance, image]) => ({
          name,
          to,
          ...(distance ? { distance } : {}),
          ...(image ? { image } : {})
        })),
      travelTips: form.travelTips.filter((t) => t.label.trim() && t.value.trim()),
      faqs: form.faqs.filter((f) => f.q.trim() && f.a.trim()),
      relatedGuideSlugs: form.relatedGuideSlugs
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      relatedPlaces: form.relatedPlacesText
        .split('\n')
        .map((line) => line.split('|').map((x) => x.trim()))
        .filter(([name, to]) => name && to)
        .map(([name, to]) => ({ name, to })),
      sources: form.sourcesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      seo: {
        metaTitle: form.seo.metaTitle.trim(),
        metaDescription: form.seo.metaDescription.trim(),
        canonicalUrl: form.seo.canonicalUrl.trim()
      }
    }

    onSave(payload)
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(5, 43, 38, 0.72)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: '14px',
          width: '100%',
          maxWidth: '920px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.25)'
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '16px 24px',
            borderBottom: '1px solid #E5E7EB',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#F9FAFB'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BookOpen size={20} color="#073B35" />
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#052B26' }}>
              {initialArticle?.id ? `Edit Guide / Article: ${initialArticle.title}` : 'Create New Travel Guide / Article'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              border: '1px solid #D1D5DB',
              background: '#FFFFFF',
              borderRadius: '8px',
              width: '34px',
              height: '34px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            aria-label="Close editor"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form
          onSubmit={handleSubmit}
          style={{
            overflowY: 'auto',
            padding: '22px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}
        >
          {/* Core Identity & Status */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Title *
              </label>
              <input
                required
                className="admin-input"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="e.g. Moodbidri: Jain Kashi & 1000-Pillar Basadi"
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                URL Slug
              </label>
              <input
                className="admin-input"
                value={form.slug}
                onChange={(e) => updateField('slug', e.target.value)}
                placeholder="auto-generated-from-title"
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Primary Category
              </label>
              <select
                className="admin-input"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
              >
                <option value="guides">Travel Guides</option>
                <option value="news">Travel News</option>
                <option value="food">Food & Dining</option>
                <option value="transport">Transport Guides</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Publish Status
              </label>
              <select
                className="admin-input"
                value={form.status}
                onChange={(e) => updateField('status', e.target.value)}
              >
                <option value="published">Published (Live)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Subtitle / Deck
              </label>
              <input
                className="admin-input"
                value={form.subtitle}
                onChange={(e) => updateField('subtitle', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Badge Label
              </label>
              <input
                className="admin-input"
                value={form.badge}
                onChange={(e) => updateField('badge', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Sub-Category / Topic
              </label>
              <input
                className="admin-input"
                value={form.subCategory}
                onChange={(e) => {
                  updateField('subCategory', e.target.value)
                  updateField('categoryTitle', e.target.value)
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Tags (comma separated)
              </label>
              <input
                className="admin-input"
                value={form.tags}
                onChange={(e) => updateField('tags', e.target.value)}
              />
            </div>
          </div>

          {/* Author, Dates & Editorial Verification */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', alignItems: 'end' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Author Name
              </label>
              <input className="admin-input" value={form.authorName} onChange={(e) => updateField('authorName', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Author Role
              </label>
              <input className="admin-input" value={form.authorRole} onChange={(e) => updateField('authorRole', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Last Verified Date
              </label>
              <input className="admin-input" value={form.lastVerifiedDate} onChange={(e) => updateField('lastVerifiedDate', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
                Updated Display Date
              </label>
              <input className="admin-input" value={form.updatedDate} onChange={(e) => updateField('updatedDate', e.target.value)} />
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: '#073B35', paddingBottom: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.verified}
                onChange={(e) => updateField('verified', e.target.checked)}
              />
              <ShieldCheck size={16} />
              <span>Editorially Verified</span>
            </label>
          </div>

          {/* Featured Photograph, Attribution & Coordinates */}
          <div style={{ background: '#F9FAFB', padding: '14px', borderRadius: '10px', border: '1px solid #E5E7EB' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 700, color: '#073B35' }}>
              Featured Photograph, Attribution & GPS Coordinates
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Image URL / Path</label>
                <input className="admin-input" value={form.image} onChange={(e) => updateField('image', e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Alt Text / Caption</label>
                <input className="admin-input" value={form.imageCaption} onChange={(e) => updateField('imageCaption', e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Image Attribution</label>
                <input className="admin-input" value={form.imageCredit} onChange={(e) => updateField('imageCredit', e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>License Info</label>
                <input className="admin-input" value={form.imageLicense} onChange={(e) => updateField('imageLicense', e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Latitude (for Maps & Nearby)</label>
                <input className="admin-input" placeholder="e.g. 13.0685" value={form.coordinatesLat} onChange={(e) => updateField('coordinatesLat', e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Longitude (for Maps & Nearby)</label>
                <input className="admin-input" placeholder="e.g. 74.9936" value={form.coordinatesLng} onChange={(e) => updateField('coordinatesLng', e.target.value)} />
              </div>
            </div>
          </div>

          {/* Detailed Introduction */}
          <div>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>
              Lead Introduction Paragraph
            </label>
            <textarea
              rows="3"
              className="admin-input"
              value={form.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              placeholder="Write a clear destination-specific introduction..."
            />
          </div>

          {/* Dynamic Editorial Sections */}
          <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#073B35' }}>
                Article Sections (Dynamic TOC & Rich Body — separate paragraphs with a blank line)
              </h4>
              <button type="button" className="admin-btn admin-btn-outline" onClick={addSection}>
                <Plus size={14} /> <span>Add Section</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {form.sections.map((sec, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#F9FAFB',
                    border: '1px solid #E5E7EB',
                    borderRadius: '10px',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input
                      className="admin-input"
                      placeholder={`Section ${idx + 1} H2 Heading`}
                      value={sec.heading}
                      onChange={(e) => updateSection(idx, 'heading', e.target.value)}
                    />
                    <button type="button" onClick={() => moveSection(idx, -1)} className="icon-action-btn" title="Move Up">
                      <ArrowUp size={14} />
                    </button>
                    <button type="button" onClick={() => moveSection(idx, 1)} className="icon-action-btn" title="Move Down">
                      <ArrowDown size={14} />
                    </button>
                    <button type="button" onClick={() => removeSection(idx)} className="icon-action-btn delete" title="Remove Section">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <textarea
                    rows="4"
                    className="admin-input"
                    placeholder="Section content (separate multiple paragraphs by a blank line)..."
                    value={sec.text}
                    onChange={(e) => updateSection(idx, 'text', e.target.value)}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
                    <input
                      className="admin-input"
                      placeholder="Optional H3 Subheading"
                      value={sec.subsectionTitle}
                      onChange={(e) => updateSection(idx, 'subsectionTitle', e.target.value)}
                    />
                    <input
                      className="admin-input"
                      placeholder="Optional H3 Text"
                      value={sec.subsectionText}
                      onChange={(e) => updateSection(idx, 'subsectionText', e.target.value)}
                    />
                    <input
                      className="admin-input"
                      placeholder="Optional Local Tip Callout"
                      value={sec.tip}
                      onChange={(e) => updateSection(idx, 'tip', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick & Visitor Information Fields */}
          <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: '16px' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 700, color: '#073B35' }}>
              Visitor & Quick Information (Omit unverified fields — do not invent)
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '10px' }}>
              <input className="admin-input" placeholder="Location" value={form.quickInfo.location} onChange={(e) => updateQuickInfo('location', e.target.value)} />
              <input className="admin-input" placeholder="Category Label" value={form.quickInfo.categoryLabel} onChange={(e) => updateQuickInfo('categoryLabel', e.target.value)} />
              <input className="admin-input" placeholder="Best Time to Visit" value={form.quickInfo.bestTime} onChange={(e) => updateQuickInfo('bestTime', e.target.value)} />
              <input className="admin-input" placeholder="Opening Hours" value={form.quickInfo.timings} onChange={(e) => updateQuickInfo('timings', e.target.value)} />
              <input className="admin-input" placeholder="Entry Fee" value={form.quickInfo.entryFee} onChange={(e) => updateQuickInfo('entryFee', e.target.value)} />
              <input className="admin-input" placeholder="Visit Duration" value={form.quickInfo.duration} onChange={(e) => updateQuickInfo('duration', e.target.value)} />
              <input className="admin-input" placeholder="Accessibility" value={form.quickInfo.accessibility} onChange={(e) => updateQuickInfo('accessibility', e.target.value)} />
              <input className="admin-input" placeholder="Permits / Booking (if applicable)" value={form.quickInfo.permitInfo} onChange={(e) => updateQuickInfo('permitInfo', e.target.value)} />
              <input className="admin-input" placeholder="Ideal For" value={form.quickInfo.idealFor} onChange={(e) => updateQuickInfo('idealFor', e.target.value)} />
            </div>
          </div>

          {/* How to Reach & Key Attractions */}
          <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: '16px' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 700, color: '#073B35' }}>
              How to Reach (Verified Routes Only)
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px', marginBottom: '14px' }}>
              <input
                className="admin-input"
                placeholder="By Road description"
                value={form.howToReach.road}
                onChange={(e) => setForm((p) => ({ ...p, howToReach: { ...p.howToReach, road: e.target.value } }))}
              />
              <input
                className="admin-input"
                placeholder="By Bus description"
                value={form.howToReach.bus}
                onChange={(e) => setForm((p) => ({ ...p, howToReach: { ...p.howToReach, bus: e.target.value } }))}
              />
              <input
                className="admin-input"
                placeholder="By Train description"
                value={form.howToReach.train}
                onChange={(e) => setForm((p) => ({ ...p, howToReach: { ...p.howToReach, train: e.target.value } }))}
              />
              <input
                className="admin-input"
                placeholder="By Air (optional)"
                value={form.howToReach.air}
                onChange={(e) => setForm((p) => ({ ...p, howToReach: { ...p.howToReach, air: e.target.value } }))}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#073B35' }}>Key Attractions (Max 4)</h4>
              <button
                type="button"
                className="admin-btn admin-btn-outline"
                onClick={() => setForm((p) => ({ ...p, attractions: [...p.attractions, { name: '', description: '', image: '', to: '' }] }))}
              >
                <Plus size={13} /> Attraction
              </button>
            </div>
            {form.attractions.map((attr, idx) => (
              <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr auto', gap: '6px', marginBottom: '6px' }}>
                <input
                  className="admin-input"
                  placeholder="Attraction Name"
                  value={attr.name}
                  onChange={(e) => {
                    const next = [...form.attractions]
                    next[idx] = { ...next[idx], name: e.target.value }
                    setForm((p) => ({ ...p, attractions: next }))
                  }}
                />
                <input
                  className="admin-input"
                  placeholder="Short description"
                  value={attr.description}
                  onChange={(e) => {
                    const next = [...form.attractions]
                    next[idx] = { ...next[idx], description: e.target.value }
                    setForm((p) => ({ ...p, attractions: next }))
                  }}
                />
                <input
                  className="admin-input"
                  placeholder="Explore link (/explore-mangalore/...)"
                  value={attr.to}
                  onChange={(e) => {
                    const next = [...form.attractions]
                    next[idx] = { ...next[idx], to: e.target.value }
                    setForm((p) => ({ ...p, attractions: next }))
                  }}
                />
                <button
                  type="button"
                  className="icon-action-btn delete"
                  onClick={() => setForm((p) => ({ ...p, attractions: p.attractions.filter((_, i) => i !== idx) }))}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Travel Tips & FAQs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', borderTop: '1px solid #E5E7EB', paddingTop: '16px' }}>
            <div>
              <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 700, color: '#073B35' }}>Travel Tips Checklist (One per line)</h4>
              <textarea
                rows="4"
                className="admin-input"
                placeholder="Maintain silence inside worship areas.&#10;Dress modestly covering shoulders and knees."
                value={form.tipsListText}
                onChange={(e) => updateField('tipsListText', e.target.value)}
              />
              <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', margin: '8px 0 4px' }}>
                Nearby Attractions Override (Name | /explore-mangalore/place/... | Distance — optional)
              </label>
              <textarea
                rows="2"
                className="admin-input"
                placeholder="Leave blank to auto-calculate by GPS coordinates"
                value={form.nearbyPlacesText}
                onChange={(e) => updateField('nearbyPlacesText', e.target.value)}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#073B35' }}>Frequently Asked Questions</h4>
                <button
                  type="button"
                  className="admin-btn admin-btn-outline"
                  onClick={() => setForm((prev) => ({ ...prev, faqs: [...prev.faqs, { q: '', a: '' }] }))}
                >
                  <Plus size={13} /> FAQ
                </button>
              </div>
              {form.faqs.map((faq, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '10px', padding: '8px', background: '#F9FAFB', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <input
                      className="admin-input"
                      placeholder="Question"
                      value={faq.q}
                      onChange={(e) => {
                        const next = [...form.faqs]
                        next[idx] = { ...next[idx], q: e.target.value }
                        setForm((prev) => ({ ...prev, faqs: next }))
                      }}
                    />
                    <button
                      type="button"
                      className="icon-action-btn delete"
                      onClick={() => setForm((prev) => ({ ...prev, faqs: prev.faqs.filter((_, i) => i !== idx) }))}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <textarea
                    rows="2"
                    className="admin-input"
                    placeholder="Verified Answer"
                    value={faq.a}
                    onChange={(e) => {
                      const next = [...form.faqs]
                      next[idx] = { ...next[idx], a: e.target.value }
                      setForm((prev) => ({ ...prev, faqs: next }))
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Related Guides, Explore Places, Sources & SEO */}
          <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Related Guide Slugs (comma separated)
              </label>
              <input
                className="admin-input"
                placeholder={allArticles.slice(0, 3).map((a) => a.slug).join(', ')}
                value={form.relatedGuideSlugs}
                onChange={(e) => updateField('relatedGuideSlugs', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Explore Mangalore Place Links (Name | /explore-mangalore/... per line)
              </label>
              <textarea
                rows="2"
                className="admin-input"
                value={form.relatedPlacesText}
                onChange={(e) => updateField('relatedPlacesText', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Sources & Citations (one per line)
              </label>
              <textarea
                rows="2"
                className="admin-input"
                value={form.sourcesText}
                onChange={(e) => updateField('sourcesText', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                SEO Meta Title
              </label>
              <input
                className="admin-input"
                value={form.seo.metaTitle}
                onChange={(e) => updateSeo('metaTitle', e.target.value)}
              />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                SEO Meta Description
              </label>
              <input
                className="admin-input"
                value={form.seo.metaDescription}
                onChange={(e) => updateSeo('metaDescription', e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', borderTop: '1px solid #E5E7EB', paddingTop: '14px' }}>
            <button type="button" className="admin-btn admin-btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn-primary">
              <Save size={15} />
              <span>Save & Persist Guide</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
