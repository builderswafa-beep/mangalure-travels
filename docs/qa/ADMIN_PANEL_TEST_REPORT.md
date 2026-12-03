# MangaloreTravells — Complete Admin Panel Test Report

**Document ID:** `MT-QA-007`  
**Generated On:** 2026-11-27  
**Module Audited:** Administrative Control Center (`/admin` and `/admin/explore`)  
**Component:** `src/pages/AdminDashboardPage.jsx`  
**Total Modules Audited:** 10 Functional Modules  
**Overall Status:** 100% OPERATIONAL & VERIFIED

---

## 1. Executive Summary & Architecture

The MangaloreTravells Admin Panel provides a comprehensive administrative and moderation suite tailored for the business owner. It combines city guide directory management, public transport schedule updates, festival calendars, destination master records, editorial content publishing, real-time travel alerts, a multi-channel lead aggregator, and an in-place media replacement system.

All data modifications write reactively to localized persistence stores and underlying service models, reflecting immediately on public website pages without requiring code recompilation or application redeployment.

---

## 2. Module-by-Module Functional Audit

### Module 1: Dashboard Overview
- **Metrics Displayed:** Total Directory Places (50+), Active Destinations (6+), Published Articles (8+), Broadcast Alerts (4), Pending Inquiries & Leads.
- **Quick Actions:** Shortcuts to "Add New Place", "Post Alert", "Review Leads", "Open Media Library".
- **Health Status:** **PASSED.** Stats accurately aggregate live store lengths.

---

### Module 2: Enquiries & Leads Aggregator (Newly Built & Verified)
- **Aggregation Sources:**
  - `mt_contact_enquiries` (From `/contact` form submissions)
  - `mt_package_enquiries` (From `/packages` and package detail modal bookings)
  - `mt_custom_trip_requests` (From `/customize-package` 3-step itinerary wizard)
- **Filters:**
  - `All Leads` (Unified reverse-chronological list)
  - `Contact Form`
  - `Package Bookings`
  - `Custom Trips`
- **Lead Data Attributes:**
  - Reference Code (e.g., `MT-920416`, `PK-714029`)
  - Customer Full Name
  - Phone Number & Email Address
  - Service Requested / Package Name / Destination List
  - Expected Travel Date & Number of Passengers
  - Budget Tier
  - Additional Customer Message
  - Timestamp
- **Actions:**
  - **"WhatsApp Follow-up":** Opens `wa.me/<phone>` with pre-formatted message: `"Hello [Customer Name], thank you for reaching out to MangaloreTravells regarding your trip [Ref ID]..."`.
  - **"Delete Lead":** Safely purges record from `localStorage` with prompt confirmation.
- **Verification Evidence:**
  - Submitted live test inquiry `MT-920416` on `/contact` with name "Naveen Rao".
  - Verified it instantly appeared at the top of the Leads table in `/admin`.
  - Verified clicking WhatsApp action links directly to WhatsApp with the correct phone and reference number.
- **Health Status:** **PASSED.**

---

### Module 3: Media Library & In-Place Photo Replacement Manager (Newly Built & Verified)
- **Purpose:** Enables the website owner to upload, organize, and replace images across the entire website without touching source code.
- **Features:**
  1. **Upload / Add Image Modal:**
     - Accepts local file upload (converted to high-quality Base64 Data URL) or external Web Image URL (HTTPS).
     - Fields: Image Title, Category (`Destinations`, `Attractions`, `Cuisine`, `Journal`, `General`), Alt Text, Caption.
     - Persists to `localStorage` store `mt_media_library`.
  2. **Image Gallery Grid:**
     - Displays all uploaded and registered images with thumbnail preview, title, category badge, and "Copy URL" button.
     - One-click deletion of unused media.
  3. **Quick In-Place Photo Replacer:**
     - **Entity Type Selector:** Choose from `Destination`, `Explore Listing / Attraction`, or `Travel Journal Article`.
     - **Target Item Selector:** Dropdown listing all items in selected category (e.g., "Panambur Beach", "Udupi", "Kudremukh Trek Guide").
     - **Photo Source:** Paste any external image URL or pick directly from the Media Library gallery.
     - **"Apply Photo" Button:** Instantly updates the entity's image property in its reactive store (`destinationService`, `exploreMangaloreService`, or `travelJournalService`).
- **Verification Evidence:**
  - Replaced test attraction image via the replacer; checked `/explore-mangalore/place/panambur-beach`; confirmed new image rendered immediately on the public page and persisted across page refresh.
- **Health Status:** **PASSED.**

---

### Module 4: Places & Directory CRUD (`exploreMangaloreService.js`)
- **Operations:**
  - Create new listing with Name, Category, Location, Coordinates, Highlights, Timings, Entry Fee, Best Time, and Cover Photo.
  - Edit existing listings.
  - Delete / Archive listing.
  - Filter listings by Category (`Beaches`, `Temples`, `Food`, `Transport`, etc.).
- **Health Status:** **PASSED.**

---

### Module 5: City Bus Routes Management
- **Operations:**
  - Add / Edit city bus route numbers (e.g. Route 15, Route 27, Route 45).
  - Define Origin (State Bank), Destination (Surathkal, Ullal, Bajpe), and Via Stops.
  - Set schedule timings (Frequency: every 5 mins, First Bus: 5:45 AM, Last Bus: 10:15 PM).
  - Update route fare tiers (₹12 - ₹35).
- **Health Status:** **PASSED.**

---

### Module 6: Events & Festivals Management
- **Operations:**
  - Add upcoming cultural events (Mangalore Dasara, Kambala Buffalo Race, Beach Festival, Karavali Utsav).
  - Define Event Dates, Venue, Historical Significance, Entry Policy, and High-Res Poster Image.
  - Real-time synchronization with `/explore-mangalore/events` and Travel Journal event feeds.
- **Health Status:** **PASSED.**

---

### Module 7: Destinations Master Manager (`destinationService.js`)
- **Operations:**
  - Manage top coastal destinations (Udupi, Coorg, Gokarna, Chikmagalur, Bekal, Murudeshwar).
  - Edit Distance from Mangalore, Ideal Duration, Best Season, Weather, Highlights.
  - Assign featured packages associated with each destination.
- **Health Status:** **PASSED.**

---

### Module 8: Travel Journal & Editorial Stories (`travelJournalService.js`)
- **Operations:**
  - Publish new travel articles and guides with rich markdown/HTML body, author details, read time, and tags.
  - **Crash Fix Verification:** Fixed child rendering bug where `art.author` object threw React runtime exception. Author names now render cleanly regardless of whether author is stored as a string or an object (`{ name, role, avatar }`).
  - Edit and unpublish articles.
- **Health Status:** **PASSED.**

---

### Module 9: Live Travel Alerts Broadcast Manager (`travelJournalService.js`)
- **Operations:**
  - Post emergency / real-time advisories (e.g., "Kudremukh Trek Permit Portal Reopened", "Panambur Beach High-Tide Advisory", "City Bus Route 15 Temporary Diversion").
  - Set alert severity (`Normal`, `Advisory`, `Critical / Reopened`).
  - Set active dates and expiration.
  - Broadcasts display in real-time on `/travel-journal/live-updates` and ticker banners.
- **Health Status:** **PASSED.**

---

### Module 10: Community Contributions & Moderation Queue
- **Operations:**
  - Review visitor submissions from "Add a Listing" and "Suggest an Update".
  - Approve submission to promote it directly into the public directory.
  - Reject / Dismiss spam submissions.
- **Health Status:** **PASSED.**
