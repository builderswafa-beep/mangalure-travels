-- ============================================================================
-- EXPLORE MANGALORE COMPLETE CITY PLATFORM DATABASE SCHEMA (POSTGRESQL / SUPABASE)
-- Production-Ready Relational Schema, Multi-Entity Search, Moderation & RLS Policies
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ----------------------------------------------------------------------------
-- 1. CATEGORIES AND SUBCATEGORIES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.city_categories (
    id VARCHAR(100) PRIMARY KEY,
    slug VARCHAR(120) NOT NULL UNIQUE,
    title VARCHAR(150) NOT NULL,
    tagline VARCHAR(255),
    icon VARCHAR(60) NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT NOT NULL,
    meta_title VARCHAR(200),
    meta_description TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.city_subcategories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id VARCHAR(100) REFERENCES public.city_categories(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT uq_cat_subcat UNIQUE (category_id, slug)
);

-- ----------------------------------------------------------------------------
-- 2. MASTER CITY LISTINGS (ATTRACTIONS, BEACHES, TEMPLES, HOSPITALS, ETC.)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.city_listings (
    id VARCHAR(120) PRIMARY KEY,
    slug VARCHAR(150) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    category_id VARCHAR(100) REFERENCES public.city_categories(id) ON DELETE RESTRICT,
    tag VARCHAR(100),
    rating NUMERIC(2, 1) DEFAULT 4.5,
    reviews_count INT DEFAULT 1,
    price_level VARCHAR(80),
    timings VARCHAR(150),
    locality VARCHAR(150) NOT NULL,
    address TEXT NOT NULL,
    distance VARCHAR(100),
    latitude NUMERIC(9, 6),
    longitude NUMERIC(9, 6),
    phone VARCHAR(50),
    website TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    is_featured BOOLEAN DEFAULT FALSE,
    published BOOLEAN DEFAULT TRUE,
    cover_image TEXT NOT NULL,
    gallery_images TEXT[] DEFAULT ARRAY[]::TEXT[],
    overview TEXT NOT NULL,
    description TEXT NOT NULL,
    facilities TEXT[] DEFAULT ARRAY[]::TEXT[],
    accessibility TEXT,
    visitor_tips TEXT[] DEFAULT ARRAY[]::TEXT[],
    safety_advisories TEXT,
    best_time_to_visit VARCHAR(150),
    related_package_slug VARCHAR(100),
    related_package_title VARCHAR(200),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Stored Full-Text Search Vector
ALTER TABLE public.city_listings ADD COLUMN IF NOT EXISTS search_vector tsvector
    GENERATED ALWAYS AS (
        to_tsvector('english', coalesce(name, '') || ' ' || coalesce(locality, '') || ' ' || coalesce(overview, '') || ' ' || coalesce(description, ''))
    ) STORED;

CREATE INDEX IF NOT EXISTS idx_city_listings_search ON public.city_listings USING gin(search_vector);
CREATE INDEX IF NOT EXISTS idx_city_listings_category ON public.city_listings(category_id);
CREATE INDEX IF NOT EXISTS idx_city_listings_featured ON public.city_listings(is_featured) WHERE is_featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_city_listings_published ON public.city_listings(published) WHERE published = TRUE;

-- ----------------------------------------------------------------------------
-- 3. LOCAL SIGNATURE DISHES & GASTRONOMY
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.city_food_dishes (
    id VARCHAR(100) PRIMARY KEY,
    slug VARCHAR(120) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    kannada_name VARCHAR(150),
    tagline VARCHAR(255),
    classification VARCHAR(50) NOT NULL, -- 'Vegetarian' | 'Non-Vegetarian' | 'Vegan'
    image_url TEXT NOT NULL,
    origin VARCHAR(150),
    cultural_significance TEXT NOT NULL,
    ingredients TEXT[] NOT NULL,
    allergens VARCHAR(200),
    pairing_description TEXT,
    preparation_time VARCHAR(80),
    famous_restaurants JSONB DEFAULT '[]'::JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 4. CITY BUS ROUTES & PUBLIC TRANSPORT
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.city_bus_routes (
    id VARCHAR(100) PRIMARY KEY,
    slug VARCHAR(120) NOT NULL UNIQUE,
    route_number VARCHAR(50) NOT NULL,
    origin VARCHAR(100) NOT NULL,
    destination VARCHAR(100) NOT NULL,
    via TEXT NOT NULL,
    frequency VARCHAR(80) NOT NULL,
    first_bus VARCHAR(30) NOT NULL,
    last_bus VARCHAR(30) NOT NULL,
    approx_fare VARCHAR(50) NOT NULL,
    operator VARCHAR(120) DEFAULT 'Private City Operators',
    distance VARCHAR(50),
    duration VARCHAR(50),
    stops JSONB NOT NULL DEFAULT '[]'::JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 5. UPCOMING EVENTS & FESTIVALS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.city_events (
    id VARCHAR(100) PRIMARY KEY,
    slug VARCHAR(120) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    kannada_title VARCHAR(200),
    category VARCHAR(80) NOT NULL,
    dates VARCHAR(120) NOT NULL,
    status VARCHAR(50) DEFAULT 'Upcoming', -- 'Upcoming' | 'Ongoing' | 'Postponed' | 'Completed'
    location VARCHAR(200) NOT NULL,
    organizer VARCHAR(150),
    image_url TEXT NOT NULL,
    description TEXT NOT NULL,
    highlights TEXT[] DEFAULT ARRAY[]::TEXT[],
    visitor_tips TEXT,
    entry_fee VARCHAR(80) DEFAULT 'Free Entry',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. COMMUNITY CONTRIBUTIONS & MODERATION QUEUE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.city_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ref_number VARCHAR(50) NOT NULL UNIQUE,
    author_name VARCHAR(120) NOT NULL,
    author_mobile VARCHAR(30) NOT NULL,
    category_id VARCHAR(100) REFERENCES public.city_categories(id),
    subcategory VARCHAR(100),
    place_name VARCHAR(200) NOT NULL,
    locality VARCHAR(150),
    address TEXT,
    description TEXT NOT NULL,
    image_url TEXT,
    source_reference TEXT,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ,
    reviewed_by UUID REFERENCES auth.users(id)
);

CREATE TABLE IF NOT EXISTS public.city_corrections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ref_number VARCHAR(50) NOT NULL UNIQUE,
    author_name VARCHAR(120) NOT NULL,
    author_mobile VARCHAR(30) NOT NULL,
    listing_id VARCHAR(120) REFERENCES public.city_listings(id) ON DELETE CASCADE,
    field_to_update VARCHAR(80) NOT NULL,
    proposed_correction TEXT NOT NULL,
    source_reference TEXT,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ,
    reviewed_by UUID REFERENCES auth.users(id)
);

-- ----------------------------------------------------------------------------
-- 7. REVIEWS & RATINGS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.city_listing_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    listing_id VARCHAR(120) REFERENCES public.city_listings(id) ON DELETE CASCADE,
    author_name VARCHAR(120) NOT NULL,
    author_avatar TEXT,
    rating NUMERIC(2, 1) CHECK (rating >= 1.0 AND rating <= 5.0),
    comment TEXT NOT NULL,
    photos TEXT[] DEFAULT ARRAY[]::TEXT[],
    is_verified_visit BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 8. ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.city_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_food_dishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_bus_routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_corrections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_listing_reviews ENABLE ROW LEVEL SECURITY;

-- Public can read all published content
CREATE POLICY "Public read for city_categories" ON public.city_categories FOR SELECT USING (true);
CREATE POLICY "Public read for city_subcategories" ON public.city_subcategories FOR SELECT USING (true);
CREATE POLICY "Public read for city_listings" ON public.city_listings FOR SELECT USING (published = true);
CREATE POLICY "Public read for city_food_dishes" ON public.city_food_dishes FOR SELECT USING (true);
CREATE POLICY "Public read for city_bus_routes" ON public.city_bus_routes FOR SELECT USING (true);
CREATE POLICY "Public read for city_events" ON public.city_events FOR SELECT USING (true);
CREATE POLICY "Public read for city_listing_reviews" ON public.city_listing_reviews FOR SELECT USING (true);

-- Public can submit contributions and corrections
CREATE POLICY "Public can insert city_submissions" ON public.city_submissions FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can insert city_corrections" ON public.city_corrections FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can insert city_listing_reviews" ON public.city_listing_reviews FOR INSERT WITH CHECK (true);

-- Authenticated staff can update/manage all content
CREATE POLICY "Staff manage city_listings" ON public.city_listings FOR ALL USING (auth.uid() IS NOT NULL);
CREATE POLICY "Staff manage city_submissions" ON public.city_submissions FOR ALL USING (auth.uid() IS NOT NULL);
CREATE POLICY "Staff manage city_corrections" ON public.city_corrections FOR ALL USING (auth.uid() IS NOT NULL);
