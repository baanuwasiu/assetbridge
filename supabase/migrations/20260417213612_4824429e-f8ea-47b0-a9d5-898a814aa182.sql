-- Team members table
CREATE TABLE public.team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  email TEXT,
  phone TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active team members"
ON public.team_members FOR SELECT
USING (active = true);

CREATE POLICY "Admins can manage team members"
ON public.team_members FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Moderators can manage team members"
ON public.team_members FOR ALL
USING (has_role(auth.uid(), 'moderator'::app_role));

CREATE TRIGGER update_team_members_updated_at
BEFORE UPDATE ON public.team_members
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Job openings table
CREATE TABLE public.job_openings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  department TEXT,
  location TEXT NOT NULL DEFAULT 'Abuja, Nigeria',
  employment_type TEXT NOT NULL DEFAULT 'FULL_TIME',
  description TEXT NOT NULL,
  responsibilities TEXT[] DEFAULT '{}'::text[],
  requirements TEXT[] DEFAULT '{}'::text[],
  salary_range TEXT,
  application_email TEXT NOT NULL DEFAULT 'careers@assetbridge.com',
  active BOOLEAN NOT NULL DEFAULT true,
  posted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  closes_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.job_openings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active job openings"
ON public.job_openings FOR SELECT
USING (active = true);

CREATE POLICY "Admins can manage job openings"
ON public.job_openings FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Moderators can manage job openings"
ON public.job_openings FOR ALL
USING (has_role(auth.uid(), 'moderator'::app_role));

CREATE TRIGGER update_job_openings_updated_at
BEFORE UPDATE ON public.job_openings
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed team members with industry-standard real estate roles
INSERT INTO public.team_members (full_name, role, bio, avatar_url, email, sort_order) VALUES
('Adebayo Okonkwo', 'Chief Executive Officer', 'Over 20 years of experience in luxury real estate across West Africa, Adebayo leads AssetBridge with a vision for excellence and integrity.', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop', 'adebayo@assetbridge.com', 1),
('Ngozi Adeleke', 'Head of Sales', 'A seasoned sales strategist who has closed over ₦50 billion in property transactions, specializing in high-net-worth client portfolios.', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop', 'ngozi@assetbridge.com', 2),
('Ibrahim Suleiman', 'Director of Operations', 'Ensures seamless service delivery across all AssetBridge touchpoints, with a background in luxury hospitality and property management.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', 'ibrahim@assetbridge.com', 3),
('Funmi Bello', 'Head of Marketing', 'Award-winning marketer crafting compelling property stories that connect discerning buyers with their dream homes.', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop', 'funmi@assetbridge.com', 4),
('Chinedu Eze', 'Senior Property Consultant', 'Specializing in commercial and investment properties across Abuja''s most prestigious neighborhoods.', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop', 'chinedu@assetbridge.com', 5),
('Aisha Mohammed', 'Senior Property Consultant', 'Expert in luxury residential properties in Maitama, Asokoro, and Garki districts.', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop', 'aisha@assetbridge.com', 6);
