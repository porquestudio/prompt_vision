-- =======================================================================================
-- PROMPTVISION - SUPABASE DATABASE SCHEMA
-- =======================================================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- 1. PROFILES TABLE
-- ==========================================
-- Stores user data linked to Supabase Auth
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  full_name TEXT,
  avatar_url TEXT,
  subscription_tier TEXT DEFAULT 'free'::text CHECK (subscription_tier IN ('free', 'pro', 'enterprise'))
);

-- ==========================================
-- 2. PROMPTS TABLE (History)
-- ==========================================
-- Stores the users' generated prompts and settings based on the 8-Step Wizard
CREATE TABLE public.prompts (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  -- Full settings object from the Wizard (Step 1 to 7)
  -- Expected to contain keys like: gender, age, ethnicity, lighting, camera, etc.
  parameters JSONB NOT NULL DEFAULT '{}'::jsonb,
  
  -- The final output string generated
  final_prompt TEXT NOT NULL,
  
  -- The target AI tool the user copied it for (e.g., 'Midjourney', 'DALL-E 3', 'Gemini')
  target_ai TEXT NOT NULL,
  
  -- Allow users to favorite certain generations
  is_favorite BOOLEAN DEFAULT false,
  
  -- Allow soft-deleting or organizing
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'archived', 'deleted'))
);

-- ==========================================
-- 3. PROMPT_OPTIONS TABLE (Wizard Data)
-- ==========================================
-- (Optional Phase 3) For rendering the Wizard items dynamically from DB.
CREATE TABLE public.prompt_options (
  id BIGSERIAL PRIMARY KEY,
  category TEXT NOT NULL, -- e.g., 'lighting', 'camera', 'ethnicity'
  label TEXT NOT NULL,    -- e.g., 'Cinematográfico', 'Lente 85mm'
  description TEXT,       -- Descriptive text for the UI
  translation_mj TEXT,    -- Keyword snippet for Midjourney (e.g., 'cinematic lighting')
  translation_dt TEXT,    -- Keyword snippet for DALL-E (e.g., 'dramatic studio light')
  icon_type TEXT,
  is_active BOOLEAN DEFAULT true
);

-- ==========================================
-- RLS (ROW LEVEL SECURITY) POLICIES
-- ==========================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prompt_options ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read and update their own profile
CREATE POLICY "Users can view own profile" 
ON public.profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Prompts: Users can read, insert, update and delete their own prompts
CREATE POLICY "Users can view own prompts" 
ON public.prompts FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own prompts" 
ON public.prompts FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own prompts" 
ON public.prompts FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own prompts" 
ON public.prompts FOR DELETE USING (auth.uid() = user_id);

-- Prompt Options: Everyone can read active options, but only admins can modify
CREATE POLICY "Anyone can read prompt options" 
ON public.prompt_options FOR SELECT USING (is_active = true);


-- ==========================================
-- FUNÇÕES E TRIGGERS (Auto-update updated_at)
-- ==========================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE PROCEDURE set_updated_at();

-- Trigger to automatically create a profile record when a new Auth User signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    new.id, 
    new.raw_user_meta_data->>'full_name', 
    new.raw_user_meta_data->>'avatar_url'
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
