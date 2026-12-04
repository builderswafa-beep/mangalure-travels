# MangaloreTravells — Admin / CMS Audit & Coverage Matrix

**Document ID:** `MT-ADMIN-AUDIT-001`
**Date:** 2026-12-04
**Checkpoint tag:** `pre-cms-upgrade-2026-12-04`
**Scope:** Full audit of public site, admin panel, data layer, media, and security before the CMS upgrade.

---

## 1. Executive Summary

The project is **not** a Next.js application and has **no backend server, API layer, or live SQL database**. It is a **Vite + React 19 single-page application (SPA)** whose data is either:

1. **Static module imports** from `src/data/*.js` (compiled into the bundle), or
2. **Browser `localStorage`** written/read by a handful of service modules.

The existing `/admin` dashboard (`src/pages/AdminDashboardPage.jsx`, ~5,360 lines) is a large client-side panel. Several modules are genuinely functional against `localStorage`. **However, many public sections render directly from static `src/data` imports and never read the admin-managed stores.** In addition, the global settings module writes to `localStorage` but no public component reads that key, so those edits do not reach the website.

This means the request "manage the entire public website from the admin panel without editing code" is **not currently achievable by editing the existing admin panel alone**. It requires either (a) wiring every public section to a shared content layer, or (b) introducing a real backend + database + API (the architecture the brief assumes).

**No destructive changes were made.** A Git checkpoint and a content/schema backup were created (see §10).

---

## 2. Actual Architecture (verified)

| Layer | Reality | Implication |
| :--- | :--- | :--- |
| Framework | Vite 8 + React 19 + React Router 7 | Not Next.js; no server components, no API routes |
| Backend | **None** (no Express/Nest/Next API, no server in repo) | No server-side auth, no server uploads, no shared persistence |
| Database | **None live.** 3 unused `.sql` schema files in `database/` | Schemas are aspirational, not connected |
| Persistence | `window.localStorage` per browser + static seed data | Per-device only; lost/changed per browser; not shared across users; not deployment-persistent |
| Media | Base64 data URLs / external URLs in `localStorage`; bundled `src/assets` | No persistent object storage (not S3/Supabase/disk) |
| Auth | **None.** `/admin` is open to anyone; users list is a `localStorage` demo array; no password check | Any visitor can open `/admin` and edit/delete content |
| Server-side roles | **None** | All "roles" are cosmetic dropdowns in a `localStorage` array |
| Tests | No unit/integration/e2e framework configured; only `oxlint` | "Automated tests" in QA docs were not runnable here |

### Data source map (public pages)

| Public area | Reads from | Admin-wired? |
| :--- | :--- | :--- |
| Homepage Hero | `src/data/destinations.js` (static) | **No** |
| Hero transition strip | hardcoded in component | **No** |
| Destination carousel | `src/data/carouselDestinations.js` (static) | **No** |
| Featured packages | `src/data/packagesData.js` (static) | **No** (admin edits `packageService` store, page ignores it) |
| Travel services | `src/data/servicesData.js` (static) | **No** |
| Discover Mangalore gateway | hardcoded text + bundled images | **No** |
| Travel Journal preview | `src/data/travelGuidesData.js` / hardcoded | **Partial** |
| Trust strip | hardcoded | **No** |
| Footer | `src/data/footerData.js` (static) | **No** |
| Destinations page/detail | `destinationService` + static `destinationsData`/`packagesData` | **Partial** (mixed) |
| Packages page/detail | `src/data/packagesData.js` (static) | **No** |
| Explore Mangalore | `exploreMangaloreService` (localStorage) + static assets | **Partial/Yes** |
| Visitor Help Centre | `src/data/visitorHelpCenterData.js` (static) | **No** |
| Explore Events | `src/data/exploreDiscoveryData.js` (static) | **No** (admin edits a different events store) |
| Nearby Destinations | `nearbyDestinationService` (localStorage) | **Yes** |
| Travel Journal pages | `travelJournalService` (localStorage) | **Yes (partial)** |
| Why Us | hardcoded + bundled assets | **No** |
| Contact | hardcoded + `footerData` + bundled assets | **No** |
| Header/Navbar | static/hardcoded | **No** |

---

## 3. Critical Findings (blockers to the stated goal)

| ID | Finding | Severity | Evidence |
| :--- | :--- | :--- | :--- |
| G1 | No backend/database; persistence is per-browser `localStorage` | **Critical** | `src/services/*.js`, `docs/qa/DATABASE_API_REPORT.md` |
| G2 | `/admin` has no authentication; anyone can access and modify | **Critical** | `App.jsx:265`, `AdminDashboardPage.jsx` |
| G3 | Global settings (`mt_site_global_settings`) are written by admin but read by no public component | **High** | Only referenced in `AdminDashboardPage.jsx` |
| G4 | Packages, Hero, Carousel, Services, Visitor Help, Footer, Why Us, Contact are static/hardcoded and not admin-wired | **High** | Static imports listed in §2 |
| G5 | Media "uploads" are Base64 in `localStorage` (quota-limited, per-device); no real storage | **High** | `imageAssetService.js`, admin media tab |
| G6 | Admin "users/roles" are a fake in-memory/`localStorage` list; no passwords, sessions, or server checks | **Critical** | `AdminDashboardPage.jsx:76-91` |
| G7 | Multiple admin tabs duplicate concepts (e.g. `images` vs `media`, two event stores) | **Medium** | Nav has 14 tabs; `media` tab exists but is unreachable from nav |
| G8 | No server-side validation, sanitization, CSRF, rate limiting, or audit logging | **Critical** | Entire app is client-side |
| G9 | Public forms store leads only in the submitting browser's `localStorage`; the owner never receives them from another device | **High** | `ContactPage.jsx`, enquiry stores |
| G10 | Admin dashboard is a horizontal scrolling tab bar, not the requested grouped collapsible sidebar | **Medium** | `AdminDashboardPage.jsx:1266` |

---

## 4. Coverage Matrix — Main Public Pages

Status legend: **WIRED** = public page reads admin-managed data; **PARTIAL** = some parts wired; **STATIC** = hardcoded/static, admin has no effect; **MISSING** = no admin option.

### 4.1 Home (`/`)

| Section | Content source | Admin option today | Missing | Required work | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero (slides, images, headings, CTAs) | `data/destinations.js` static | None | All hero fields & slides | Content store + wire `Hero.jsx` | MISSING |
| Hero→Destination transition | hardcoded | None | Items/text/images | Store + wire | MISSING |
| Destination carousel | `data/carouselDestinations.js` | None | Cards/order/links | Store + wire | MISSING |
| Popular tour packages | `data/packagesData.js` | Packages tab (different store) | Featured selection wired to page | Point page at `packageService` | STATIC |
| Travel services | `data/servicesData.js` | None | Services CRUD | Store + wire | MISSING |
| Discover Mangalore preview | hardcoded + bundled images | None | Cards/images/heading/CTA | Store + wire | MISSING |
| Travel Journal preview | mixed static | Journal tab (partial) | Featured selection | Wire preview | PARTIAL |
| Trust strip | hardcoded | None | Items/visibility | Store + wire | MISSING |
| Footer | `data/footerData.js` | Settings tab (not read) | Nav/footer links, socials, legal | Global settings read by footer | STATIC |

### 4.2 Destinations (`/destinations`, `/destinations/:slug`)

| Section | Source | Admin option today | Missing | Status |
| :--- | :--- | :--- | :--- | :--- |
| Destination records | `destinationService` (localStorage) + static `destinationsData` | Destinations tab (partial CRUD) | Gallery, filters data, SEO, related, publish state | PARTIAL |
| Filters/search | derived from data | None | Filter taxonomy management | PARTIAL |
| Detail page enrichment | `destinationsData` + `packagesData` | Partial | Wire entirely to service; itinerary/gallery | PARTIAL |

### 4.3 Packages (`/packages`, `/packages/:slug`, `/customize-package`)

| Section | Source | Admin option today | Missing | Status |
| :--- | :--- | :--- | :--- | :--- |
| Package catalogue | static `packagesData.js` | Packages tab edits `packageService` store | **Page not reading admin store**; itinerary/inclusions/gallery/SEO | STATIC |
| Filters/categories | static | None | Category & filter management | MISSING |
| Customize Package | static `customPackageData.js` | None | Planner options management | MISSING |

### 4.4 Explore Mangalore (`/explore`, `/explore-mangalore`, categories, places, food, bus, services, events, interests, nearby, itineraries, map, contribute)

| Section | Source | Admin option today | Missing | Status |
| :--- | :--- | :--- | :--- | :--- |
| Hero / search chips | `exploreMangaloreService` + `mt_explore_cms_v1` | Settings tab | Extended hero controls | PARTIAL |
| Categories/listings | `exploreMangaloreService` (localStorage) | Listings/categories tabs | Category-specific forms, verification, SEO, galleries | PARTIAL |
| Cuisine/dishes | `exploreMangaloreService` seeds | Limited | Full dish CRUD via admin | PARTIAL |
| Bus routes | `exploreMangaloreService` | Bus Routes tab | Structured fields/verification | WIRED (basic) |
| Events & festivals | **static `exploreDiscoveryData.js`** | Admin edits a *different* events store | Wire public events to service | STATIC |
| Visitor Help Centre (12 categories) | **static `visitorHelpCenterData.js`** | None | Entire CMS module | MISSING |
| Nearby destinations | `nearbyDestinationService` (localStorage) | Nearby editor modal | Full listing + detail management | WIRED (partial) |
| Itineraries | static `exploreDiscoveryData.js` | None | CMS module | MISSING |
| City map | `exploreMangaloreService` | Indirect | Coordinate completeness tools | PARTIAL |
| Community contributions | `exploreMangaloreService` | Submissions/corrections tabs | Moderation workflow, attachments | WIRED (partial) |

### 4.5 Travel Journal (`/travel-journal` and all nested routes)

| Section | Source | Admin option today | Missing | Status |
| :--- | :--- | :--- | :--- | :--- |
| Hero / categories / trends | `travelJournalService` | Journal tab | Full section-by-section CMS | WIRED (partial) |
| Articles editor | `travelJournalService` + editor modal | Journal tab | Block editor, revisions, scheduling, SEO, redirects | PARTIAL |
| Live alerts | `travelJournalService` | Journal tab | Expiry enforcement, severity workflow | PARTIAL |
| Events | `travelJournalService` | Journal tab | Event CMS integration | PARTIAL |
| Topics | `travelJournalService` | Journal tab | Topic image/order management | PARTIAL |
| Transport | `travelJournalService` | Journal sub-tab | Structured transport groups | PARTIAL |
| Community & reviews | `travelJournalService` | Journal moderation | Full moderation + reported content | PARTIAL |

### 4.6 Why Us (`/why-us`) — **fully hardcoded**
Hero, story, benefits, process, cards, CTAs and images are in `WhyUsPage.jsx` + bundled assets. No admin option. **MISSING**

### 4.7 Contact (`/contact`) — **hardcoded**
Heading, description, office, phones, WhatsApp, email, hours, map, form options are hardcoded (plus static `footerData`). No admin option. Leads persist to the visitor's own `localStorage`. **MISSING / broken for owner**

### 4.8 Additional public pages discovered
- `/explore-mangalore/visitor-help*`, `/explore/services*` → static `visitorHelpCenterData.js` (MISSING admin)
- `/explore-mangalore/itineraries*` → static `exploreDiscoveryData.js` (MISSING)
- `/explore-mangalore/events*` → static `exploreDiscoveryData.js` (MISSING)
- `/explore/contribute` → localStorage contributions (PARTIAL)
- `/404` and alias routes → no content to manage

---

## 5. Existing Admin Modules (retained)

| Tab (`activeTab`) | Backing store | Reality |
| :--- | :--- | :--- |
| `overview` | aggregates services | Live counts from services (not static pages) |
| `reports` | `analyticsService` | Derives from lead stores |
| `images` | `imageAssetService` (`mt_site_visual_assets_v2`) | Asset registry + replace/reset |
| `packages` | `packageService` (`mt_packages_catalog_v2`) | CRUD works, but public pages don't read it |
| `destinations` | `destinationService` | Partial CRUD |
| `listings` | `exploreMangaloreService` | CRUD works |
| `submissions` | `exploreMangaloreService` | Approve/reject works |
| `corrections` | `exploreMangaloreService` | Approve/reject works |
| `busRoutes` | `exploreMangaloreService` | CRUD works |
| `events` | `exploreMangaloreService` events | Works, but public Explore Events uses static data |
| `journal` | `travelJournalService` | Articles/alerts/events/topics/reviews/posts |
| `enquiries` | lead keys | Aggregates leads |
| `users` | `mt_admin_users_v1` | **Fake** (no auth) |
| `settings` | `mt_site_global_settings`, `mt_explore_cms_v1` | Writes only; mostly not read publicly |
| `media` (unreachable from nav) | `mt_media_library` | Upload/replace, Base64 |

---

## 6. Security Findings

- **No authentication** on `/admin`. Add login + server-side authorization before ANY real deployment.
- **No password hashing, sessions, or role enforcement.** The "Users & Permissions" UI is a demo list.
- **No server-side validation or sanitization.** Rich text is rendered as HTML in places → stored XSS risk.
- **No CSRF/rate-limiting/audit logging.** All mutations are client-side.
- **PII exposure.** Enquiries (names, phones, emails) live in `localStorage` on the device.
- **Uploads unvalidated.** Base64 blobs are accepted client-side with no type/size enforcement beyond the input accept attribute.
- Secrets: no `.env`/keys present in the repo (good). `robots.txt` disallows `/admin` but that is not access control.

---

## 7. What "done" requires (architecture recommendation)

To satisfy the brief (server-persistent, cross-device, secure, real media storage), the recommended path is:

1. **Add a backend** (Node/Express or a BaaS such as Supabase) with:
   - `content_pages`, `content_sections`, `media_assets`, `destinations`, `packages`, `explore_categories`, `explore_listings`, `visitor_help`, `nearby_destinations`, `journal_articles`, `journal_topics`, `events`, `alerts`, `reviews`, `community_submissions`, `enquiries`, `users`, `roles`, `settings`, `revisions`, `redirects`, `audit_logs`.
   - Auth (hashed passwords, secure sessions/JWT), RBAC middleware, upload validation, sanitization, rate limits.
   - Object storage for images (S3/Supabase Storage or persistent server disk — NOT `localStorage`).
2. **Migrate** the static `src/data` seeds and existing `localStorage` into the DB (idempotent, non-destructive).
3. **Rewire** every public section to fetch from the API (or the new content layer), preserving current designs.
4. **Build** the grouped collapsible admin sidebar + Website Pages Manager + Media Library + Content Health + SEO + revisions.

This is a multi-phase build. Phases 2–8 of the brief cannot be truthfully marked complete without step 1–3.

---

## 8. Coverage Matrix — Prompt Requirements vs Current State

| Requirement group | Current state | Gap |
| :--- | :--- | :--- |
| 2. Dashboard + real stats + quick actions | Partial (stats from services, 14 tabs) | Grouped sidebar, full quick actions, real totals across static pages |
| 3. Website Pages Manager (all pages/sections) | Absent | Entire module + content model |
| 4. Complete image CMS + central media library | Partial (Base64 registry) | Real storage, usage tracking, safe delete, crop/focal, verification |
| 5. Homepage management | Mostly absent (static) | Wire all 8 homepage sections |
| 6. Destinations management | Partial | Full fields + public wiring |
| 7. Packages management | Admin CRUD exists but disconnected | Rewire pages; full fields |
| 8. Explore Mangalore CMS | Partial | Category-specific forms, all categories, verification |
| 9. Visitor Help Centre (12 cats) | Absent (static data) | Entire module |
| 10. Nearby Destinations | Mostly wired | Full field set |
| 11. Explore additional sections | Absent/static | Cuisine, interests, events, itineraries CMS |
| 12. Travel Journal CMS | Partial | Full editor, topics, featured, transport |
| 13. Transport info | Partial | Structured groups |
| 14. Events + alerts | Partial | Unify stores, expiry |
| 15. Community moderation | Partial | Full workflow |
| 16. Reviews | Partial | Moderation/reporting |
| 17. Why Us CMS | Absent (hardcoded) | Store + wire |
| 18. Contact CMS | Absent (hardcoded) | Store + wire |
| 19. Enquiries/accounts | Partial/fake | Real accounts, export, notes |
| 20. Header/footer/global | Partial (not read) | Wire settings to Navbar/Footer/Contact |
| 21. SEO Manager | Absent | Metadata/redirects/sitemap |
| 22. Content Health | Partial (image audit only) | Full health checks |
| 23. Editing UX (revisions etc.) | Partial | Revisions, bulk, drafts |
| 24. Admin design system | Partial | Grouped sidebar, responsive CMS |
| 25. DB + synchronization | Absent | Requires backend |
| 26. Security/RBAC | Absent | Requires backend |
| 27. Performance | OK-ish | Pagination/optimized images |
| 28. Phased order | Started (Phase 1) | Phases 2–8 pending |
| 29. End-to-end testing | Not runnable | Needs test setup |
| 30. Acceptance criteria | Not met | Blocked on backend + wiring |

---

## 9. Risks & constraints

- Rewiring public pages to a service **without** first migrating data can cause blank pages if stores are empty. Fallback-to-seed behavior must be preserved.
- Base64 images in `localStorage` can exceed quota (~5 MB) and break saves. Real uploads are required.
- Two event stores and two image stores already diverge; must consolidate, not duplicate.
- Do not delete `src/data` seeds until a DB is populated and verified.

---

## 10. Checkpoint & backup performed

- Git checkpoint commit: `9203e15` — "Checkpoint: capture WIP before CMS upgrade".
- Git annotated tag: `pre-cms-upgrade-2026-12-04`.
- Backup folder: `database/backups/2026-12-04_pre-cms-upgrade/`
  - `sql/` — all three existing schema files.
  - `seed-data/` — all current `src/data/*` seed modules.
  - `README.md` — what is backed up and the `localStorage` key inventory.
- No database was reset or deleted (there is no live DB to reset).

---

## 11. Inputs required before Phases 2–8

1. **Decision:** introduce a real backend/DB (recommended), or continue frontend-only `localStorage` (fast but does not meet persistence/security criteria).
2. If backend: hosting/runtime preference (Node + SQLite/Postgres vs Supabase/Firebase) and image storage target.
3. Confirmation that static `src/data` seeds may be migrated into the DB (non-destructively).
4. Confirm whether the public site may be rewired section-by-section (visuals preserved) as each phase lands.
