-- ============================================================================
-- destinations_discovery_schema.sql
-- Production PostgreSQL / Supabase Migration Schema for MangaloreTravells
-- Complete Destination Discovery, Recommendations, Comparison, Alerts & SEO
-- ============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- 2. DESTINATIONS TABLE
CREATE TABLE IF NOT EXISTS public.destinations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(120) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    short_name VARCHAR(80),
    subtitle VARCHAR(200),
    badge VARCHAR(50),
    tagline VARCHAR(100),
    region VARCHAR(100) NOT NULL,
    district VARCHAR(100),
    state VARCHAR(100) DEFAULT 'Karnataka',
    country VARCHAR(100) DEFAULT 'India',
    latitude DECIMAL(10, 6) NOT NULL,
    longitude DECIMAL(10, 6) NOT NULL,
    distance_from_mangalore VARCHAR(100),
    distance_km INT NOT NULL DEFAULT 0,
    starting_location VARCHAR(100) DEFAULT 'Mangalore',
    duration VARCHAR(50) NOT NULL,
    duration_category VARCHAR(50) NOT NULL, -- '1-day', '2-3-days', '4-5-days', 'extended'
    travel_experience VARCHAR(100) NOT NULL,
    experiences TEXT[] DEFAULT '{}',
    travelling_with TEXT[] DEFAULT '{}',
    budget_classification VARCHAR(50) DEFAULT 'Mid-range',
    budget_options TEXT[] DEFAULT '{}',
    image_url TEXT NOT NULL,
    hero_image_url TEXT NOT NULL,
    gallery_urls TEXT[] DEFAULT '{}',
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    highlights TEXT[] DEFAULT '{}',
    things_to_do TEXT[] DEFAULT '{}',
    itinerary_recommendation TEXT,
    how_to_reach_road TEXT,
    how_to_reach_rail TEXT,
    how_to_reach_air TEXT,
    local_transport TEXT,
    best_time_to_visit VARCHAR(150),
    seasonal_suitability VARCHAR(150),
    rating DECIMAL(3, 2) DEFAULT 4.8,
    reviews_count INT DEFAULT 1,
    featured BOOLEAN DEFAULT false,
    published BOOLEAN DEFAULT true,
    display_order INT DEFAULT 0,
    seo_title VARCHAR(200),
    seo_description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. DESTINATION ATTRACTIONS TABLE
CREATE TABLE IF NOT EXISTS public.destination_attractions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    destination_id UUID REFERENCES public.destinations(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(80),
    image_url TEXT,
    timings VARCHAR(100),
    entry_fee VARCHAR(100),
    description TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. DESTINATION TRAVEL ALERTS TABLE
CREATE TABLE IF NOT EXISTS public.destination_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    destination_slug VARCHAR(120) NOT NULL,
    title VARCHAR(255) NOT NULL,
    alert_type VARCHAR(50) DEFAULT 'operational', -- 'operational', 'weather', 'event', 'caution'
    status VARCHAR(80) DEFAULT 'Active',
    verified BOOLEAN DEFAULT true,
    valid_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. DESTINATION PACKAGES JUNCTION TABLE
CREATE TABLE IF NOT EXISTS public.destination_packages (
    destination_slug VARCHAR(120) NOT NULL,
    package_slug VARCHAR(120) NOT NULL,
    PRIMARY KEY (destination_slug, package_slug)
);

-- 6. FULL-TEXT SEARCH GIN INDEXES
CREATE INDEX IF NOT EXISTS idx_destinations_search ON public.destinations USING GIN(
    to_tsvector('english', name || ' ' || COALESCE(subtitle, '') || ' ' || short_description || ' ' || region || ' ' || district)
);

CREATE INDEX IF NOT EXISTS idx_destinations_slug ON public.destinations(slug);
CREATE INDEX IF NOT EXISTS idx_destinations_featured ON public.destinations(featured) WHERE published = true;
CREATE INDEX IF NOT EXISTS idx_destinations_coords ON public.destinations(latitude, longitude);

-- 7. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destination_attractions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destination_alerts ENABLE ROW LEVEL SECURITY;

-- Public can read all published destinations
CREATE POLICY "Public can view published destinations"
    ON public.destinations FOR SELECT
    USING (published = true);

-- Authenticated admins can manage destinations
CREATE POLICY "Admins have full access to destinations"
    ON public.destinations FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);
