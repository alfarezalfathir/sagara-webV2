-- Reference schema for Sagara Itenas ROV v2 (non-destructive)
-- Your existing Supabase tables (`site_content`, `vehicles`, `team_members`, `gallery_posts`)
-- and storage bucket (`sagara-images`) are used directly. Run only if setting up a fresh project.

CREATE TABLE IF NOT EXISTS public.site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE,
  value jsonb,
  hero_badge text,
  hero_title text,
  hero_subtitle text,
  hero_description text,
  cta_primary_label text,
  cta_secondary_label text,
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.vehicles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text,
  name text NOT NULL,
  year text,
  depth_rating text,
  status text DEFAULT 'ACTIVE',
  weight text,
  thrusters text,
  dimensions text,
  description text,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  division text NOT NULL,
  batch text,
  major text,
  avatar_url text,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.gallery_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL DEFAULT 'Pool Test',
  caption text,
  image_url text NOT NULL,
  storage_path text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_posts ENABLE ROW LEVEL SECURITY;

-- Public read access
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'site_content' AND policyname = 'Public read site_content') THEN
    CREATE POLICY "Public read site_content" ON public.site_content FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicles' AND policyname = 'Public read vehicles') THEN
    CREATE POLICY "Public read vehicles" ON public.vehicles FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'team_members' AND policyname = 'Public read team_members') THEN
    CREATE POLICY "Public read team_members" ON public.team_members FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'gallery_posts' AND policyname = 'Public read gallery_posts') THEN
    CREATE POLICY "Public read gallery_posts" ON public.gallery_posts FOR SELECT USING (true);
  END IF;
END $$;

-- Authenticated admin write access
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'site_content' AND policyname = 'Auth write site_content') THEN
    CREATE POLICY "Auth write site_content" ON public.site_content FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'gallery_posts' AND policyname = 'Auth write gallery_posts') THEN
    CREATE POLICY "Auth write gallery_posts" ON public.gallery_posts FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicles' AND policyname = 'Auth write vehicles') THEN
    CREATE POLICY "Auth write vehicles" ON public.vehicles FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'team_members' AND policyname = 'Auth write team_members') THEN
    CREATE POLICY "Auth write team_members" ON public.team_members FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
END $$;

-- Storage bucket `sagara-images` (Public Read, Authenticated Insert/Delete)
INSERT INTO storage.buckets (id, name, public)
VALUES ('sagara-images', 'sagara-images', true)
ON CONFLICT (id) DO NOTHING;

