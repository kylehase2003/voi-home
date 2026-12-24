import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DOMPurify from "dompurify";
import { ArrowRight, ArrowUpRight, ChevronDown, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { issueLabel, useMagazineIssues, type MagazineIssue } from "@/lib/magazine";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import RevealOnScroll from "@/components/RevealOnScroll";
import { supabase } from "@/integrations/supabase/client";
import { getTranslatedContent } from "@/lib/i18n-content";
import { useProperties } from "@/hooks/useProperties";
import { MUNICIPALITIES } from "@/data/municipalities";
import { whatsappLink } from "@/lib/whatsapp";
import coverPhoto from "@/assets/photos/hero-bosphorus.webp";
import breakPhoto from "@/assets/photos/scroller-bosphorus-ferry.webp";
import turretPhoto from "@/assets/photos/scroller-turret.webp";
import peraFacades from "@/assets/photos/scroller-pera-facades.webp";
import beyogluPhoto from "@/assets/photos/districts/beyoglu.webp";
import galataPhoto from "@/assets/photos/about-galata.webp";
import rooftopsPhoto from "@/assets/photos/about-rooftops.webp";

// Voi Magazine. A page that reads like a printed magazine: each section is
// composed as a page or a spread (cover, contents, a section break, "A
// Private View", a long read, a district collage, the collection, a
// citizenship page and a colophon), with folios (page numbers) along the
// bottom. Layout references: Inigo's Almanac (stories, asymmetric columns,
// credits), Kinfolk (restraint), Openhouse and Pascol (loose photo collage),
// GAWA (issue identity).
//
// Every issue uses this layout. What goes in it (cover, cover lines, editor's
// note, the two journal articles, the homes) comes from the magazine_issues
// table, edited in the dashboard. /magazine is the archive of every issue
// (MagazineArchive.tsx); /magazine/issue-01 etc. show a specific one.

const PAPER = "#EFE6E1";
const INK = "#1D1B18";

type Lang = "en" | "ar";

const COPY = {
  en: {
    seoTitle: (n: string, city: string) => `Voi Magazine, Issue ${n}: ${city}`,
    seoDescription: (n: string) => `Issue ${n} of Voi Magazine: stories from Istanbul, the neighbourhoods we know best, the homes in our care and Turkish citizenship, explained.`,
    issue: (n: string) => `Issue ${n}`,
    allIssues: "All issues",
    draft: "Draft",
    coverKickers: ["A Private View", "Long read", "Neighbourhoods", "The Collection"],
    contents: "Contents",
    inThisIssue: "In this issue",
    entries: [
      { page: "04", anchor: "private-view", title: "A Private View", sub: "" },
      { page: "08", anchor: "long-read", title: "Long read", sub: "" },
      { page: "14", anchor: "neighbourhoods", title: "Nine neighbourhoods", sub: "A field guide to the districts we work in" },
      { page: "18", anchor: "collection", title: "The Collection", sub: "Homes currently in our care" },
      { page: "22", anchor: "citizenship", title: "Citizenship, explained", sub: "What a USD 400,000 home can open" },
      { page: "24", anchor: "colophon", title: "Colophon", sub: "Credits, and how to reach us" },
    ],
    privateView: "A Private View",
    readStory: "Read the full story",
    words: "Words",
    wordsBy: "Voi Home Journal",
    photography: "Photography",
    photographyBy: "Unsplash and Voi Home",
    longReadKicker: "Long read · Architecture",
    continueReading: "Continue reading",
    hoodsTitle: "Nine neighbourhoods,",
    hoodsTitleItalic: "one city.",
    hoodsIntro: "From the Bosphorus villages of Sarıyer to the old city of Fatih and the new towers of Ataşehir: the districts we know best, each with its own guide.",
    readGuide: "Read the guide",
    collectionTitle: "The Collection",
    collectionIntro: "A few homes currently in our care. Ask us about any of them.",
    bed: "bedrooms",
    viewHome: "View the home",
    citizenshipTitle: "Citizenship, explained",
    citizenshipBody:
      "Buy qualifying property worth at least USD 400,000, keep it for three years, and you, your spouse and your children under 18 can apply for Turkish citizenship. Our guide walks through the requirements, every step and the costs.",
    citizenshipFigureNote: "Minimum qualifying property value",
    citizenshipCta: "Read the citizenship guide",
    colophon: "Colophon",
    issueKey: "Issue",
    publishedBy: ["Published by", "Voi Home, Istanbul"],
    nextIssue: "Next issue",
    inPreparation: "In preparation",
    pastIssues: "Past issues",
    otherIssues: "More issues",
    speak: "Speak with us",
    contact: "Contact",
    page: "Page",
  },
  ar: {
    seoTitle: (n: string, city: string) => `مجلة Voi، العدد ${n}: ${city}`,
    seoDescription: (n: string) => `العدد ${n} من مجلة Voi: قصص من إسطنبول، والأحياء التي نعرفها جيداً، والمنازل التي نعرضها، والجنسية التركية بوضوح.`,
    issue: (n: string) => `العدد ${n}`,
    allIssues: "كل الأعداد",
    draft: "مسودة",
    coverKickers: ["نظرة خاصة", "قراءة مطوّلة", "الأحياء", "المجموعة"],
    contents: "المحتويات",
    inThisIssue: "في هذا العدد",
    entries: [
      { page: "04", anchor: "private-view", title: "نظرة خاصة", sub: "" },
      { page: "08", anchor: "long-read", title: "قراءة مطوّلة", sub: "" },
      { page: "14", anchor: "neighbourhoods", title: "تسعة أحياء", sub: "دليل للأحياء التي نعمل فيها" },
      { page: "18", anchor: "collection", title: "المجموعة", sub: "منازل نعرضها حالياً" },
      { page: "22", anchor: "citizenship", title: "الجنسية بوضوح", sub: "ما الذي يفتحه منزل بقيمة 400,000 دولار" },
      { page: "24", anchor: "colophon", title: "بيانات العدد", sub: "الحقوق وطرق التواصل" },
    ],
    privateView: "نظرة خاصة",
    readStory: "اقرأ القصة كاملة",
    words: "النص",
    wordsBy: "مدوّنة Voi Home",
    photography: "التصوير",
    photographyBy: "Unsplash و Voi Home",
    longReadKicker: "قراءة مطوّلة · عمارة",
    continueReading: "تابع القراءة",
    hoodsTitle: "تسعة أحياء،",
    hoodsTitleItalic: "ومدينة واحدة.",
    hoodsIntro: "من قرى البوسفور في ساريير إلى المدينة القديمة في الفاتح وأبراج أتاشهير الجديدة: الأحياء التي نعرفها جيداً، ولكل منها دليله.",
    readGuide: "اقرأ الدليل",
    collectionTitle: "المجموعة",
    collectionIntro: "بعض المنازل التي نعرضها حالياً. اسألنا عن أي منها.",
    bed: "غرف نوم",
    viewHome: "شاهد المنزل",
    citizenshipTitle: "الجنسية بوضوح",
    citizenshipBody:
      "اشترِ عقاراً مؤهلاً بقيمة لا تقل عن 400,000 دولار أمريكي واحتفظ به ثلاث سنوات، ليحق لك ولزوجك ولأبنائك دون الثامنة عشرة التقدّم بطلب الجنسية التركية. يشرح دليلنا الشروط وكل خطوة والتكاليف.",
    citizenshipFigureNote: "الحد الأدنى لقيمة العقار المؤهل",
    citizenshipCta: "اقرأ دليل الجنسية",
    colophon: "بيانات العدد",
    issueKey: "العدد",
    publishedBy: ["الناشر", "Voi Home، إسطنبول"],
    nextIssue: "العدد القادم",
    inPreparation: "قيد الإعداد",
    pastIssues: "أعداد سابقة",
    otherIssues: "أعداد أخرى",
    speak: "تحدّث إلينا",
    contact: "تواصل معنا",
    page: "صفحة",
  },
};

interface Article {
  slug: string;
  title: string;
  title_ar: string | null;
  excerpt: string;
  excerpt_ar: string | null;
  content: string;
  content_ar: string | null;
  featured_image: string | null;
}

// Page numbers along the bottom of each page, like a printed folio.
const Folio = ({ left, right, light = false }: { left: string; right: string; light?: boolean }) => (
  <div
    className={`flex items-center justify-between px-6 md:px-12 pb-6 pt-10 text-[11px] uppercase tracking-[2px] ${
      light ? "text-white/55" : "text-[#1D1B18]/50"
    }`}
  >
    <span>{left}</span>
    <span className="font-mono tracking-normal">{right}</span>
  </div>
);

// Picks the issue from the URL (or the newest published one) and renders it.
const Magazine = () => {
  const { issueSlug } = useParams();
  const { issues, loading } = useMagazineIssues();
  if (loading) return <div className="min-h-screen" style={{ background: PAPER }}><Header /></div>;
  const issue = issues.find((i) => i.slug === issueSlug);
  if (!issue) return <Navigate to="/magazine" replace />;
  return <MagazineIssueView key={issue.slug} issue={issue} issues={issues} canonicalPath={`/magazine/${issue.slug}`} />;
};

const MagazineIssueView = ({ issue, issues, canonicalPath }: { issue: MagazineIssue; issues: MagazineIssue[]; canonicalPath: string }) => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const isRTL = i18n.language === "ar";
  const lang: Lang = isRTL ? "ar" : "en";
  const c = COPY[lang];
  const serif = isRTL ? "font-arabic" : "font-serif";

  // Issue-specific text, Arabic where it has been written, English otherwise.
  const n = issueLabel(issue.number);
  const pick = (en: string | null, ar: string | null) => (isRTL && ar ? ar : en || "");
  const city = pick(issue.city_en, issue.city_ar);
  const season = pick(issue.season_en, issue.season_ar);
  const coverLines = isRTL && issue.cover_lines_ar?.some(Boolean) ? issue.cover_lines_ar : issue.cover_lines_en;
  const editorNote = pick(issue.editor_note_en, issue.editor_note_ar);
  const breakCaption = pick(issue.break_caption_en, issue.break_caption_ar);
  const issueName = c.issue(n);
  const running = `Voi · ${issueName} · ${city}`;
  const cover = issue.cover_image || coverPhoto;

  // Other issues, for the switcher and the shelf on the back page.
  const newer = issues.filter((i) => i.number > issue.number && i.is_published).sort((a, b) => a.number - b.number)[0];
  const others = issues.filter((i) => i.slug !== issue.slug);
  const issueHref = (i: MagazineIssue) => `/magazine/${i.slug}`;

  const [articles, setArticles] = useState<Record<string, Article>>({});
  const [hovered, setHovered] = useState(0);
  const { properties } = useProperties();
  const collection = useMemo(() => {
    if (!issue.property_ids?.length) return properties.slice(0, 3);
    return issue.property_ids.map((id) => properties.find((p) => p.id === id)).filter(Boolean).slice(0, 3) as typeof properties;
  }, [properties, issue.property_ids]);

  useEffect(() => {
    const slugs = [issue.private_view_slug, issue.long_read_slug].filter(Boolean) as string[];
    if (!slugs.length) return;
    supabase
      .from("blogs")
      .select("slug, title, title_ar, excerpt, excerpt_ar, content, content_ar, featured_image")
      .in("slug", slugs)
      .eq("published", true)
      .then(({ data }) => {
        const map: Record<string, Article> = {};
        (data || []).forEach((a) => (map[a.slug] = a as Article));
        setArticles(map);
      });
  }, [issue.private_view_slug, issue.long_read_slug]);

  const pv = issue.private_view_slug ? articles[issue.private_view_slug] : undefined;
  const lr = issue.long_read_slug ? articles[issue.long_read_slug] : undefined;

  const entries = c.entries.map((e) =>
    e.anchor === "private-view" && pv
      ? { ...e, sub: getTranslatedContent(pv, "title", i18n.language) }
      : e.anchor === "long-read" && lr
        ? { ...e, sub: getTranslatedContent(lr, "title", i18n.language) }
        : e,
  );

  // The long read's paragraphs, so they can be laid out in columns around photos.
  const paragraphs = useMemo(() => {
    if (!lr) return [] as { html: string; text: string }[];
    const html = DOMPurify.sanitize(getTranslatedContent(lr, "content", i18n.language));
    const doc = new DOMParser().parseFromString(html, "text/html");
    return Array.from(doc.querySelectorAll("p"))
      .map((p) => ({ html: p.innerHTML, text: p.textContent || "" }))
      .filter((p) => p.text.trim().length > 60);
  }, [lr, i18n.language]);
  const pullQuote = useMemo(() => {
    const source = paragraphs[2]?.text || paragraphs[1]?.text || "";
    const first = source.split(/(?<=[.!?؟])\s/)[0];
    return first.length > 30 ? first : "";
  }, [paragraphs]);

  const contentsImages = [pv?.featured_image || turretPhoto, lr?.featured_image || peraFacades, beyogluPhoto, collection[0]?.images?.[0] || galataPhoto, cover, rooftopsPhoto];

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  // Loose, hand-laid collage positions for the nine districts (desktop).
  const collage = [
    { pos: "md:col-start-1 md:col-span-4 md:mt-0", ratio: "aspect-[4/5]" },
    { pos: "md:col-start-6 md:col-span-3 md:mt-28", ratio: "aspect-[3/4]" },
    { pos: "md:col-start-10 md:col-span-3 md:mt-10", ratio: "aspect-[4/5]" },
    { pos: "md:col-start-2 md:col-span-3 md:-mt-6", ratio: "aspect-[3/4]" },
    { pos: "md:col-start-6 md:col-span-5 md:mt-20", ratio: "aspect-[16/11]" },
    { pos: "md:col-start-1 md:col-span-3 md:mt-16", ratio: "aspect-[4/5]" },
    { pos: "md:col-start-5 md:col-span-3 md:-mt-10", ratio: "aspect-[3/4]" },
    { pos: "md:col-start-9 md:col-span-4 md:mt-24", ratio: "aspect-[4/5]" },
    { pos: "md:col-start-3 md:col-span-4 md:mt-4", ratio: "aspect-[16/11]" },
  ];

  return (
    <div className="min-h-screen" style={{ background: PAPER, color: INK }} dir={isRTL ? "rtl" : "ltr"}>
      <SEOHead title={c.seoTitle(n, city)} description={c.seoDescription(n)} path={canonicalPath} breadcrumbs={[{ name: "Magazine", path: "/magazine" }]} />
      <Header />

      <main className="pt-24">
        {/* 01 · Cover */}
        <section className="relative overflow-hidden" aria-label="Cover">
          <div className="flex items-center justify-between px-6 md:px-12 pt-6 text-[11px] uppercase tracking-[2.5px]">
            {issues.length > 1 ? (
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger className="inline-flex items-center gap-1.5 uppercase tracking-[2.5px] outline-none hover:text-burgundy focus-visible:text-burgundy">
                  {issueName}
                  <ChevronDown className="h-3.5 w-3.5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[240px] rounded-none border-[#1D1B18]/15 bg-[#EFE6E1] p-1 text-[#1D1B18]">
                  <DropdownMenuItem onSelect={() => navigate("/magazine")} className="cursor-pointer rounded-none px-3 pb-2 pt-2 text-[10px] uppercase tracking-[2px] text-[#1D1B18]/55 focus:bg-[#1D1B18]/[0.06]">{c.allIssues} →</DropdownMenuItem>
                  {issues.map((i) => (
                    <DropdownMenuItem
                      key={i.slug}
                      onSelect={() => navigate(issueHref(i))}
                      className="flex cursor-pointer items-baseline gap-3 rounded-none px-3 py-2.5 focus:bg-[#1D1B18]/[0.06]"
                    >
                      <span className="font-mono text-xs text-burgundy">{issueLabel(i.number)}</span>
                      <span className={`flex-1 text-lg leading-none ${serif}`}>{pick(i.season_en, i.season_ar)}</span>
                      {!i.is_published && <span className="text-[10px] uppercase tracking-[1.5px] text-[#1D1B18]/50">{c.draft}</span>}
                      {i.slug === issue.slug && <Check className="h-3.5 w-3.5 self-center" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/magazine" className="hover:text-burgundy">{issueName}</Link>
            )}
            <span>
              {city}
              {!issue.is_published && <span className="ms-3 bg-burgundy px-2 py-0.5 text-white">{c.draft}</span>}
            </span>
            <span>{season}</span>
          </div>
          <h1
            className="font-serif text-center leading-[0.78] tracking-[-0.04em] select-none text-[clamp(120px,27vw,440px)] mt-4"
            dir="ltr"
          >
            Voi
          </h1>
          <div className="relative mx-auto -mt-[4vw] w-[min(78vw,520px)] md:w-[min(40vw,560px)] z-10">
            <img src={cover} alt="" className="aspect-[4/5] w-full object-cover shadow-[0_40px_80px_-30px_rgba(29,27,24,0.45)]" />
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-6 px-6 md:px-12 pt-10 md:-mt-[22rem] md:grid-cols-[1fr_minmax(0,40vw)_1fr] md:gap-x-10 md:pt-0 md:pb-24 relative">
            {[0, 1].map((col) => (
              <div key={col} className={`space-y-8 ${col === 1 ? "md:col-start-3 md:text-end" : ""}`}>
                {[col * 2, col * 2 + 1].map((k) =>
                  coverLines[k] ? (
                    <div key={k}>
                      <div className="text-[10px] uppercase tracking-[2px] text-burgundy">{c.coverKickers[k]}</div>
                      <div className={`mt-1 text-xl md:text-2xl italic leading-tight ${serif}`}>{coverLines[k]}</div>
                    </div>
                  ) : null,
                )}
              </div>
            ))}
          </div>
          <Folio left={running} right="01" />
        </section>

        {/* 02 · Contents */}
        <section className="border-t border-[#1D1B18]/15" aria-label={c.contents}>
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-12 py-20 md:grid-cols-[1fr_1.4fr_1fr] md:gap-14 md:py-28">
            <RevealOnScroll>
              <h2 className={`text-6xl md:text-7xl italic leading-none ${serif}`}>{c.contents}</h2>
              <div className="mt-10 text-[10px] uppercase tracking-[2px] text-[#1D1B18]/60">{c.inThisIssue}</div>
              <p className={`mt-3 max-w-xs text-lg leading-[1.6] ${serif}`}>{editorNote}</p>
            </RevealOnScroll>
            <ol className="border-t border-[#1D1B18]/20">
              {entries.map((e, i) => (
                <li key={e.anchor} className="border-b border-[#1D1B18]/20">
                  <button
                    type="button"
                    onMouseEnter={() => setHovered(i)}
                    onFocus={() => setHovered(i)}
                    onClick={() => scrollTo(e.anchor)}
                    className="group flex w-full items-baseline gap-5 py-5 text-start"
                  >
                    <span className="w-8 shrink-0 font-mono text-xs text-burgundy">{e.page}</span>
                    <span className="flex-1">
                      <span className={`block text-2xl md:text-[28px] leading-tight transition-colors group-hover:text-burgundy ${serif}`}>{e.title}</span>
                      <span className="mt-1 block text-sm text-[#1D1B18]/60">{e.sub}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 self-center opacity-0 transition-opacity group-hover:opacity-70 rtl:rotate-180" />
                  </button>
                </li>
              ))}
            </ol>
            <div className="relative hidden md:block">
              <div className="sticky top-32 aspect-[3/4] overflow-hidden rounded-[2px]">
                {contentsImages.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${hovered === i ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <Folio left={running} right="02" />
        </section>

        {/* 03 · Section break */}
        <section className="relative h-[88vh] min-h-[560px] overflow-hidden bg-black" aria-label={city}>
          <img src={issue.break_image || breakPhoto} alt="" className="absolute inset-0 h-full w-full object-cover opacity-90" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
          <div
            className={`absolute inset-x-0 bottom-[6vh] text-center text-white leading-[0.8] tracking-[-0.03em] text-[clamp(72px,17vw,280px)] ${serif}`}
          >
            {city}
          </div>
          <div className="absolute bottom-0 inset-x-0">
            <div className="flex items-center justify-between px-6 md:px-12 pb-6 text-[11px] uppercase tracking-[2px] text-white/60">
              <span className="normal-case italic tracking-normal text-sm">{breakCaption}</span>
              <span className="font-mono tracking-normal">03</span>
            </div>
          </div>
        </section>

        {/* 04-05 · A Private View (spread: full photo left, coloured page right) */}
        <section id="private-view" className="grid scroll-mt-24 md:grid-cols-2 md:min-h-[100svh]" aria-label={c.privateView}>
          <div className="relative min-h-[60vh] overflow-hidden">
            <img src={pv?.featured_image || turretPhoto} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <span className="absolute bottom-6 start-6 font-mono text-[11px] text-white/80">04</span>
          </div>
          <div className="relative flex flex-col bg-burgundy text-[#F2EAE4]">
            <div className="flex flex-1 flex-col items-center justify-center px-8 py-20 text-center md:px-16">
              <div className="text-[10px] uppercase tracking-[2.5px] text-[#F2EAE4]/70">{issueName} · {city}</div>
              <h2 className={`mt-6 text-6xl md:text-[88px] italic leading-[0.95] ${serif}`}>{c.privateView}</h2>
              <img src={turretPhoto} alt="" loading="lazy" className="mt-10 aspect-[3/4] w-40 md:w-48 rounded-[999px] object-cover" />
              {pv && (
                <>
                  <p className={`mt-10 max-w-md text-2xl leading-snug ${serif}`}>{getTranslatedContent(pv, "title", i18n.language)}</p>
                  <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-[#F2EAE4]/75">{getTranslatedContent(pv, "excerpt", i18n.language)}</p>
                  <Link
                    to={`/blog/${pv.slug}`}
                    className="mt-8 inline-flex items-center gap-2 border-b border-[#F2EAE4]/50 pb-1 text-sm tracking-wide hover:border-[#F2EAE4]"
                  >
                    {c.readStory}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </>
              )}
            </div>
            <Folio left={running} right="05" light />
          </div>
        </section>

        {/* 08-13 · Long read (Inigo Almanac layout) */}
        <section id="long-read" className="scroll-mt-24 border-t border-[#1D1B18]/15" aria-label={c.longReadKicker}>
          {lr && (
            <div className="mx-auto max-w-7xl px-6 md:px-12 pt-20 md:pt-28">
              <div className="grid gap-10 md:grid-cols-12">
                <RevealOnScroll className="md:col-span-8">
                  <div className="text-[10px] uppercase tracking-[2.5px] text-burgundy">{c.longReadKicker}</div>
                  <h2 className={`mt-5 text-[clamp(40px,5.2vw,78px)] leading-[1.02] tracking-[-0.02em] ${serif}`}>
                    {getTranslatedContent(lr, "title", i18n.language)}
                  </h2>
                  <p className={`mt-8 max-w-2xl text-2xl md:text-[28px] italic leading-[1.35] text-[#1D1B18]/85 ${serif}`}>
                    {getTranslatedContent(lr, "excerpt", i18n.language)}
                  </p>
                  <dl className="mt-10 flex gap-12 text-sm">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[2px] text-[#1D1B18]/55">{c.words}</dt>
                      <dd className={`mt-1 italic ${serif} text-lg`}>{c.wordsBy}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[2px] text-[#1D1B18]/55">{c.photography}</dt>
                      <dd className={`mt-1 italic ${serif} text-lg`}>{c.photographyBy}</dd>
                    </div>
                  </dl>
                </RevealOnScroll>
                <div className="hidden md:col-span-3 md:col-start-10 md:flex md:items-start md:justify-end">
                  <img src={peraFacades} alt="" loading="lazy" className="aspect-[3/4] w-44 rounded-[999px] object-cover" />
                </div>
              </div>

              {/* Photo left, first paragraphs right */}
              <div className="mt-20 grid gap-10 md:grid-cols-12 md:gap-12">
                <RevealOnScroll className="md:col-span-5">
                  <img src={lr.featured_image || beyogluPhoto} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover" />
                </RevealOnScroll>
                <div className={`md:col-span-6 md:col-start-7 space-y-5 text-[17px] leading-[1.75] ${isRTL ? "" : "font-serif text-[19px]"}`}>
                  {paragraphs.slice(0, 3).map((p, i) => (
                    <p
                      key={i}
                      className={i === 0 && !isRTL ? "first-letter:float-left first-letter:me-3 first-letter:mt-1 first-letter:text-[82px] first-letter:leading-[0.8] first-letter:text-burgundy" : ""}
                      dangerouslySetInnerHTML={{ __html: p.html }}
                    />
                  ))}
                </div>
              </div>

              {pullQuote && (
                <RevealOnScroll className="mx-auto my-20 max-w-4xl text-center md:my-28">
                  <blockquote className={`text-3xl md:text-5xl italic leading-[1.2] text-burgundy ${serif}`}>“{pullQuote}”</blockquote>
                </RevealOnScroll>
              )}

              {/* Text left, photos right */}
              <div className="grid gap-10 md:grid-cols-12 md:gap-12">
                <div className={`md:col-span-5 space-y-5 text-[17px] leading-[1.75] ${isRTL ? "" : "font-serif text-[19px]"}`}>
                  {paragraphs.slice(3, 6).map((p, i) => (
                    <p key={i} dangerouslySetInnerHTML={{ __html: p.html }} />
                  ))}
                  <Link to={`/blog/${lr.slug}`} className="inline-flex items-center gap-2 pt-4 font-sans text-sm text-burgundy hover:underline">
                    {c.continueReading}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
                <RevealOnScroll className="md:col-span-6 md:col-start-7 md:mt-24">
                  <img src={beyogluPhoto} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                  <p className="mt-3 text-sm italic text-[#1D1B18]/60">{MUNICIPALITIES.find((m) => m.blogSlug === "beyoglu")?.name[isRTL ? "ar" : "en"]}</p>
                </RevealOnScroll>
              </div>

              <RevealOnScroll className="mt-16 md:mt-24 md:px-[8%]">
                <img src={galataPhoto} alt="" loading="lazy" className="aspect-[21/9] w-full object-cover grayscale" />
              </RevealOnScroll>
            </div>
          )}
          <Folio left={running} right="13" />
        </section>

        {/* 14-17 · Nine neighbourhoods (loose collage) */}
        <section id="neighbourhoods" className="scroll-mt-24 border-t border-[#1D1B18]/15" aria-label={c.hoodsTitle}>
          <div className="mx-auto max-w-7xl px-6 md:px-12 pt-20 md:pt-28">
            <RevealOnScroll className="grid gap-8 md:grid-cols-12">
              <h2 className={`md:col-span-7 text-[clamp(44px,6vw,96px)] leading-[0.98] tracking-[-0.02em] ${serif}`}>
                {c.hoodsTitle} <em className="text-burgundy">{c.hoodsTitleItalic}</em>
              </h2>
              <p className={`md:col-span-4 md:col-start-9 self-end text-lg leading-[1.6] ${serif}`}>{c.hoodsIntro}</p>
            </RevealOnScroll>

            <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-10 md:mt-24 md:grid-cols-12 md:gap-x-8 md:gap-y-6">
              {MUNICIPALITIES.map((m, i) => (
                <Link key={m.blogSlug} to={`/blog/${m.blogSlug}`} className={`group block ${collage[i].pos}`}>
                  <div className={`overflow-hidden ${collage[i].ratio}`}>
                    <img
                      src={m.image}
                      alt={m.name[isRTL ? "ar" : "en"]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-burgundy">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`text-xl italic ${serif}`}>{m.name[isRTL ? "ar" : "en"]}</span>
                    <span className="ms-auto text-[10px] uppercase tracking-[1.5px] text-[#1D1B18]/50 opacity-0 transition-opacity group-hover:opacity-100">
                      {c.readGuide}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <Folio left={running} right="17" />
        </section>

        {/* 18-21 · The Collection (homes captioned like a fashion story) */}
        {collection.length > 0 && (
          <section id="collection" className="scroll-mt-24 border-t border-[#1D1B18]/15" aria-label={c.collectionTitle}>
            <div className="mx-auto max-w-7xl px-6 md:px-12 pt-20 md:pt-28">
              <RevealOnScroll className="text-center">
                <h2 className={`text-6xl md:text-8xl italic leading-none ${serif}`}>{c.collectionTitle}</h2>
                <p className={`mx-auto mt-6 max-w-md text-lg ${serif}`}>{c.collectionIntro}</p>
              </RevealOnScroll>
              <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
                {collection.map((p, i) => {
                  const layout = [
                    "md:col-span-7",
                    "md:col-span-4 md:col-start-9 md:mt-40",
                    "md:col-span-5 md:col-start-5 md:mt-6",
                  ][i];
                  const ratio = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[4/3]"][i];
                  return (
                    <Link key={p.id} to={`/property/${p.slug}`} className={`group block ${layout}`}>
                      <div className={`overflow-hidden ${ratio}`}>
                        <img
                          src={p.images?.[0]}
                          alt={getTranslatedContent(p, "title", i18n.language)}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                      <p className={`mt-4 text-[15px] leading-[1.6] ${serif}`}>
                        <span className="me-2 font-mono text-[11px] text-burgundy">{String(i + 1).padStart(2, "0")}</span>
                        <em className="text-lg">{getTranslatedContent(p, "title", i18n.language)}</em>
                        {", "}
                        {p.district || p.location}
                        {p.bedrooms ? `. ${p.bedrooms} ${c.bed}` : ""}
                        {p.area_sqm ? `, ${p.area_sqm.toLocaleString()} m²` : ""}
                        {`. $${p.price.toLocaleString()}.`}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs uppercase tracking-[1.5px] text-[#1D1B18]/55 group-hover:text-burgundy">
                        {c.viewHome}
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
            <Folio left={running} right="21" />
          </section>
        )}

        {/* 22-23 · Citizenship, explained */}
        <section id="citizenship" className="scroll-mt-24 border-t border-[#1D1B18]/15" aria-label={c.citizenshipTitle}>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 md:px-12 py-20 md:py-32">
            <RevealOnScroll>
              <div className="font-serif text-[clamp(72px,11vw,170px)] leading-[0.9] tracking-[-0.03em] text-burgundy" dir="ltr">
                $400,000
              </div>
              <div className="mt-4 text-[11px] uppercase tracking-[2px] text-[#1D1B18]/60">{c.citizenshipFigureNote}</div>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <h2 className={`text-4xl md:text-6xl italic leading-[1.05] ${serif}`}>{c.citizenshipTitle}</h2>
              <p className={`mt-6 max-w-lg text-lg leading-[1.7] ${serif}`}>{c.citizenshipBody}</p>
              <Link
                to="/turkish-citizenship"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-burgundy px-6 text-[15px] text-white transition-colors hover:bg-burgundy/90"
              >
                {c.citizenshipCta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </RevealOnScroll>
          </div>
          <Folio left={running} right="23" />
        </section>

        {/* 24 · Colophon (back page) */}
        <section id="colophon" className="scroll-mt-24 bg-black text-[#F2EAE4]" aria-label={c.colophon}>
          <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-12 md:px-12 py-24 md:py-32">
            <div className="md:col-span-5">
              <div className="font-serif text-[clamp(96px,14vw,200px)] leading-[0.8] tracking-[-0.04em]" dir="ltr">Voi</div>
              <div className="mt-4 text-[11px] uppercase tracking-[2.5px] text-white/55">{issueName} · {city} · {season}</div>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <h2 className={`text-3xl italic ${serif}`}>{c.colophon}</h2>
              <dl className="mt-8 divide-y divide-white/15 border-y border-white/15">
                {[
                  [c.issueKey, `${n}, ${city}, ${season}`],
                  c.publishedBy,
                  [c.words, c.wordsBy],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-4 text-sm">
                    <dt className="uppercase tracking-[1.5px] text-white/50 text-[11px]">{k}</dt>
                    <dd className={`text-base ${serif}`}>{v}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-6 py-4 text-sm">
                  <dt className="uppercase tracking-[1.5px] text-white/50 text-[11px]">{c.nextIssue}</dt>
                  <dd className={`text-base ${serif}`}>
                    {newer ? (
                      <Link to={issueHref(newer)} className="inline-flex items-center gap-2 border-b border-white/40 hover:border-white">
                        {c.issue(issueLabel(newer.number))}, {pick(newer.season_en, newer.season_ar)}
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                      </Link>
                    ) : (
                      c.inPreparation
                    )}
                  </dd>
                </div>
              </dl>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#F2EAE4] px-6 text-[15px] text-black transition-colors hover:bg-white"
                >
                  {c.speak}
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 text-[15px] transition-colors hover:bg-white hover:text-black"
                >
                  {c.contact}
                </Link>
              </div>
            </div>
          </div>

          {/* The shelf: every other issue, as small covers */}
          {others.length > 0 && (
            <div className="mx-auto max-w-7xl border-t border-white/15 px-6 pb-8 pt-14 md:px-12">
              <div className="flex items-baseline justify-between">
                <h3 className={`text-2xl italic ${serif}`}>{others.every((i) => i.number < issue.number) ? c.pastIssues : c.otherIssues}</h3>
                <Link to="/magazine" className="text-[10px] uppercase tracking-[2px] text-white/50 hover:text-white">{c.allIssues}: {issues.length}</Link>
              </div>
              <div className="mt-8 flex gap-6 overflow-x-auto pb-4 md:gap-8">
                {others.map((i) => (
                  <Link key={i.slug} to={issueHref(i)} onClick={() => window.scrollTo(0, 0)} className="group w-32 shrink-0 md:w-40">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#EFE6E1]">
                      <img
                        src={i.cover_image || coverPhoto}
                        alt=""
                        loading="lazy"
                        className="absolute inset-x-[14%] bottom-[8%] top-[30%] h-[62%] w-[72%] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-0 top-[3%] text-center font-serif text-[52px] leading-none tracking-[-0.04em] text-[#1D1B18] md:text-[64px]" dir="ltr">
                        Voi
                      </div>
                    </div>
                    <div className="mt-3 flex items-baseline gap-2 text-sm">
                      <span className="font-mono text-[11px] text-white/60">{issueLabel(i.number)}</span>
                      <span className={`${serif} group-hover:underline`}>{pick(i.season_en, i.season_ar)}</span>
                      {!i.is_published && <span className="text-[10px] uppercase text-white/50">{c.draft}</span>}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
          <Folio left={running} right="24" light />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Magazine;
