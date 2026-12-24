import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ExternalLink, Pencil, Plus, Trash2, AlertTriangle } from "lucide-react";
import { ImageUpload } from "@/components/dashboard/ImageUpload";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import {
  issueLabel,
  issueSlug,
  magazineTable,
  useMagazineIssues,
  type MagazineIssue,
  type MagazineIssueInput,
} from "@/lib/magazine";

// Dashboard: create and edit magazine issues. Every issue uses the same
// layout; here the team picks what goes in it.

const KICKERS = ["A Private View", "Long read", "Neighbourhoods", "The Collection"];

const emptyIssue = (number: number): MagazineIssueInput => ({
  number,
  slug: issueSlug(number),
  is_published: false,
  published_at: null,
  city_en: "Istanbul",
  city_ar: "إسطنبول",
  season_en: "",
  season_ar: "",
  cover_image: null,
  cover_lines_en: ["", "", "", ""],
  cover_lines_ar: ["", "", "", ""],
  editor_note_en: "",
  editor_note_ar: "",
  break_image: null,
  break_caption_en: "",
  break_caption_ar: "",
  private_view_slug: null,
  long_read_slug: null,
  property_ids: [],
});

const four = (a: string[] | null | undefined) => [0, 1, 2, 3].map((i) => a?.[i] || "");

interface BlogOption { slug: string; title: string }
interface HomeOption { id: string; title: string; district: string | null; images: string[] | null }

const MagazineManagement = () => {
  const { issues, loading, tableMissing, reload } = useMagazineIssues();
  const [blogs, setBlogs] = useState<BlogOption[]>([]);
  const [homes, setHomes] = useState<HomeOption[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<MagazineIssueInput>(emptyIssue(1));
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<MagazineIssue | null>(null);

  useEffect(() => {
    supabase
      .from("blogs")
      .select("slug, title")
      .eq("published", true)
      .order("title")
      .then(({ data }) => setBlogs((data as BlogOption[]) || []));
    supabase
      .from("properties")
      .select("id, title, district, images")
      .neq("status", "draft")
      .order("created_at", { ascending: false })
      .then(({ data }) => setHomes((data as HomeOption[]) || []));
  }, []);

  // When the table is missing, the list only holds the built-in Issue 01.
  const rows = tableMissing ? [] : issues;

  const set = <K extends keyof MagazineIssueInput>(key: K, value: MagazineIssueInput[K]) => setForm((f) => ({ ...f, [key]: value }));
  const setLine = (lang: "en" | "ar", i: number, v: string) => {
    const key = lang === "en" ? "cover_lines_en" : "cover_lines_ar";
    setForm((f) => {
      const lines = four(f[key]);
      lines[i] = v;
      return { ...f, [key]: lines };
    });
  };
  const toggleHome = (id: string) =>
    setForm((f) => {
      const has = f.property_ids.includes(id);
      if (!has && f.property_ids.length >= 3) {
        toast.error("The Collection shows up to 3 homes");
        return f;
      }
      return { ...f, property_ids: has ? f.property_ids.filter((x) => x !== id) : [...f.property_ids, id] };
    });

  const openNew = () => {
    const next = rows.reduce((m, r) => Math.max(m, r.number), 0) + 1;
    const latest = rows[0];
    setEditingId(null);
    setForm({ ...emptyIssue(next), city_en: latest?.city_en || "Istanbul", city_ar: latest?.city_ar || "إسطنبول" });
    setOpen(true);
  };

  const openEdit = (issue: MagazineIssue) => {
    const { id, ...rest } = issue;
    setEditingId(id);
    setForm({ ...rest, cover_lines_en: four(rest.cover_lines_en), cover_lines_ar: four(rest.cover_lines_ar), property_ids: rest.property_ids || [] });
    setOpen(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.season_en.trim()) {
      toast.error("Add the season (for example: Spring 2027)");
      return;
    }
    if (!form.private_view_slug || !form.long_read_slug) {
      toast.error("Pick the two articles: A Private View and the long read");
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      slug: issueSlug(form.number),
      cover_lines_en: form.cover_lines_en.map((l) => l.trim()),
      cover_lines_ar: form.cover_lines_ar.map((l) => l.trim()),
      published_at: form.is_published ? form.published_at || new Date().toISOString() : form.published_at,
      updated_at: new Date().toISOString(),
    };
    const { error } = editingId
      ? await magazineTable().update(payload).eq("id", editingId)
      : await magazineTable().insert(payload);
    setSaving(false);
    if (error) {
      toast.error(error.message.includes("duplicate") ? `Issue ${issueLabel(form.number)} already exists` : error.message);
      return;
    }
    toast.success(editingId ? "Issue saved" : `Issue ${issueLabel(form.number)} created`);
    setOpen(false);
    reload();
  };

  const remove = async () => {
    if (!deleting) return;
    const { error } = await magazineTable().delete().eq("id", deleting.id);
    if (error) toast.error(error.message);
    else toast.success(`Issue ${issueLabel(deleting.number)} deleted`);
    setDeleting(null);
    reload();
  };

  const blogTitle = (slug: string | null) => blogs.find((b) => b.slug === slug)?.title || slug || "None";

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Magazine</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Every issue uses the same magazine layout. Pick the cover, the cover lines, two journal articles and up to three homes.
            Visitors see every published issue at /magazine, with the newest one on top.
          </p>
        </div>
        <Button onClick={openNew} disabled={tableMissing} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" />
          New issue
        </Button>
      </div>

      {tableMissing && (
        <div className="flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-medium">The magazine table hasn't been created in the database yet.</p>
            <p className="mt-1">
              Run <code className="rounded bg-amber-100 px-1">supabase/migrations/20261214120000_magazine_issues.sql</code> once in the Supabase SQL editor.
              Until then the site shows the built-in Issue 01.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((issue) => (
          <div key={issue.id} className="flex gap-4 rounded-2xl border border-border bg-background p-4">
            <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-md bg-[#EFE6E1]">
              {issue.cover_image ? (
                <img src={issue.cover_image} alt="" className="absolute inset-x-[14%] bottom-[8%] h-[62%] w-[72%] object-cover" />
              ) : (
                <div className="absolute inset-x-[14%] bottom-[8%] h-[62%] w-[72%] bg-[#1D1B18]/15" />
              )}
              <div className="absolute inset-x-0 top-1 text-center font-serif text-3xl leading-none text-[#1D1B18]">Voi</div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-2">
                <span className="font-semibold">Issue {issueLabel(issue.number)}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    issue.is_published ? "bg-emerald-100 text-emerald-800" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {issue.is_published ? "Published" : "Draft"}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                {issue.city_en} · {issue.season_en}
              </div>
              <div className="mt-2 space-y-0.5 text-xs text-muted-foreground">
                <div className="truncate">Private View: {blogTitle(issue.private_view_slug)}</div>
                <div className="truncate">Long read: {blogTitle(issue.long_read_slug)}</div>
                <div>Homes: {issue.property_ids?.length ? issue.property_ids.length : "newest 3"}</div>
              </div>
              <div className="mt-auto flex gap-1 pt-3">
                <Button size="sm" variant="outline" onClick={() => openEdit(issue)}>
                  <Pencil className="mr-1.5 h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button size="sm" variant="ghost" asChild>
                  <a href={`/magazine/${issue.slug}`} target="_blank" rel="noreferrer">
                    <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                    View
                  </a>
                </Button>
                <Button size="sm" variant="ghost" className="ms-auto text-destructive" onClick={() => setDeleting(issue)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? `Edit Issue ${issueLabel(form.number)}` : `New issue: ${issueLabel(form.number)}`}</DialogTitle>
          </DialogHeader>
          <form onSubmit={save} className="space-y-8">
            <section className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Issue number</Label>
                <Input type="number" min={1} value={form.number} onChange={(e) => set("number", Math.max(1, Number(e.target.value) || 1))} />
              </div>
              <div className="space-y-2">
                <Label>Season (English) *</Label>
                <Input placeholder="Spring 2027" value={form.season_en} onChange={(e) => set("season_en", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Season (Arabic)</Label>
                <Input dir="rtl" placeholder="ربيع 2027" value={form.season_ar || ""} onChange={(e) => set("season_ar", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>City (English)</Label>
                <Input value={form.city_en} onChange={(e) => set("city_en", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>City (Arabic)</Label>
                <Input dir="rtl" value={form.city_ar || ""} onChange={(e) => set("city_ar", e.target.value)} />
              </div>
              <div className="flex items-end gap-3 pb-2">
                <Switch checked={form.is_published} onCheckedChange={(v) => set("is_published", v)} id="published" />
                <Label htmlFor="published">{form.is_published ? "Published" : "Draft (only the team can see it)"}</Label>
              </div>
            </section>

            <section className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Cover photo</Label>
                <p className="text-xs text-muted-foreground">Portrait works best. Leave empty to use the Bosphorus photo.</p>
                <ImageUpload bucket="blog-images" currentImage={form.cover_image || undefined} onUpload={(url) => set("cover_image", url || null)} />
              </div>
              <div className="space-y-2">
                <Label>Full-page photo after the contents</Label>
                <p className="text-xs text-muted-foreground">Landscape. The city name is set over it. Leave empty for the ferry photo.</p>
                <ImageUpload bucket="blog-images" currentImage={form.break_image || undefined} onUpload={(url) => set("break_image", url || null)} />
                <Input placeholder="Caption (English)" value={form.break_caption_en || ""} onChange={(e) => set("break_caption_en", e.target.value)} />
                <Input dir="rtl" placeholder="التعليق (عربي)" value={form.break_caption_ar || ""} onChange={(e) => set("break_caption_ar", e.target.value)} />
              </div>
            </section>

            <section className="space-y-3">
              <Label>Cover lines</Label>
              <p className="text-xs text-muted-foreground">One short line per section, printed on the cover.</p>
              {KICKERS.map((k, i) => (
                <div key={k} className="grid items-center gap-2 sm:grid-cols-[140px_1fr_1fr]">
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">{k}</span>
                  <Input placeholder="English" value={form.cover_lines_en[i] || ""} onChange={(e) => setLine("en", i, e.target.value)} />
                  <Input dir="rtl" placeholder="عربي" value={form.cover_lines_ar[i] || ""} onChange={(e) => setLine("ar", i, e.target.value)} />
                </div>
              ))}
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>In this issue (English)</Label>
                <Textarea rows={4} value={form.editor_note_en || ""} onChange={(e) => set("editor_note_en", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>In this issue (Arabic)</Label>
                <Textarea dir="rtl" rows={4} value={form.editor_note_ar || ""} onChange={(e) => set("editor_note_ar", e.target.value)} />
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["private_view_slug", "A Private View *", "A spread: full photo and a coloured page with the title and excerpt."],
                  ["long_read_slug", "Long read *", "Laid out over several pages with photos and a pull quote."],
                ] as const
              ).map(([key, label, hint]) => (
                <div key={key} className="space-y-2">
                  <Label>{label}</Label>
                  <p className="text-xs text-muted-foreground">{hint}</p>
                  <select
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                    value={form[key] || ""}
                    onChange={(e) => set(key, e.target.value || null)}
                  >
                    <option value="">Choose a journal article…</option>
                    {blogs.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.title}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </section>

            <section className="space-y-2">
              <Label>The Collection ({form.property_ids.length}/3)</Label>
              <p className="text-xs text-muted-foreground">Pick up to 3 homes, in the order you click them. Pick none to show the 3 newest.</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {homes.map((h) => {
                  const pos = form.property_ids.indexOf(h.id);
                  return (
                    <button
                      type="button"
                      key={h.id}
                      onClick={() => toggleHome(h.id)}
                      className={`flex items-center gap-3 rounded-lg border p-2 text-start text-sm transition-colors ${
                        pos >= 0 ? "border-foreground bg-muted" : "border-border hover:border-foreground/40"
                      }`}
                    >
                      {h.images?.[0] && <img src={h.images[0]} alt="" className="h-10 w-14 rounded object-cover" />}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{h.title}</span>
                        <span className="block truncate text-xs text-muted-foreground">{h.district}</span>
                      </span>
                      {pos >= 0 && (
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-xs text-background">{pos + 1}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="flex justify-end gap-2 border-t pt-4">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Saving…" : editingId ? "Save issue" : "Create issue"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{deleting ? `Delete Issue ${issueLabel(deleting.number)}?` : ""}</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the issue from the magazine. The journal articles and homes in it are not affected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={remove} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default MagazineManagement;
