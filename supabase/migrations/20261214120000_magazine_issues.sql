-- Voi Magazine: one row per issue. The page layout stays the same in every
-- issue; each row picks the cover, the cover lines, the editor's note, the
-- two journal articles (A Private View and the long read) and the homes shown
-- in The Collection.

CREATE TABLE IF NOT EXISTS public.magazine_issues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number integer NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  is_published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  city_en text NOT NULL DEFAULT 'Istanbul',
  city_ar text,
  season_en text NOT NULL,
  season_ar text,
  cover_image text,
  cover_lines_en text[] NOT NULL DEFAULT '{}',
  cover_lines_ar text[] NOT NULL DEFAULT '{}',
  editor_note_en text,
  editor_note_ar text,
  break_image text,
  break_caption_en text,
  break_caption_ar text,
  private_view_slug text,
  long_read_slug text,
  property_ids uuid[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.magazine_issues ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published magazine issues"
ON public.magazine_issues FOR SELECT
USING (is_published = true OR has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert magazine issues"
ON public.magazine_issues FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update magazine issues"
ON public.magazine_issues FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete magazine issues"
ON public.magazine_issues FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Issue 01, as built.
INSERT INTO public.magazine_issues (
  number, slug, is_published, published_at, city_en, city_ar, season_en, season_ar,
  cover_lines_en, cover_lines_ar, editor_note_en, editor_note_ar,
  break_caption_en, break_caption_ar, private_view_slug, long_read_slug
) VALUES (
  1, 'issue-01', true, now(), 'Istanbul', 'إسطنبول', 'Winter 2026', 'شتاء 2026',
  ARRAY['A prison, a palace and the Bosphorus', 'Pera, in detail', 'Nine districts, one city', 'Homes currently in our care'],
  ARRAY['سجن وقصر والبوسفور', 'بيرا بالتفصيل', 'تسعة أحياء ومدينة واحدة', 'منازل نعرضها حالياً'],
  'Our first issue is about Istanbul, the city we work in every day: the buildings worth stopping for, the neighbourhoods we know street by street, and a few of the homes currently in our care.',
  'عددنا الأول عن إسطنبول، المدينة التي نعمل فيها كل يوم: المباني التي تستحق التوقف عندها، والأحياء التي نعرفها شارعاً شارعاً، وبعض المنازل التي نعرضها حالياً.',
  'A ferry crosses the Bosphorus between Europe and Asia.',
  'عبّارة تعبر البوسفور بين أوروبا وآسيا.',
  'four-seasons-istanbul-history', 'pera-beyoglu-architecture'
) ON CONFLICT (slug) DO NOTHING;
