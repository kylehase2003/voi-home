import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

// One magazine issue. The layout is the same in every issue; a row only picks
// what goes in it. Stored in the `magazine_issues` table
// (supabase/migrations/20261214120000_magazine_issues.sql).
export interface MagazineIssue {
  id: string;
  number: number;
  slug: string;
  is_published: boolean;
  published_at: string | null;
  city_en: string;
  city_ar: string | null;
  season_en: string;
  season_ar: string | null;
  cover_image: string | null;
  cover_lines_en: string[];
  cover_lines_ar: string[];
  editor_note_en: string | null;
  editor_note_ar: string | null;
  break_image: string | null;
  break_caption_en: string | null;
  break_caption_ar: string | null;
  private_view_slug: string | null;
  long_read_slug: string | null;
  property_ids: string[];
}

export type MagazineIssueInput = Omit<MagazineIssue, "id">;

// Issue 01 as built. Used until the table exists (or if it can't be reached),
// so the magazine never goes blank.
export const FALLBACK_ISSUE: MagazineIssue = {
  id: "issue-01",
  number: 1,
  slug: "issue-01",
  is_published: true,
  published_at: "2026-12-14T00:00:00Z",
  city_en: "Istanbul",
  city_ar: "إسطنبول",
  season_en: "Winter 2026",
  season_ar: "شتاء 2026",
  cover_image: null,
  cover_lines_en: ["A prison, a palace and the Bosphorus", "Pera, in detail", "Nine districts, one city", "Homes currently in our care"],
  cover_lines_ar: ["سجن وقصر والبوسفور", "بيرا بالتفصيل", "تسعة أحياء ومدينة واحدة", "منازل نعرضها حالياً"],
  editor_note_en:
    "Our first issue is about Istanbul, the city we work in every day: the buildings worth stopping for, the neighbourhoods we know street by street, and a few of the homes currently in our care.",
  editor_note_ar:
    "عددنا الأول عن إسطنبول، المدينة التي نعمل فيها كل يوم: المباني التي تستحق التوقف عندها، والأحياء التي نعرفها شارعاً شارعاً، وبعض المنازل التي نعرضها حالياً.",
  break_image: null,
  break_caption_en: "A ferry crosses the Bosphorus between Europe and Asia.",
  break_caption_ar: "عبّارة تعبر البوسفور بين أوروبا وآسيا.",
  private_view_slug: "four-seasons-istanbul-history",
  long_read_slug: "pera-beyoglu-architecture",
  property_ids: [],
};

export const issueLabel = (n: number) => String(n).padStart(2, "0");
export const issueSlug = (n: number) => `issue-${issueLabel(n)}`;

// The table isn't in the generated Supabase types yet.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const magazineTable = () => (supabase as any).from("magazine_issues");

/** Every issue the visitor may see (admins also see drafts), newest first. */
export const useMagazineIssues = () => {
  const [issues, setIssues] = useState<MagazineIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [tableMissing, setTableMissing] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data, error } = await magazineTable().select("*").order("number", { ascending: false });
    if (error) {
      setTableMissing(true);
      setIssues([FALLBACK_ISSUE]);
    } else {
      setTableMissing(false);
      setIssues(data && data.length ? (data as MagazineIssue[]) : [FALLBACK_ISSUE]);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return { issues, loading, tableMissing, reload: load };
};
