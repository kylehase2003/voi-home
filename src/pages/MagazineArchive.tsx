import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { issueLabel, useMagazineIssues, type MagazineIssue } from "@/lib/magazine";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import RevealOnScroll from "@/components/RevealOnScroll";
import coverPhoto from "@/assets/photos/hero-bosphorus.webp";

// /magazine: the magazine's front door, set like a newsstand. The latest issue
// lies on a stack of copies next to the editor's letter and its contents page;
// every issue then stands on a shelf. Each cover is drawn like a printed one
// (full-bleed photo, masthead, cover lines, spine, barcode) and sizes itself
// from its own width (cqw units), so the same cover works large and small.
// Each issue opens at /magazine/<slug> (Magazine.tsx).

const PAPER = "#EFE6E1";
const INK = "#1D1B18";

const COPY = {
  en: {
    seoTitle: "Voi Magazine: stories from Istanbul",
    seoDescription:
      "Voi Magazine, from Voi Home: every issue of our magazine about Istanbul, its buildings, its neighbourhoods and the homes in our care.",
    strap: "The Voi Home magazine",
    city: "Istanbul",
    issues: (n: number) => (n === 1 ? "1 issue" : `${n} issues`),
    issue: (n: string) => `Issue ${n}`,
    onTheStand: "On the stand now",
    lettersKicker: "From the editor",
    signed: "The editors, Voi Home",
    contents: "Contents",
    kickers: ["A Private View", "Long read", "Neighbourhoods", "The Collection"],
    pages: ["04", "08", "14", "18"],
    read: "Read the issue",
    shelf: "Back issues",
    shelfIntro: "Every issue so far. Pick one up.",
    draft: "Draft",
    free: "Free",
    folio: "Voi · Magazine",
  },
  ar: {
    seoTitle: "مجلة Voi: قصص من إسطنبول",
    seoDescription: "مجلة Voi من Voi Home: كل أعداد مجلتنا عن إسطنبول، مبانيها وأحيائها والمنازل التي نعرضها.",
    strap: "مجلة Voi Home",
    city: "إسطنبول",
    issues: (n: number) => (n === 1 ? "عدد واحد" : `${n} أعداد`),
    issue: (n: string) => `العدد ${n}`,
    onTheStand: "في الأكشاك الآن",
    lettersKicker: "كلمة المحرر",
    signed: "فريق التحرير، Voi Home",
    contents: "المحتويات",
    kickers: ["نظرة خاصة", "قراءة مطوّلة", "الأحياء", "المجموعة"],
    pages: ["04", "08", "14", "18"],
    read: "اقرأ العدد",
    shelf: "الأعداد السابقة",
    shelfIntro: "كل الأعداد حتى الآن. اختر واحداً.",
    draft: "مسودة",
    free: "مجاناً",
    folio: "Voi · المجلة",
  },
};

// A barcode drawn from the issue number, so every cover's is a little different.
const Barcode = ({ seed }: { seed: number }) => {
  const bars = Array.from({ length: 28 }, (_, i) => 1 + ((i * 7 + seed * 13 + (i % 3) * 5) % 3));
  return (
    <div className="flex h-full items-stretch gap-[0.35cqw] bg-white px-[1.2cqw] pb-[2.4cqw] pt-[1.2cqw] relative">
      {bars.map((w, i) => (
        <span key={i} className="bg-black" style={{ width: `${w * 0.28}cqw` }} />
      ))}
      <span className="absolute inset-x-0 bottom-[0.4cqw] text-center font-mono text-[1.5cqw] leading-none text-black">
        9 772026 {issueLabel(seed)}0
      </span>
    </div>
  );
};

type CoverProps = { issue: MagazineIssue; lang: "en" | "ar"; eager?: boolean; className?: string };

// One printed cover.
const Cover = ({ issue, lang, eager = false, className = "" }: CoverProps) => {
  const c = COPY[lang];
  const ar = lang === "ar";
  const pick = (en: string | null, arText: string | null) => (ar && arText ? arText : en || "");
  const lines = (ar && issue.cover_lines_ar?.some(Boolean) ? issue.cover_lines_ar : issue.cover_lines_en).slice(0, 4);
  const serif = ar ? "font-arabic" : "font-serif";
  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden bg-[#1D1B18] text-white shadow-[0_2px_3px_rgba(0,0,0,0.25),0_30px_60px_-25px_rgba(29,27,24,0.65)] ${className}`}
      style={{ containerType: "inline-size" }}
    >
      <img src={issue.cover_image || coverPhoto} alt="" loading={eager ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />
      {/* Shade behind the masthead and the cover lines */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/0 via-35% to-black/55" />

      {/* Strap line, masthead and issue details */}
      <div className="absolute inset-x-[6%] top-[3.2%] flex justify-between text-[2.3cqw] uppercase tracking-[0.35cqw] text-white/90" dir="ltr">
        <span>{c.strap}</span>
        <span>{pick(issue.city_en, issue.city_ar)}</span>
      </div>
      <div className="absolute inset-x-0 top-[4.5%] text-center font-serif text-[39cqw] leading-[0.9] tracking-[-0.05em] drop-shadow-[0_0.4cqw_1.5cqw_rgba(0,0,0,0.25)]" dir="ltr">
        Voi
      </div>
      <div className="absolute inset-x-[6%] top-[37%] flex justify-between text-[2.3cqw] uppercase tracking-[0.3cqw] text-white/90" dir="ltr">
        <span>No. {issueLabel(issue.number)}</span>
        <span>{pick(issue.season_en, issue.season_ar)}</span>
      </div>

      {/* Cover lines */}
      <div className="absolute bottom-[6%] start-[6%] w-[58%] space-y-[3.2cqw]" dir={ar ? "rtl" : "ltr"}>
        {lines.map((line, k) =>
          line ? (
            <div key={k}>
              <div className="text-[2.1cqw] uppercase tracking-[0.3cqw] text-[#F3C9C9]">{c.kickers[k]}</div>
              <div className={`mt-[0.6cqw] italic leading-[1.05] ${serif} ${k === 0 ? "text-[7.2cqw]" : "text-[4.6cqw]"}`}>{line}</div>
            </div>
          ) : null,
        )}
      </div>

      {/* Price and barcode */}
      <div className="absolute bottom-[5%] end-[5%] flex flex-col items-end gap-[1cqw]" dir="ltr">
        <span className="text-[2.1cqw] uppercase tracking-[0.3cqw] text-white/85">{c.free}</span>
        <div className="h-[9cqw] w-[17cqw]">
          <Barcode seed={issue.number} />
        </div>
      </div>

      {/* Spine: the fold and the gloss of a printed cover */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[4%] bg-gradient-to-r from-black/35 via-white/10 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 via-60% to-white/10" />
      {!issue.is_published && (
        <div className="absolute end-[5%] top-[44%] bg-burgundy px-[2cqw] py-[0.8cqw] text-[2.4cqw] uppercase tracking-[0.3cqw]">{c.draft}</div>
      )}
    </div>
  );
};

const MagazineArchive = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const lang = isRTL ? "ar" : "en";
  const c = COPY[lang];
  const serif = isRTL ? "font-arabic" : "font-serif";
  const pick = (en: string | null, ar: string | null) => (isRTL && ar ? ar : en || "");
  const { issues, loading } = useMagazineIssues();

  // Visitors only get published issues back; admins also see drafts, marked as such.
  const sorted = [...issues].sort((a, b) => b.number - a.number);
  const latest = sorted.find((i) => i.is_published) || sorted[0];
  const pile = sorted.filter((i) => i.slug !== latest?.slug);
  const lines = latest ? (isRTL && latest.cover_lines_ar?.some(Boolean) ? latest.cover_lines_ar : latest.cover_lines_en) : [];
  const note = latest ? pick(latest.editor_note_en, latest.editor_note_ar) : "";

  return (
    <div className="min-h-screen" style={{ background: PAPER, color: INK }} dir={isRTL ? "rtl" : "ltr"}>
      <SEOHead title={c.seoTitle} description={c.seoDescription} path="/magazine" breadcrumbs={[{ name: "Magazine", path: "/magazine" }]} />
      <Header />

      <main className="pt-24">
        {/* Running head */}
        <div className="mx-6 flex items-center justify-between border-b border-[#1D1B18] pb-3 pt-6 text-[11px] uppercase tracking-[2.5px] md:mx-12">
          <span>{c.strap}</span>
          <span className="hidden sm:inline">{c.city}</span>
          <span>{loading ? "" : c.issues(sorted.length)}</span>
        </div>

        {latest && (
          <section className="mx-auto grid max-w-7xl gap-14 px-6 pb-20 pt-14 md:grid-cols-12 md:gap-12 md:px-12 md:pb-28 md:pt-20" aria-label={c.onTheStand}>
            {/* The latest issue on a stack of copies */}
            <div className="md:col-span-6 lg:col-span-5">
              <div className="text-[10px] uppercase tracking-[2.5px] text-burgundy">{c.onTheStand}</div>
              <Link to={`/magazine/${latest.slug}`} className="group relative mx-auto mt-8 block w-[82%] max-w-[460px] md:w-[88%]">
                {[pile[0] || latest, pile[1] || latest].map((under, k) => (
                  <div
                    key={k}
                    aria-hidden
                    className="absolute inset-0 transition-transform duration-500"
                    style={{ transform: k === 0 ? "rotate(-5deg) translate(-5%, 2%)" : "rotate(3.5deg) translate(5%, 3%)" }}
                  >
                    <Cover issue={under} lang={lang} className="brightness-[0.92]" />
                  </div>
                ))}
                <div className="relative transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-0.6deg]">
                  <Cover issue={latest} lang={lang} eager />
                </div>
              </Link>
            </div>

            {/* Editor's letter and the contents page */}
            <div className="md:col-span-6 lg:col-span-6 lg:col-start-7">
              <RevealOnScroll>
                <div className="flex items-baseline justify-between border-b border-[#1D1B18]/25 pb-3">
                  <span className="text-[10px] uppercase tracking-[2.5px] text-[#1D1B18]/60">{c.lettersKicker}</span>
                  <span className="font-mono text-xs text-burgundy">{issueLabel(latest.number)}</span>
                </div>
                <h1 className={`mt-6 text-[clamp(52px,6.4vw,104px)] italic leading-[0.92] tracking-[-0.02em] ${serif}`}>
                  {c.issue(issueLabel(latest.number))}
                </h1>
                <div className="mt-3 text-[11px] uppercase tracking-[2px] text-[#1D1B18]/60">
                  {pick(latest.city_en, latest.city_ar)} · {pick(latest.season_en, latest.season_ar)}
                </div>
                {note && (
                  <>
                    <p
                      className={`mt-8 max-w-xl text-[19px] leading-[1.65] ${serif} ${
                        isRTL ? "" : "first-letter:float-left first-letter:me-3 first-letter:mt-1 first-letter:text-[78px] first-letter:leading-[0.78] first-letter:text-burgundy"
                      }`}
                    >
                      {note}
                    </p>
                    <p className={`mt-4 italic text-[#1D1B18]/70 ${serif}`}>— {c.signed}</p>
                  </>
                )}

                <div className="mt-12 text-[10px] uppercase tracking-[2.5px] text-[#1D1B18]/60">{c.contents}</div>
                <ol className="mt-3 border-t border-[#1D1B18]">
                  {lines.map((line, k) =>
                    line ? (
                      <li key={k} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-b border-[#1D1B18]/20 py-4">
                        <span className="font-mono text-sm text-burgundy">{c.pages[k]}</span>
                        <span>
                          <span className="block text-[10px] uppercase tracking-[2px] text-[#1D1B18]/55">{c.kickers[k]}</span>
                          <span className={`mt-1 block text-2xl leading-snug ${serif}`}>{line}</span>
                        </span>
                      </li>
                    ) : null,
                  )}
                </ol>
                <Link
                  to={`/magazine/${latest.slug}`}
                  className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-burgundy px-6 text-[15px] text-white transition-colors hover:bg-burgundy/90"
                >
                  {c.read}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </RevealOnScroll>
            </div>
          </section>
        )}

        {/* The shelf: every issue standing up */}
        {sorted.length > 0 && (
          <section className="bg-[#E4D8D1]" aria-label={c.shelf}>
            <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:px-12 md:pb-24 md:pt-20">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className={`text-6xl md:text-7xl italic leading-none ${serif}`}>{c.shelf}</h2>
                <p className={`text-lg ${serif}`}>{c.shelfIntro}</p>
              </div>
              <div className="relative mt-14">
                <div className="flex items-end gap-8 overflow-x-auto px-2 pb-0 pt-4 md:gap-12">
                  {sorted.map((i, k) => (
                    <Link
                      key={i.slug}
                      to={`/magazine/${i.slug}`}
                      className="group w-44 shrink-0 md:w-56"
                      style={{ transform: `rotate(${[-1.2, 0.8, -0.4, 1.1][k % 4]}deg)`, transformOrigin: "bottom center" }}
                    >
                      <div className="transition-transform duration-500 group-hover:-translate-y-3">
                        <Cover issue={i} lang={lang} />
                      </div>
                    </Link>
                  ))}
                </div>
                {/* The shelf board */}
                <div className="h-4 rounded-[2px] bg-[#1D1B18] shadow-[0_18px_30px_-12px_rgba(29,27,24,0.6)]" />
                <div className="mt-6 flex gap-8 overflow-x-auto px-2 md:gap-12">
                  {sorted.map((i) => (
                    <Link key={i.slug} to={`/magazine/${i.slug}`} className="group w-44 shrink-0 md:w-56">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs text-burgundy">{issueLabel(i.number)}</span>
                        <span className={`text-lg leading-tight group-hover:underline ${serif}`}>{pick(i.season_en, i.season_ar)}</span>
                        {!i.is_published && <span className="text-[10px] uppercase tracking-[1.5px] text-[#1D1B18]/50">{c.draft}</span>}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <div className="flex items-center justify-between px-6 pb-6 pt-6 text-[11px] uppercase tracking-[2px] text-[#1D1B18]/50 md:px-12">
          <span>{c.folio}</span>
          <span className="font-mono tracking-normal">00</span>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MagazineArchive;
