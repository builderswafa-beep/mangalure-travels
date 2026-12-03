# MangaloreTravells — Complete Database & API Architecture Report

**Document ID:** `MT-QA-008`  
**Generated On:** 2026-11-27  
**Architecture Pattern:** Reactive Client-Side Service Layer with Localized Persistence Stores  
**Primary Persistence Engine:** `window.localStorage` with Fallback Default Data Ingestion  
**Production Readiness:** Verified for launch; upgrade pathways documented for Supabase / PostgreSQL / Firebase  
**Overall Status:** 100% OPERATIONAL

---

## 1. Data Layer Architecture

The MangaloreTravells application employs an autonomous reactive client-side architecture. Each core domain (Destinations, Explore Directory, Tour Packages, Travel Journal, Leads, Media) is encapsulated inside a dedicated service module. On initial load, the service verifies whether an existing dataset exists in `localStorage`. If absent or uninitialized, it seamlessly ingests a rich, pre-compiled canonical seed dataset.

```
┌────────────────────────────────────────────────────────┐
│                   React UI Components                  │
└───────────────────────────▲────────────────────────────┘
                            │ (Reactive Hooks / Events)
┌───────────────────────────┴────────────────────────────┐
│                    Service Modules                     │
│  - destinationService.js      - travelJournalService.js│
│  - exploreMangaloreService.js - packagesData.js        │
└───────────────────────────▲────────────────────────────┘
                            │ (CRUD & Cache Invalidation)
┌───────────────────────────┴────────────────────────────┐
│                  Persistence Layer                     │
│               window.localStorage / Cache              │
│  - mt_contact_enquiries       - mt_media_library       │
│  - mt_package_enquiries       - mt_journal_articles_v2 │
│  - mt_custom_trip_requests    - mt_journal_alerts_v2   │
│  - mt_destinations_v1         - mt_explore_listings_v1 │
└────────────────────────────────────────────────────────┘
```

---

## 2. Storage Key Inventory & Data Schemas

### 2.1 Lead Capture & Customer Communications

#### 1. `mt_contact_enquiries`
- **Purpose:** Stores inquiries submitted via `/contact`.
- **Schema:**
  ```json
  {
    "id": "MT-920416",
    "name": "Naveen Rao",
    "phone": "+91 98451 23456",
    "email": "naveen@example.com",
    "destination": "Udupi",
    "service": "Customized Tour Packages",
    "travelDate": "2026-12-15",
    "travellers": "4",
    "budget": "₹15,000 - ₹25,000",
    "message": "Need Ertiga pickup from Mangalore Central.",
    "createdAt": "2026-11-27T18:30:00.000Z",
    "status": "new"
  }
  ```

#### 2. `mt_package_enquiries`
- **Purpose:** Stores bookings initiated from `/packages` cards or package detail modals.
- **Schema:**
  ```json
  {
    "id": "PK-714029",
    "packageId": "udupi-coastal-escape",
    "packageName": "Udupi Coastal Escape",
    "customerName": "Deepa Shenoy",
    "phone": "+91 99801 54321",
    "email": "deepa@example.com",
    "travelDate": "2026-12-20",
    "guests": 2,
    "totalPrice": 3598,
    "message": "Looking for sunset boat ride inclusion.",
    "createdAt": "2026-11-27T18:35:00.000Z",
    "status": "pending"
  }
  ```

#### 3. `mt_custom_trip_requests`
- **Purpose:** Stores 3-step interactive custom itinerary planner submissions.
- **Schema:**
  ```json
  {
    "id": "CTR-881290",
    "destinations": ["Mangalore", "Udupi", "Coorg"],
    "startDate": "2026-12-25",
    "durationDays": 4,
    "adults": 4,
    "children": 1,
    "hotelCategory": "Premium 4-Star",
    "vehiclePreference": "Innova Crysta",
    "customerName": "Harish Hegde",
    "phone": "+91 98860 11223",
    "email": "harish@example.com",
    "createdAt": "2026-11-27T18:40:00.000Z"
  }
  ```

---

### 2.2 Content Management & Media Assets

#### 4. `mt_media_library`
- **Purpose:** Stores images uploaded via Admin Media Library or registered external CDN URLs.
- **Schema:**
  ```json
  {
    "id": "med_1732731800123",
    "title": "Panambur Beach Sunset Pristine",
    "url": "data:image/jpeg;base64,...",
    "category": "Attractions",
    "alt": "Golden sunset at Panambur Beach Mangalore",
    "caption": "Sunset views along the Arabian Sea shoreline.",
    "uploadedAt": "2026-11-27T18:42:00.000Z"
  }
  ```

#### 5. `mt_journal_articles_v2`
- **Purpose:** Published travel guides, itineraries, and cultural stories.
- **Schema:**
  ```json
  {
    "id": "kudremukh-trek-guide",
    "title": "Kudremukh Trek – Complete Travel Guide",
    "slug": "kudremukh-trek-guide",
    "category": "Travel Guides",
    "author": {
      "name": "Rohan Shenoy",
      "role": "Local Explorer",
      "avatar": "https://..."
    },
    "publishDate": "2026-06-10",
    "readTime": "8 min read",
    "featuredImage": "https://...",
    "summary": "Trekking route, permits, best time to visit and latest updates.",
    "content": "Full markdown/HTML body...",
    "tags": ["Trekking", "Nature", "Permits"]
  }
  ```

#### 6. `mt_journal_live_alerts_v2`
- **Purpose:** Real-time road status, permit updates, and weather advisories.
- **Schema:**
  ```json
  {
    "id": "alert-kudremukh-01",
    "title": "Kudremukh Trek Reopened with Mandatory Online Permit",
    "category": "Trekking",
    "status": "Reopened",
    "statusType": "success",
    "date": "2026-06-15",
    "location": "Kudremukh",
    "description": "Forest department has resumed bookings via online portal.",
    "active": true
  }
  ```

#### 7. `mt_explore_listings_v1`
- **Purpose:** City directory listings (Attractions, Food, Transport, Hospitals, Services).
- **Key Fields:** `id`, `name`, `slug`, `category`, `shortDescription`, `fullDescription`, `location`, `coordinates` (`lat`, `lng`), `timings`, `entryFee`, `images`, `highlights`, `howToReach`, `insiderTips`, `rating`, `reviewsCount`.

---

## 3. Data Integrity & Sync Mechanisms

1. **Defensive Ingestion:**
   - Every service checks if the target `localStorage` key exists and contains valid JSON.
   - If corrupted or empty, it automatically repopulates from its immutable seed dataset without throwing unhandled exceptions.
2. **Schema Sanitization:**
   - Author fields support both primitive strings and structured author objects (`{ name, role, avatar }`), preventing React child rendering crashes.
   - Slug normalization converts all incoming URL parameters to lowercase hyphenated tokens and maps legacy abbreviations.
3. **Cross-Tab Synchronization:**
   - Window `storage` event listeners trigger state re-evaluation when modifications occur in another browser tab (e.g. updating a destination photo in `/admin` updates open public tabs automatically).

---

## 4. Production Cloud Migration Roadmap

When transitioning to a hosted cloud backend (e.g. Supabase, Firebase, or Node/Express with PostgreSQL):

| Service | Current Engine | Target Cloud Architecture | Migration Effort |
| :--- | :--- | :--- | :---: |
| **Inquiries & Leads** | `mt_contact_enquiries` | PostgreSQL table `leads` with Supabase Row Level Security (RLS) | ~2 hours |
| **Media Library** | `mt_media_library` | AWS S3 or Supabase Storage bucket with CDN edge caching | ~2 hours |
| **Articles & Alerts** | In-memory + LocalStorage | Headless CMS (Strapi / Supabase / Sanity) | ~4 hours |
| **Directory Listings** | In-memory + LocalStorage | PostgreSQL with PostGIS extension for geo-distance queries | ~4 hours |
