# MangaloreTravells — CMS Upgrade Implementation Checklist

Resumable checklist. Update status as phases land. Do **not** mark a phase complete until its end-to-end tests pass.

Legend: `[x]` done · `[~]` in progress · `[ ]` pending · `[!]` blocked

---

## Phase 1 — Audit (COMPLETE)

- [x] Discover all routes (`docs/qa/ROUTE_INVENTORY.md` + `src/App.jsx`).
- [x] Inventory public sections and their data sources.
- [x] Inventory existing admin tabs and backing stores.
- [x] Identify hardcoded content and disconnected admin modules.
- [x] Security review (no auth, no backend, no RBAC).
- [x] Create Git checkpoint (`9203e15`, tag `pre-cms-upgrade-2026-12-04`).
- [x] Back up schemas and seed data (`database/backups/2026-12-04_pre-cms-upgrade/`).
- [x] Write coverage matrix (`docs/admin/ADMIN_CMS_AUDIT_2026-12-04.md`).

**Phase 1 blocker discovered:** no backend/database exists; several admin modules are not read by the public site. A direction decision is required before Phase 2 (see audit §11).

---

## Phase 2 — Foundation, Media Library & Website Pages Manager

- [!] Decide persistence architecture (real backend vs. frontend-only).
- [ ] Add backend/API + database (if approved).
- [ ] Add auth + RBAC + secure sessions (if approved).
- [ ] Implement persistent media storage + server-side upload validation.
- [ ] Central Media Library: grid/list, search, filters, usage, duplicates, unused, missing, bulk upload/safe delete.
- [ ] Image editing: crop, focal point, alt, caption, source, photographer, licence, verification, recommended dimensions.
- [ ] Content model for pages/sections (order, visibility, draft/publish).
- [ ] Website Pages Manager for all 7 main pages + discovered pages.
- [ ] Wire global settings (`mt_site_global_settings` / new API) into Navbar, Footer, Contact, socials, legal.

---

## Phase 3 — Homepage, Destinations & Packages

- [ ] Wire Hero (`Hero.jsx`) to managed slides (desktop/mobile images, text, CTA, order, visibility).
- [ ] Wire Hero transition strip.
- [ ] Wire Destination carousel (featured selection, order, links).
- [ ] Wire Featured packages to `packageService`/API.
- [ ] Wire Travel services (name, icon, image, description, link, order, visibility).
- [ ] Wire Discover Mangalore preview.
- [ ] Wire Travel Journal preview.
- [ ] Wire Trust strip.
- [ ] Destinations: full fields, filters, related, gallery, SEO, publish/archive.
- [ ] Packages: full fields (itinerary, inclusions, pricing, policies, SEO), duplicate/preview/publish/archive.

---

## Phase 4 — Explore Mangalore, Visitor Help Centre & Nearby Destinations

- [ ] Explore categories + subcategories CRUD, icons, hero images, order, counts from published records.
- [ ] Category-specific listing forms (food, beaches, temples, hospitals, transport).
- [ ] Visitor Help Centre: all 12 categories + structured fields (bus routes, hospitals, universities, railway).
- [ ] Nearby destinations: listing + detail management (reuse destination records where appropriate).
- [ ] Wire public Explore Events/Itineraries to service (currently static).

---

## Phase 5 — Travel Journal, Transport, Events & Alerts

- [ ] Article block editor, TOC, reading time, FAQ, related, SEO, scheduling, revisions.
- [ ] Featured guides selection + order.
- [ ] Explore by Topic CRUD, images, order, dynamic counts, no unrelated fallback.
- [ ] Transport groups (Roadways/Railways/Airways/Waterways) structured CMS.
- [ ] Unify event stores; event CRUD + annual/seasonal handling (no invented dates).
- [ ] Travel alerts: severity, source, action, expiry; hide expired from active feed.

---

## Phase 6 — Community, Reviews, Accounts & Enquiries

- [ ] Community moderation: submissions, corrections, photos, stories, news, questions, reviews, comments, reports.
- [ ] Safe apply of approved corrections to directory records.
- [ ] Reviews: moderation, reports, remove spam without rewriting/rating manipulation.
- [ ] Enquiries: unify all sources, status, notes, follow-up, search/filter, authorized export.
- [ ] Customer accounts + status (never expose passwords, protect PII).

---

## Phase 7 — Global Settings, SEO, Content Health & Revisions

- [ ] Header/footer/global editor wired to public UI.
- [ ] Legal pages (Privacy, Terms, Cancellation) editable.
- [ ] SEO Manager per page/category/listing/destination/package/article.
- [ ] Redirects on slug change; dynamic sitemap; valid structured data.
- [ ] Content Health Centre: missing images, broken URLs, missing alt, unverified/outdated, duplicates, missing coords, broken links, missing SEO, expired alerts, empty categories.
- [ ] Revision history + restore for important content.
- [ ] Activity/audit logs.

---

## Phase 8 — Integration & Regression Testing

- [ ] For each content type: create → edit → replace photo → remove photo → save → publish → verify public → refresh → persist → archive/restore.
- [ ] Test real uploads and storage persistence.
- [ ] Test all 7 main pages + every nested route.
- [ ] Verify search, filters, navigation, forms, registration, contributions, reviews, map links.
- [ ] Unauthorized-access and permission tests.
- [ ] Browser console / API / network error checks.
- [ ] `npm run build`, `npm run lint`, type checks, automated tests.
- [ ] Responsive: mobile, tablet, laptop, desktop.
- [ ] Produce final deliverable report.

---

## Current known blockers

1. **No backend/DB** — real persistence, auth, RBAC, server uploads impossible without it.
2. **Static public sections** — many pages ignore admin stores; require rewiring.
3. **No test framework** — automated testing must be set up.
4. **Base64-only media** — quota-limited and per-device.
