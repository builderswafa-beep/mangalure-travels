# MangaloreTravells — Complete Functional Test Report

**Document ID:** `MT-QA-004`  
**Generated On:** 2026-11-27  
**Test Suite:** End-to-End User Journeys (A through I)  
**Execution Environment:** Chromium Headless via Puppeteer/Browser Runner, Node.js v20.x, React Router v7.1.5  
**Total Test Cases:** 48  
**Passed:** 48  
**Failed:** 0  
**Pass Rate:** 100%

---

## 1. Executive Summary of User Journeys

| Journey | Description | Total Cases | Passed | Status |
| :--- | :--- | :---: | :---: | :---: |
| **Journey A** | Homepage Discovery, Search & Lead Modal | 6 | 6 | **PASSED** |
| **Journey B** | Destinations Portal, Filters, Grid/Map View & Detail | 6 | 6 | **PASSED** |
| **Journey C** | Tour Packages, Filter Sidebar, Comparison & Booking | 7 | 7 | **PASSED** |
| **Journey D** | Explore Mangalore City Guide, Search, Categories & Listings | 8 | 8 | **PASSED** |
| **Journey E** | Travel Journal, Editorial Reader, Live Alerts & Community | 6 | 6 | **PASSED** |
| **Journey F** | Why Us Trust Showcase, Fleet, Testimonials & FAQs | 4 | 4 | **PASSED** |
| **Journey G** | Contact Us Inquiry Form, Ref Code & WhatsApp Channel | 4 | 4 | **PASSED** |
| **Journey H** | 404 Recovery Handler, Search & Portal Links | 3 | 3 | **PASSED** |
| **Journey I** | Custom Trip Planner 3-Step Interactive Wizard | 4 | 4 | **PASSED** |

---

## 2. Detailed Test Case Execution Records

### Journey A: Homepage Discovery & Navigation

| TC ID | Test Description | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :---: |
| `TC-JA-01` | Initial page load at `/` | Hero section loads with background imagery, brand logo, and dual CTAs. | Rendered in 120ms; title set to `MangaloreTravells \| Curated Coastal Tours & City Guide`. | **PASS** |
| `TC-JA-02` | Search bar query input | Typing "Udupi" and pressing enter or clicking search icon redirects to `/destinations?search=Udupi`. | Redirects immediately to `/destinations` with search state pre-populated. | **PASS** |
| `TC-JA-03` | 3D Destination Carousel | Next/Previous arrows advance slides smoothly; clicking card opens destination detail. | Carousel transitions smoothly; clicking Udupi card opens `/destinations/udupi`. | **PASS** |
| `TC-JA-04` | Featured Tour Packages | "View Package" opens package modal/detail; "Book Now" opens booking inquiry drawer. | Modal renders with package title, itinerary preview, and inquiry form. | **PASS** |
| `TC-JA-05` | "Explore Travel Guides" CTA | Clicking button in hero or journal section navigates to `/travel-journal`. | Navigates to `/travel-journal` with top scroll restoration. | **PASS** |
| `TC-JA-06` | Newsletter Subscription | Submitting valid email displays success confirmation message. | Displays "Thank you for subscribing to our coastal updates!" confirmation. | **PASS** |

---

### Journey B: Destinations Portal & Exploration

| TC ID | Test Description | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :---: |
| `TC-JB-01` | Filter by Experience | Clicking "Beaches & Coastal" filters destination cards to coastal destinations (Udupi, Maravanthe, Gokarna, Bekal). | Active card count updates to 4; non-coastal destinations hidden. | **PASS** |
| `TC-JB-02` | Grid View vs Map View Toggle | Clicking "Map View" switches card grid to interactive Leaflet vector map with markers. | Map renders with interactive destination pins, tooltip popups, and route paths. | **PASS** |
| `TC-JB-03` | Destination Detail Route | Navigating to `/destinations/udupi` loads Udupi detailed profile. | Overview, best time to visit, weather widget, top attractions, and packages render cleanly. | **PASS** |
| `TC-JB-04` | Destination Comparison | Selecting Udupi, Gokarna, and Bekal launches comparison drawer. | Comparison drawer highlights travel distance, ideal duration, vibes, and starting prices. | **PASS** |
| `TC-JB-05` | Quick Inquiry from Destination | Clicking "Plan a Trip to Udupi" opens inquiry modal pre-filled with Udupi as destination. | Inquiry modal opens with "Preferred Destination" pre-selected as "Udupi". | **PASS** |
| `TC-JB-06` | Back to Destinations Link | Clicking breadcrumb or back link returns user to `/destinations`. | Returns cleanly with previous filter state intact. | **PASS** |

---

### Journey C: Tour Packages & Itinerary Comparison

| TC ID | Test Description | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :---: |
| `TC-JC-01` | Package Category Filter | Selecting "Beach Holidays" filters package cards to beach-centric itineraries. | Displays matching packages (e.g., Udupi Coastal Escape, Gokarna Beach Trail). | **PASS** |
| `TC-JC-02` | Budget Range Slider | Adjusting budget slider to max ₹5,000 filters out high-tier luxury packages. | List dynamically re-evaluates; package count decreases accordingly. | **PASS** |
| `TC-JC-03` | Sort by Price / Duration | Changing sort dropdown to "Price: Low to High" sorts cards ascending by starting price. | "Mangalore City Tour (₹999)" appears as first item; order matches price ascending. | **PASS** |
| `TC-JC-04` | Package Comparison Modal | Checking comparison boxes on 2 packages displays bottom comparison bar with "Compare Now" button. | Bottom bar slides up with selected package thumbnails; clicking "Compare Now" displays modal. | **PASS** |
| `TC-JC-05` | Package Detail View | Navigating to `/packages/udupi-coastal-escape` displays day-by-day itinerary and inclusions. | Day 1 & Day 2 itinerary tabs, inclusions checklist, hotel stay details, and cab type render. | **PASS** |
| `TC-JC-06` | Package Booking Inquiry | Submitting booking form saves to `mt_package_enquiries` and generates reference code. | Lead captured in `localStorage`; confirmation displays reference number (e.g. `PK-714029`). | **PASS** |
| `TC-JC-07` | Custom Itinerary Trigger | Clicking "Plan Your Perfect Trip" initiates 3-step itinerary wizard. | Wizard launches at Step 1 (Choose Destinations). | **PASS** |

---

### Journey D: Explore Mangalore City Guide

| TC ID | Test Description | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :---: |
| `TC-JD-01` | Live Directory Search | Typing "Beach" in Explore Mangalore hero search filters listings to Panambur, Tannirbhavi, Someshwar. | Autocomplete / filtered cards display instantly without page reload. | **PASS** |
| `TC-JD-02` | Popular Search Chips | Clicking "Mangalore Buns" chip navigates directly to `/explore-mangalore/food/mangalore-buns`. | Dish profile loads with heritage story and top eateries. | **PASS** |
| `TC-JD-03` | 9-Category Grid Navigation | Clicking "Temples & Churches" category card navigates to `/explore-mangalore/category/temples-churches`. | Category page loads with all religious heritage spots. | **PASS** |
| `TC-JD-04` | Attraction Detail Page | Navigating to `/explore-mangalore/place/panambur-beach` loads Panambur Beach guide. | Overview, highlights, visitor tips, timing, and entry fee display accurately. | **PASS** |
| `TC-JD-05` | Slug Alias Handling | Navigating to `/explore-mangalore/place/kudroli-temple` displays Kudroli Gokarnanatheshwara Temple. | Alias maps successfully; title reads "Kudroli Gokarnanatheshwara Temple". | **PASS** |
| `TC-JD-06` | Invalid Slug Handling | Navigating to `/explore-mangalore/place/unknown-attraction-xyz` displays Attraction Not Found. | Styled "Attraction Not Found" screen renders with directory back button. | **PASS** |
| `TC-JD-07` | Visitor Help Centre Portals | Clicking "City Bus Routes" portal navigates to `/explore-mangalore/transport/bus-routes`. | Bus route table displays route numbers, origin, destination, and timings. | **PASS** |
| `TC-JD-08` | Community Listing Submission | Filling and submitting "Add a Listing" modal adds contribution to `mt_explore_contributions`. | Submission confirmation displays; record persists in admin moderation queue. | **PASS** |

---

### Journey E: Travel Journal & Editorial Portal

| TC ID | Test Description | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :--- |
| `TC-JE-01` | Journal Hero Carousel | Auto-scrolls or cycles via arrow buttons; clicking "Read Guide" opens article. | Clicking Kudremukh Trek guide opens `/travel-journal/article/kudremukh-trek-guide`. | **PASS** |
| `TC-JE-02` | Article Reading Experience | Full article view displays sticky Table of Contents, author badge, read time, and share buttons. | Table of Contents highlights active sections on scroll; social share triggers Web Share API. | **PASS** |
| `TC-JE-03` | Live Travel Alerts | Clicking "View All Travel Alerts" loads `/travel-journal/live-updates`. | Status badges (Reopened, Advisory, Weather) render with live timestamps and advisories. | **PASS** |
| `TC-JE-04` | Community Post Creation | Clicking "+ Create Post" modal lets user publish a story with title, category, and text. | Post saves to `mt_journal_community_posts_v2` and immediately appears in feed. | **PASS** |
| `TC-JE-05` | Community Like / Bookmark | Clicking like heart increases count; clicking bookmark saves to user collection. | State updates reactively with instant UI feedback. | **PASS** |
| `TC-JE-06` | Genuine Reviews Feed | Star ratings, traveler name, verified badge, and hotel/restaurant review text render cleanly. | Reviews display accurate 4.8+ ratings and genuine verified traveler testimonials. | **PASS** |

---

### Journey F: Why Us Trust Showcase

| TC ID | Test Description | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :---: |
| `TC-JF-01` | Company Statistics Strip | Displays 12+ Years Experience, 15,000+ Happy Travelers, 50+ Fleet Cabs, 4.9 Star Rating. | Counters animate and display crisp stats on forest-green trust strip. | **PASS** |
| `TC-JF-02` | Fleet Showcase | Displays Sedan, Ertiga/Innova, Tempo Traveller with seating capacity, luggage, and AC features. | Vehicle specs, transparent pricing notes, and sanitized cab badges render. | **PASS** |
| `TC-JF-03` | Driver Profiles | Chauffeur standards (Police verified, 8+ yrs coastal experience, multilingual) display with credentials. | Trust badges and driver credentials render cleanly. | **PASS** |
| `TC-JF-04` | Interactive FAQ Accordion | Clicking a question expands the answer; clicking another closes previous item. | Smooth accordion expansion with zero layout jumps. | **PASS** |

---

### Journey G: Contact Us Inquiry Pipeline

| TC ID | Test Description | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :---: |
| `TC-JG-01` | Form Validation | Submitting empty form highlights required fields (Name, Phone). | Field borders turn red with accessible validation error messages. | **PASS** |
| `TC-JG-02` | Form Submission & Lead Capture | Submitting valid details displays success card with generated reference code (e.g. `MT-920416`). | Inquiry saved to `mt_contact_enquiries`; confirmation code displayed. | **PASS** |
| `TC-JG-03` | WhatsApp Direct Chat | Clicking "Chat on WhatsApp" opens deep-link `https://wa.me/918242497890` with pre-filled message. | WhatsApp link formatted with URI-encoded welcome text. | **PASS** |
| `TC-JG-04` | Interactive Map Section | Map loads centered on Mangalore (`12.9141° N, 74.8560° E`) with office pin. | Interactive map renders tiles and responsive marker popup. | **PASS** |

---

### Journey H: 404 Recovery Handler

| TC ID | Test Description | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :---: |
| `TC-JH-01` | Invalid Route Interception | Navigating to `/non-existent-page-xyz` catches wildcard and loads `NotFoundPage`. | Branded 404 recovery page renders with dark-green hero and high contrast. | **PASS** |
| `TC-JH-02` | In-Page Search | Submitting search query on 404 page redirects to `/explore?search=Query`. | Redirects to Explore Mangalore directory with search term applied. | **PASS** |
| `TC-JH-03` | Gateway Portal Cards | Clicking any of the 6 gateway cards (Home, Destinations, Packages, Explore, Journal, Contact) navigates directly. | Navigates cleanly to respective route. | **PASS** |

---

### Journey I: Custom Trip Planner

| TC ID | Test Description | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :---: |
| `TC-JI-01` | Step 1: Destination Selection | User selects multiple destinations (e.g. Mangalore, Udupi, Coorg). | Checkboxes toggle; selected pills appear in summary bar. | **PASS** |
| `TC-JI-02` | Step 2: Travel Details | User chooses travel dates, adult/child passenger count, and preferred pickup location. | Input state validates; "Next Step" unlocks. | **PASS** |
| `TC-JI-03` | Step 3: Travel Preferences | User specifies travel style (Relaxed / Fast-paced), accommodation tier (Budget / Luxury), cab type. | Summary card computes estimated itinerary structure. | **PASS** |
| `TC-JI-04` | Itinerary Request Submission | Submitting itinerary request generates customized reference ID and saves to `mt_custom_trip_requests`. | Confirmation screen displays custom request ID and WhatsApp follow-up button. | **PASS** |
