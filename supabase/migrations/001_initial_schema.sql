-- ╔══════════════════════════════════════════╗
-- ║   TechPulse Database Schema - Supabase  ║
-- ╚══════════════════════════════════════════╝

-- Enums
CREATE TYPE user_role AS ENUM ('admin', 'editor', 'author', 'reader');
CREATE TYPE post_type AS ENUM ('news', 'article', 'tutorial', 'review');
CREATE TYPE post_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE reaction_type AS ENUM ('like', 'love', 'fire', 'clap');
CREATE TYPE review_award AS ENUM ('editors_choice', 'best_value', 'recommended');
CREATE TYPE pricing_model AS ENUM ('free', 'freemium', 'paid', 'enterprise');

-- ─── profiles ───
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  role user_role DEFAULT 'reader',
  social_links JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ─── categories ───
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  color TEXT,
  parent_id UUID REFERENCES categories(id),
  sort_order INT DEFAULT 0
);

-- ─── tags ───
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL
);

-- ─── posts ───
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image TEXT,
  author_id UUID NOT NULL REFERENCES profiles(id),
  category_id UUID REFERENCES categories(id),
  type post_type NOT NULL,
  status post_status DEFAULT 'draft',
  is_featured BOOLEAN DEFAULT false,
  is_breaking BOOLEAN DEFAULT false,
  reading_time INT,
  view_count INT DEFAULT 0,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  seo_title TEXT,
  seo_description TEXT
);

-- ─── post_tags ───
CREATE TABLE post_tags (
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- ─── hardware_products ───
CREATE TABLE hardware_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  brand TEXT NOT NULL,
  category TEXT NOT NULL,
  specs JSONB DEFAULT '{}',
  images JSONB DEFAULT '[]',
  price_usd DECIMAL(10,2),
  price_irr BIGINT,
  release_date DATE,
  buy_links JSONB DEFAULT '[]'
);

-- ─── reviews ───
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID UNIQUE REFERENCES posts(id) ON DELETE CASCADE,
  product_id UUID REFERENCES hardware_products(id),
  overall_score DECIMAL(3,1) CHECK (overall_score >= 0 AND overall_score <= 10),
  verdict TEXT,
  pros JSONB DEFAULT '[]',
  cons JSONB DEFAULT '[]',
  award review_award
);

-- ─── review_scores ───
CREATE TABLE review_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id UUID REFERENCES reviews(id) ON DELETE CASCADE,
  criteria TEXT NOT NULL,
  score DECIMAL(3,1) CHECK (score >= 0 AND score <= 10),
  weight DECIMAL(3,2) DEFAULT 1.0
);

-- ─── benchmark_results ───
CREATE TABLE benchmark_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES hardware_products(id) ON DELETE CASCADE,
  benchmark_name TEXT NOT NULL,
  score DECIMAL(10,2) NOT NULL,
  unit TEXT,
  tested_at TIMESTAMPTZ DEFAULT now()
);

-- ─── ai_tools ───
CREATE TABLE ai_tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  website_url TEXT,
  category TEXT,
  pricing_model pricing_model,
  features JSONB DEFAULT '[]',
  api_available BOOLEAN DEFAULT false,
  rating DECIMAL(2,1),
  post_id UUID REFERENCES posts(id)
);

-- ─── comments ───
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id),
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT false,
  likes_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── reactions ───
CREATE TABLE reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  type reaction_type NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, post_id, type)
);

-- ─── bookmarks ───
CREATE TABLE bookmarks (
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_id, post_id)
);

-- ─── post_views ───
CREATE TABLE post_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  viewer_id UUID REFERENCES profiles(id),
  ip_hash TEXT,
  user_agent TEXT,
  referrer TEXT,
  viewed_at TIMESTAMPTZ DEFAULT now()
);

-- ─── newsletter_subscribers ───
CREATE TABLE newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  subscribed_at TIMESTAMPTZ DEFAULT now(),
  unsubscribed_at TIMESTAMPTZ
);

-- ─── media ───
CREATE TABLE media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size BIGINT,
  mime_type TEXT,
  alt_text TEXT,
  uploaded_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ╔══════════════════════╗
-- ║   Indexes            ║
-- ╚══════════════════════╝

CREATE INDEX idx_posts_published ON posts(published_at DESC) WHERE status = 'published';
CREATE INDEX idx_posts_category ON posts(category_id, published_at DESC);
CREATE INDEX idx_posts_type ON posts(type, published_at DESC);
CREATE INDEX idx_posts_slug ON posts(slug);
CREATE INDEX idx_posts_author ON posts(author_id);
CREATE INDEX idx_posts_featured ON posts(is_featured) WHERE is_featured = true;
CREATE INDEX idx_comments_post ON comments(post_id, created_at DESC);
CREATE INDEX idx_reactions_post ON reactions(post_id);
CREATE INDEX idx_post_views_post ON post_views(post_id, viewed_at DESC);
CREATE INDEX idx_hardware_category ON hardware_products(category);
CREATE INDEX idx_ai_tools_category ON ai_tools(category);

-- Full-text search index
CREATE INDEX idx_posts_fts ON posts USING gin(
  to_tsvector('english', coalesce(title,'') || ' ' || coalesce(excerpt,'') || ' ' || coalesce(content,''))
);

-- ╔══════════════════════╗
-- ║   RLS Policies       ║
-- ╚══════════════════════╝

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

-- profiles
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- posts
CREATE POLICY "Published posts are viewable by everyone" ON posts FOR SELECT
  USING (status = 'published' OR author_id = auth.uid());
CREATE POLICY "Authors can insert posts" ON posts FOR INSERT
  WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Authors can update own posts" ON posts FOR UPDATE
  USING (auth.uid() = author_id);

-- comments
CREATE POLICY "Approved comments visible to all" ON comments FOR SELECT
  USING (is_approved = true OR author_id = auth.uid());
CREATE POLICY "Authenticated users can comment" ON comments FOR INSERT
  WITH CHECK (auth.uid() = author_id);

-- reactions
CREATE POLICY "Users manage own reactions" ON reactions FOR ALL
  USING (auth.uid() = user_id);

-- bookmarks
CREATE POLICY "Users manage own bookmarks" ON bookmarks FOR ALL
  USING (auth.uid() = user_id);

-- ╔══════════════════════╗
-- ║   Functions           ║
-- ╚══════════════════════╝

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, username, display_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at_profiles BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_updated_at_posts BEFORE UPDATE ON posts FOR EACH ROW EXECUTE FUNCTION update_updated_at();
