# Pre-CMS-Upgrade Backup — 2026-12-04

Created before any CMS upgrade work. This project has **no live SQL database**; it is a
Vite/React SPA. Therefore this backup captures the two real sources of truth:

## Contents

- `sql/` — the three existing (currently unused) schema files:
  - `destinations_discovery_schema.sql`
  - `explore_mangalore_complete_schema.sql`
  - `travel_journal_schema.sql`
- `seed-data/` — the complete `src/data/*` seed modules that populate the public site and
  serve as fallback data for the services.

## Runtime data (not in files)

Live content created through `/admin` is stored in the **browser's `localStorage`**. It is
not on disk and is per-browser. The owner can export it via:
`/admin → Site Settings & Backup → Export Master Backup (JSON)` and restore with
`Restore Backup`.

### Known localStorage keys

| Key | Purpose |
| :--- | :--- |
| `mt_destinations_inventory` | Destinations |
| `mt_favourite_destinations` | Destination favourites |
| `mt_compared_destinations` | Comparison list |
| `mt_destination_travel_alerts` | Destination alerts |
| `mt_explore_categories_v6` | Explore categories |
| `mt_explore_listings_v8` | Explore listings |
| `mt_explore_dishes_v4` | Cuisine dishes |
| `mt_explore_bus_routes_v4` | Bus routes |
| `mt_explore_events_v4` | Explore events |
| `mt_explore_interests_v4` | Interests |
| `mt_explore_contributions_v4` | Community submissions |
| `mt_explore_corrections_v4` | Corrections |
| `mt_explore_favourites_v4` | Explore favourites |
| `mt_explore_reviews_v4` | Explore reviews |
| `mt_packages_catalog_v2` | Tour packages |
| `mt_journal_articles_v9` | Journal articles |
| `mt_journal_community_posts_v5` | Community posts |
| `mt_journal_live_alerts_v6` | Travel alerts |
| `mt_journal_reviews_v7` | Journal reviews |
| `mt_journal_events_v7` | Journal events |
| `mt_journal_topics_v3` | Journal topics |
| `mt_journal_transport_v1` | Transport info |
| `mt_journal_hero_config_v4` | Journal hero |
| `mt_site_visual_assets_v2` | Image asset registry |
| `mt_media_library` | Media library |
| `mt_site_global_settings` | Global settings (admin-only; not yet read publicly) |
| `mt_explore_cms_v1` | Explore hero CMS |
| `mt_admin_users_v1` | Demo admin/user list (not secure) |
| `mt_contact_enquiries` | Contact leads |
| `mt_package_enquiries` | Package leads |
| `mt_custom_trip_requests` | Custom trip leads |
| `mt_enquiries_status_map` | Lead status map |
| `mt_nearby_destinations_v2` | Nearby destinations |
| `mt_nearby_destinations_v2_deleted` | Nearby deletion tombstones |

> Reminder: `localStorage` is per-browser and not shared. Do not treat it as the production
> database. A real backend is required for cross-device persistence and security.
