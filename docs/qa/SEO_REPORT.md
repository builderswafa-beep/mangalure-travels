# MangaloreTravells — Complete Technical SEO & Discovery Report

**Document ID:** `MT-QA-011`  
**Generated On:** 2026-11-27  
**Canonical Domain:** `https://mangaloretravells.com`  
**Primary Keywords:** Mangalore travel packages, coastal Karnataka tours, Udupi Bekal tour, Mangalore city guide, beaches near Mangalore, Kudremukh trek permit  
**Indexation Status:** READY FOR CRAWL (Robots, Sitemap, Meta, OpenGraph & JSON-LD Verified)

---

## 1. Technical SEO Asset Verification

### 1.1 Search Engine Directives (`public/robots.txt`)
- **Location:** `https://mangaloretravells.com/robots.txt`
- **Contents:**
  ```txt
  User-agent: *
  Allow: /
  Disallow: /admin/
  Disallow: /admin/*

  Sitemap: https://mangaloretravells.com/sitemap.xml
  ```
- **Validation:** Disallows administrative routes from indexing while providing public crawlers full access to destinations, packages, explore listings, and travel journal guides. References canonical XML sitemap.

---

### 1.2 XML Sitemap (`public/sitemap.xml`)
- **Location:** `https://mangaloretravells.com/sitemap.xml`
- **Format:** Standard XML `urlset` with `xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`
- **Index Count:** 32+ URLs including:
  - Homepage (`priority: 1.0`, `changefreq: daily`)
  - Destinations Portal & Top Slugs (Udupi, Coorg, Gokarna, Chikmagalur, Bekal, Murudeshwar) (`priority: 0.9`)
  - Tour Packages & Custom Planner (`priority: 0.9`)
  - Explore Mangalore City Guide, Categories & Key Attractions (`priority: 0.85`)
  - Travel Journal & Guides (`priority: 0.8`)
  - Why Us & Contact Pages (`priority: 0.7`)

---

## 2. On-Page Metadata & Social Sharing Tags

### 2.1 Global Meta Tags (`index.html`)
```html
<title>MangaloreTravells | Curated Coastal Tours & City Guide</title>
<meta name="description" content="Discover coastal Karnataka with MangaloreTravells. Curated tour packages, customized itineraries, comprehensive Mangalore city directory, travel journal, and local taxi assistance." />
<meta name="keywords" content="Mangalore travel packages, Mangalore tourism, Udupi tours, Bekal fort trip, Gokarna beach trek, Kudremukh travel guide, Mangalore city guide, car rental Mangalore" />
<meta name="author" content="MangaloreTravells" />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://mangaloretravells.com/" />
<meta name="theme-color" content="#073B35" />
```

### 2.2 Open Graph (Facebook / WhatsApp / LinkedIn Preview)
```html
<meta property="og:type" content="website" />
<meta property="og:url" content="https://mangaloretravells.com/" />
<meta property="og:title" content="MangaloreTravells | Curated Coastal Tours & City Guide" />
<meta property="og:description" content="Explore pristine beaches, historic temples, and scenic hill stations from Mangalore with bespoke tour packages and authentic local guidance." />
<meta property="og:image" content="https://mangaloretravells.com/assets/panambur_pristine-KlkHUiH4.jpg" />
<meta property="og:site_name" content="MangaloreTravells" />
```

### 2.3 Twitter Card Metadata
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@mangaloretravells" />
<meta name="twitter:title" content="MangaloreTravells | Coastal Karnataka Tours" />
<meta name="twitter:description" content="Curated tour packages and local city guide for Mangalore and coastal Karnataka." />
<meta name="twitter:image" content="https://mangaloretravells.com/assets/panambur_pristine-KlkHUiH4.jpg" />
```

---

## 3. Schema.org Structured Data (JSON-LD)

Implemented directly inside `index.html` to generate Google Rich Snippets for the business:

```json
{
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "MangaloreTravells",
  "url": "https://mangaloretravells.com",
  "logo": "https://mangaloretravells.com/logo.png",
  "image": "https://mangaloretravells.com/assets/panambur_pristine-KlkHUiH4.jpg",
  "description": "Premium travel agency and city guide specializing in coastal Karnataka, Udupi, Coorg, Gokarna, and Bekal.",
  "telephone": "+918242497890",
  "email": "info@mangaloretravells.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Hampankatta",
    "addressLocality": "Mangalore",
    "addressRegion": "Karnataka",
    "postalCode": "575001",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 12.9141,
    "longitude": 74.8560
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "08:00",
      "closes": "20:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "09:00",
      "closes": "18:00"
    }
  ],
  "priceRange": "₹₹",
  "currenciesAccepted": "INR",
  "paymentAccepted": "Cash, Credit Card, UPI, Net Banking"
}
```

---

## 4. Local SEO & Geographic Optimization

1. **City & Coastal Geo-Targeting:**
   - Content incorporates authoritative local geographical terms (Tulunadu, Karavali, Hampankatta, State Bank, Kudroli, Kadri, Surathkal, Someshwar, Ullal, Pilikula).
2. **Internal Linking Architecture:**
   - High degree of contextual cross-linking:
     - Destination pages link directly to matching Tour Packages.
     - Travel Journal articles link to relevant Explore Mangalore attractions.
     - Attraction detail pages provide directions, distance, and booking CTAs.
