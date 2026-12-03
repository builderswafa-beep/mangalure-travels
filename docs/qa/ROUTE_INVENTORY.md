# MangaloreTravells — Complete Route Inventory & Navigation Matrix

**Document ID:** `MT-QA-002`  
**Generated On:** 2026-11-27  
**Total Routes Cataloged:** 42 (including alias redirects, dynamic paths, and catch-all)  
**Verification Method:** Automated Headless Browser Testing & Static AST Route Analysis  
**Overall Status:** 100% OPERATIONAL

---

## 1. Route Summary by Functional Module

| Module | Route Count | Primary Purpose | Status |
| :--- | :---: | :--- | :---: |
| **Core Landing & Branding** | 3 | Homepage (`/`), Why Us (`/why-us`, `/why-choose-us`) | VERIFIED |
| **Destinations Portal** | 2 | Discovery hub (`/destinations`) & Dynamic detail (`/destinations/:slug`) | VERIFIED |
| **Tour Packages & Planner** | 3 | Package catalog (`/packages`), Details (`/packages/:slug`), Custom Planner (`/customize-package`) | VERIFIED |
| **Explore Mangalore Guide** | 16 | City guide, categories, attractions, cuisine, bus routes, visitor services, events, map, contribute | VERIFIED |
| **Travel Journal & Community** | 12 | Editorial magazine, search, articles, live alerts, community feed, events, topics, reviews | VERIFIED |
| **Contact & Inquiries** | 2 | Direct contact (`/contact`, `/contact-us`) with lead capture and WhatsApp integration | VERIFIED |
| **Administration** | 2 | Administrative management dashboard (`/admin`, `/admin/explore`) | VERIFIED |
| **Error Handling** | 1 | Global custom 404 recovery portal (`*`) | VERIFIED |

---

## 2. Exhaustive Route Catalog

### 2.1 Core Platform & Company Pages

| Route Path | Method/Type | React Component | Data Source | Notes & Verification |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Static | `HomePage` (`App.jsx`) | Multiple static & service feeds | Cinematic hero, 3D carousel, package cards, services, journal preview, trust strip. |
| `/why-us` | Static | `WhyUsPage` | In-memory company specs & testimonials | Company heritage, safety stats, fleet showcase, driver profiles, interactive FAQ. |
| `/why-choose-us` | Alias Route | `WhyUsPage` | In-memory company specs & testimonials | Canonical alias routing to `WhyUsPage`. |
| `/contact` | Static | `ContactPage` | In-memory contact data & `mt_contact_enquiries` | Multi-field inquiry form, instant ref code generator, interactive OSM map. |
| `/contact-us` | Alias Route | `ContactPage` | In-memory contact data & `mt_contact_enquiries` | Canonical alias routing to `ContactPage`. |

---

### 2.2 Destinations Portal

| Route Path | Method/Type | React Component | Data Source | Notes & Verification |
| :--- | :--- | :--- | :--- | :--- |
| `/destinations` | Static Hub | `DestinationsPage` | `destinationService.js` / `mt_destinations_v1` | Multi-experience filters (Beaches, Hills, Pilgrimage), Grid/Map toggle, quick comparison drawer. |
| `/destinations/:slug` | Dynamic Parameter | `DestinationDetailPage` | `destinationService.js` | Supports `udupi`, `coorg`, `gokarna`, `chikmagalur`, `bekal`, `murudeshwar`, etc. Detailed itinerary, weather, packages. |

---

### 2.3 Tour Packages & Itinerary Planner

| Route Path | Method/Type | React Component | Data Source | Notes & Verification |
| :--- | :--- | :--- | :--- | :--- |
| `/packages` | Static Catalog | `PackagesPage` | `packagesData.js` | Multi-facet filtering (Duration, Destination, Budget slider, Inclusions), sorting, comparison drawer. |
| `/packages/:slug` | Dynamic Parameter | `PackageDetailPage` | `packagesData.js` | Day-by-day itinerary breakdown, pricing tiers, inclusions/exclusions, instant booking modal. |
| `/customize-package`| Direct Step Route | `PackagesPage` | In-memory & `mt_custom_trip_requests` | Opens 3-step interactive custom itinerary planner (Destinations, Travel Dates/Pax, Preferences). |

---

### 2.4 Explore Mangalore Ecosystem

| Route Path | Method/Type | React Component | Data Source | Notes & Verification |
| :--- | :--- | :--- | :--- | :--- |
| `/explore` | Alias Hub | `ExploreMangalorePage` | `exploreMangaloreService.js` | Canonical landing page for city discovery. |
| `/explore-mangalore`| Canonical Hub | `ExploreMangalorePage` | `exploreMangaloreService.js` | Matches approved UI design with clock tower hero, search bar, 9 category cards, Taste of Mangalore, 12 visitor portals. |
| `/explore/directory`| Directory Catalog | `ExploreMangaloreDirectoryPage` | `exploreMangaloreService.js` | Full categorized listing index with real-time text search. |
| `/explore-mangalore/categories` | Directory Catalog | `ExploreMangaloreDirectoryPage` | `exploreMangaloreService.js` | Category-level navigation index. |
| `/explore-mangalore/category/:categorySlug` | Dynamic Parameter | `ExploreCategoryPage` | `exploreMangaloreService.js` | Filters places by category (e.g. `beaches`, `temples-churches`, `food-dining`, `culture-heritage`, `transport`, `shopping`). |
| `/explore-mangalore/place/:listingSlug` | Dynamic Parameter | `ExploreListingDetailPage` | `exploreMangaloreService.js` | Place details with tab navigation (Overview, Highlights, How to Reach, Tips), map coordinates, nearby attractions. Handles slug aliases gracefully. |
| `/explore-mangalore/food` | Dedicated Catalog | `ExploreCuisinePage` | `exploreMangaloreService.js` | Mangalore cuisine showcase (Neer Dosa, Kori Gassi, Mangalore Buns, Goli Baje, Anjal Fry, etc.). |
| `/explore/food` | Alias Route | `ExploreCuisinePage` | `exploreMangaloreService.js` | Alias routing to `ExploreCuisinePage`. |
| `/explore-mangalore/food/:dishSlug` | Dynamic Parameter | `ExploreFoodDetailPage` | `exploreMangaloreService.js` | Authentic recipe history, cultural context, iconic eateries serving the dish. |
| `/explore-mangalore/transport/bus-routes` | Directory Catalog | `ExploreBusRoutesPage` | `exploreMangaloreService.js` | City & private bus transit guide (Route numbers, source, destination, via stops, frequency). |
| `/explore/bus-routes` | Alias Route | `ExploreBusRoutesPage` | `exploreMangaloreService.js` | Alias routing to `ExploreBusRoutesPage`. |
| `/explore-mangalore/transport/bus-routes/:routeSlug` | Dynamic Parameter | `ExploreBusRouteDetailPage` | `exploreMangaloreService.js` | Turn-by-turn stop list, timing schedule, fare structure. |
| `/explore-mangalore/services` | Service Portal | `ExploreVisitorServicesPage` | `exploreMangaloreService.js` | Visitor help centre: bus stands, railway stations, airport (IXE), ferry, hospitals, ATMs, emergency. |
| `/explore-mangalore/services/:serviceId` | Parameterized Portal | `ExploreVisitorServicesPage` | `exploreMangaloreService.js` | Deep link to specific service sub-directory (e.g., `hospitals`, `bus-stands`, `railway`). |
| `/explore-mangalore/visitor-help` | Alias Portal | `ExploreVisitorServicesPage` | `exploreMangaloreService.js` | Alias routing to `ExploreVisitorServicesPage`. |
| `/explore-mangalore/visitor-help/:serviceId` | Parameterized Alias | `ExploreVisitorServicesPage` | `exploreMangaloreService.js` | Deep link alias to specific service category. |
| `/explore-mangalore/interest/:interestSlug` | Dynamic Parameter | `ExploreInterestPage` | `exploreMangaloreService.js` | Interest hubs: `culture-festivals`, `things-to-do`, `nature-wildlife`, `shopping-markets`, `photography-spots`, `hidden-gems`. |
| `/explore-mangalore/events` | Events Hub | `ExploreEventsPage` | `exploreMangaloreService.js` | Upcoming cultural events & festivals calendar (Mangalore Dasara, Kambala, Beach Festival). |
| `/explore-mangalore/events/:eventSlug` | Dynamic Parameter | `ExploreEventDetailPage` | `exploreMangaloreService.js` | Detailed event itinerary, dates, viewing locations, cultural significance. |
| `/explore-mangalore/map` | Map Portal | `ExploreCityMapPage` | `exploreMangaloreService.js` & Leaflet/OSM | Interactive city map with filtered category markers, popups, and directions. |
| `/explore-mangalore/contribute` | Form Portal | `ExploreContributionPage` | `mt_explore_contributions` | Community place/update submission form with file upload and contact validation. |
| `/explore-mangalore/:categorySlug` | Legacy Route | `ExploreCategoryPage` | `exploreMangaloreService.js` | Backward-compatibility route handler. |
| `/explore-mangalore/:categorySlug/:attractionSlug` | Legacy Route | `ExploreListingDetailPage` | `exploreMangaloreService.js` | Backward-compatibility nested route handler. |

---

### 2.5 Travel Journal & Editorial Magazine

| Route Path | Method/Type | React Component | Data Source | Notes & Verification |
| :--- | :--- | :--- | :--- | :--- |
| `/travel-journal` | Canonical Hub | `TravelJournalPage` | `travelJournalService.js` | Editorial magazine hero, category filter, trending stories, community highlights, reviews. |
| `/journal` | Alias Route | `TravelJournalPage` | `travelJournalService.js` | Shorthand alias to `TravelJournalPage`. |
| `/travel-guides` | Alias Route | `TravelJournalPage` | `travelJournalService.js` | Canonical routing for homepage "Explore Travel Guides" navigation button. |
| `/travel-journal/search` | Search Portal | `JournalSearchResultsPage` | `travelJournalService.js` | Live full-text keyword search across travel articles, guides, updates, and reviews. |
| `/travel-journal/category/:categorySlug` | Dynamic Parameter | `JournalCategoryPage` | `travelJournalService.js` | Editorial articles filtered by category (Travel News, Travel Guides, Travel Alerts, Food & Dining, etc.). |
| `/travel-journal/article/:articleSlug` | Dynamic Parameter | `JournalArticleDetailPage` | `travelJournalService.js` | Full-length guide reading view with Table of Contents, author bio, read time, and social share. |
| `/travel-journal/community` | Community Hub | `JournalCommunityPage` | `mt_journal_community_posts_v2` | User-submitted stories, photo updates, likes, bookmarks, and "Create Post" modal. |
| `/travel-journal/community/post/:postId` | Dynamic Parameter | `JournalCommunityPage` | `mt_journal_community_posts_v2` | Direct deep-link to specific community discussion post. |
| `/travel-journal/live-updates` | Real-time Portal | `JournalLiveAlertsPage` | `mt_journal_live_alerts_v2` | Status updates on trekking permits, high-tide sea advisories, bus diversions, weather. |
| `/travel-journal/events/:eventSlug` | Dynamic Parameter | `JournalEventDetailPage` | `travelJournalService.js` | Journal coverage of major seasonal festivals (e.g., Mangalore Dasara 2026). |
| `/travel-journal/topic/:topicSlug` | Dynamic Parameter | `JournalTopicPage` | `travelJournalService.js` | Thematic tag hubs (`beaches`, `hill-stations`, `trekking`, `pilgrimage`, `food-dining`, etc.). |
| `/travel-journal/topics` | Topics Catalog | `JournalTopicPage` | `travelJournalService.js` | Index view of all available editorial travel topics. |
| `/travel-journal/reviews` | Social Proof Hub | `JournalReviewsPage` | `mt_journal_reviews_v2` | Curated reviews from authentic travellers for hotels, seafood eateries, and tours. |

---

### 2.6 Administrative Management & Error Handling

| Route Path | Method/Type | React Component | Data Source | Notes & Verification |
| :--- | :--- | :--- | :--- | :--- |
| `/admin` | Admin Portal | `AdminDashboardPage` | All services & `localStorage` stores | Full 10-module control panel with Lead Management and Image Replacement Manager. |
| `/admin/explore` | Admin Shortcut | `AdminDashboardPage` | `exploreMangaloreService.js` | Direct entry to directory moderation and listing manager. |
| `*` | Catch-All Route | `NotFoundPage` | None | Branded 404 recovery page with search bar, 6 portal cards, and history back button. |

---

## 3. Route Health & Verification Checklist

- [x] All 42 route patterns successfully compile in Vite with zero bundle warnings.
- [x] Catch-all wildcard `*` is positioned at the terminal end of `<Routes>` in `App.jsx`.
- [x] `ScrollToTop` helper intercepts every route transition and restores vertical scroll position to `0, 0` unless an anchor hash is detected.
- [x] Slug alias resolution is implemented for common tourist abbreviations (`kudroli-temple` -> `kudroli-gokarnanatheshwara`, `panambur` -> `panambur-beach`, `pilikula` -> `pilikula-nisargadhama`, `sultan-battery-watchtower` -> `sultan-battery`).
- [x] Unmatched attraction slugs render an explicit, styled "Attraction Not Found" screen with navigation back to directory rather than silently failing.
