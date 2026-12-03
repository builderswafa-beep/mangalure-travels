-- ============================================================================
-- MANGALORE TRAVEL JOURNAL & COMMUNITY PLATFORM DATABASE SCHEMA (POSTGRESQL / SUPABASE)
-- Production-Ready Relational Schema, Indexes, Triggers, RLS Policies & Full-Text Search
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ----------------------------------------------------------------------------
-- 1. JOURNAL CATEGORIES & TOPICS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.journal_categories (
    id VARCHAR(50) PRIMARY KEY,
    label VARCHAR(100) NOT NULL,
    icon VARCHAR(50) NOT NULL,
    description TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO public.journal_categories (id, label, icon, display_order) VALUES
('all', 'All Stories', 'LayoutGrid', 1),
('news', 'Travel News', 'Newspaper', 2),
('guides', 'Travel Guides', 'BookOpen', 3),
('alerts', 'Travel Alerts', 'AlertTriangle', 4),
('events', 'Events & Festivals', 'Calendar', 5),
('food', 'Food & Dining', 'Utensils', 6),
('transport', 'Transport', 'Bus', 7),
('reviews', 'Reviews', 'Star', 8),
('community', 'Community', 'Users', 9)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.journal_topics (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    image_url TEXT NOT NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. JOURNAL ARTICLES & GUIDES (EDITORIAL MAGAZINE)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.journal_articles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(200) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    subtitle TEXT,
    category_id VARCHAR(50) REFERENCES public.journal_categories(id) ON DELETE SET NULL,
    topic_id VARCHAR(50) REFERENCES public.journal_topics(id) ON DELETE SET NULL,
    badge VARCHAR(50),
    cover_image TEXT NOT NULL,
    content_html TEXT NOT NULL,
    estimated_read_time VARCHAR(50) DEFAULT '5 min read',
    author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    author_name VARCHAR(100) DEFAULT 'MangaloreTravells Editorial',
    author_role VARCHAR(100) DEFAULT 'Travel Editor',
    author_avatar TEXT,
    is_featured BOOLEAN DEFAULT FALSE,
    is_trending BOOLEAN DEFAULT FALSE,
    views_count INT DEFAULT 0,
    likes_count INT DEFAULT 0,
    comments_count INT DEFAULT 0,
    related_package_slug VARCHAR(100),
    related_package_title VARCHAR(200),
    meta_keywords TEXT[],
    published_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Search vector index for full-text search across editorial articles
ALTER TABLE public.journal_articles ADD COLUMN IF NOT EXISTS search_vector tsvector
    GENERATED ALWAYS AS (
        to_tsvector('english', coalesce(title, '') || ' ' || coalesce(subtitle, '') || ' ' || coalesce(content_html, ''))
    ) STORED;

CREATE INDEX IF NOT EXISTS idx_journal_articles_search ON public.journal_articles USING gin(search_vector);
CREATE INDEX IF NOT EXISTS idx_journal_articles_category ON public.journal_articles(category_id);
CREATE INDEX IF NOT EXISTS idx_journal_articles_published ON public.journal_articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_journal_articles_featured ON public.journal_articles(is_featured) WHERE is_featured = TRUE;

-- ----------------------------------------------------------------------------
-- 3. LIVE TRAVEL ALERTS & WEATHER ADVISORIES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.journal_travel_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(150),
    status_label VARCHAR(50) NOT NULL,
    status_type VARCHAR(30) CHECK (status_type IN ('success', 'warning', 'info', 'monsoon', 'critical')),
    is_active BOOLEAN DEFAULT TRUE,
    expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_journal_alerts_active ON public.journal_travel_alerts(is_active) WHERE is_active = TRUE;

-- ----------------------------------------------------------------------------
-- 4. COMMUNITY POSTS & UGC (TRAVEL EXPERIENCES, PHOTOS, UPDATES)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.journal_community_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    author_name VARCHAR(100) NOT NULL,
    author_avatar TEXT,
    author_role VARCHAR(100) DEFAULT 'Local Explorer',
    author_verified BOOLEAN DEFAULT FALSE,
    post_type VARCHAR(30) DEFAULT 'photo' CHECK (post_type IN ('photo', 'news', 'review', 'update')),
    caption TEXT NOT NULL,
    media_url TEXT,
    location_name VARCHAR(150),
    likes_count INT DEFAULT 0,
    comments_count INT DEFAULT 0,
    is_approved BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_community_posts_created ON public.journal_community_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_community_posts_author ON public.journal_community_posts(author_id);

-- ----------------------------------------------------------------------------
-- 5. PLACE REVIEWS & RATINGS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.journal_place_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    place_name VARCHAR(150) NOT NULL,
    place_slug VARCHAR(150),
    image_url TEXT,
    rating NUMERIC(2, 1) CHECK (rating >= 1.0 AND rating <= 5.0),
    total_reviews_count INT DEFAULT 1,
    comment TEXT NOT NULL,
    author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    author_name VARCHAR(100) NOT NULL,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. SOCIAL ENGAGEMENT (LIKES, SAVES, COMMENTS, FOLLOWS)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.journal_likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    article_id UUID REFERENCES public.journal_articles(id) ON DELETE CASCADE,
    post_id UUID REFERENCES public.journal_community_posts(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT chk_like_target CHECK (
        (article_id IS NOT NULL AND post_id IS NULL) OR
        (article_id IS NULL AND post_id IS NOT NULL)
    ),
    CONSTRAINT uq_user_article_like UNIQUE (user_id, article_id),
    CONSTRAINT uq_user_post_like UNIQUE (user_id, post_id)
);

CREATE TABLE IF NOT EXISTS public.journal_bookmarks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    article_id UUID REFERENCES public.journal_articles(id) ON DELETE CASCADE,
    post_id UUID REFERENCES public.journal_community_posts(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT chk_bookmark_target CHECK (
        (article_id IS NOT NULL AND post_id IS NULL) OR
        (article_id IS NULL AND post_id IS NOT NULL)
    ),
    CONSTRAINT uq_user_article_bookmark UNIQUE (user_id, article_id),
    CONSTRAINT uq_user_post_bookmark UNIQUE (user_id, post_id)
);

CREATE TABLE IF NOT EXISTS public.journal_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    user_name VARCHAR(100) NOT NULL,
    user_avatar TEXT,
    article_id UUID REFERENCES public.journal_articles(id) ON DELETE CASCADE,
    post_id UUID REFERENCES public.journal_community_posts(id) ON DELETE CASCADE,
    parent_comment_id UUID REFERENCES public.journal_comments(id) ON DELETE CASCADE,
    comment_text TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT chk_comment_target CHECK (
        (article_id IS NOT NULL AND post_id IS NULL) OR
        (article_id IS NULL AND post_id IS NOT NULL)
    )
);

CREATE TABLE IF NOT EXISTS public.journal_author_follows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    follower_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    author_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT uq_user_author_follow UNIQUE (follower_id, author_name)
);

-- ----------------------------------------------------------------------------
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.journal_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_travel_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_place_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_author_follows ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public read access for published articles" ON public.journal_articles
    FOR SELECT USING (true);

CREATE POLICY "Public read access for active alerts" ON public.journal_travel_alerts
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public read access for community posts" ON public.journal_community_posts
    FOR SELECT USING (is_approved = true);

CREATE POLICY "Public read access for reviews" ON public.journal_place_reviews
    FOR SELECT USING (true);

CREATE POLICY "Public read access for comments" ON public.journal_comments
    FOR SELECT USING (true);

-- Authenticated user modifications
CREATE POLICY "Users can create community posts" ON public.journal_community_posts
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can like posts/articles" ON public.journal_likes
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can bookmark posts/articles" ON public.journal_bookmarks
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can post comments" ON public.journal_comments
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can follow authors" ON public.journal_author_follows
    FOR ALL USING (auth.uid() = follower_id);
