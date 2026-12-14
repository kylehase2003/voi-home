import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import { SERVICES, getServiceContent, serviceHref } from "@/data/services";

interface ServicesIndexProps {
  headline: string;
  subheadline?: string;
}

const STEP_MS = 5000;

// "Beyond the search": the eight services as an interactive index on black.
// Desktop: a large photo on one side crossfades to whichever service is
// active; the numbered list on the other side opens the active row with its
// one-line summary and a link. Hovering picks a service; otherwise the list
// advances on its own with a thin progress line. Mobile: a tap-to-open list
// with the photo inside each open row.
const ServicesIndex = ({ headline, subheadline }: ServicesIndexProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const serif = isRTL ? "font-arabic" : "font-serif";
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % SERVICES.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, paused]);

  // Same smooth fade into and out of black as the rest of the home page.
  const fadeInStyle = {
    background:
      "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.02) 12%, rgba(0,0,0,0.08) 25%, rgba(0,0,0,0.2) 37%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.62) 62%, rgba(0,0,0,0.82) 75%, rgba(0,0,0,0.94) 87%, rgba(0,0,0,1) 100%)",
  };
  const fadeOutStyle = {
    background:
      "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 13%, rgba(0,0,0,0.82) 25%, rgba(0,0,0,0.62) 38%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.2) 63%, rgba(0,0,0,0.08) 75%, rgba(0,0,0,0.02) 88%, rgba(0,0,0,0) 100%)",
  };

  const activeService = SERVICES[active];
  const activeContent = getServiceContent(activeService.slug, i18n.language);
  const ActiveIcon = activeService.icon;

  return (
    <section className="relative bg-black pt-20 md:pt-28 pb-36 md:pb-44" dir={isRTL ? "rtl" : "ltr"}>
      <div className="absolute inset-x-0 top-0 h-20 md:h-24 bg-background pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-20 md:h-24 pointer-events-none" style={fadeInStyle} />
      <div className="absolute inset-x-0 bottom-0 h-28 md:h-36 bg-background pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-28 md:h-36 pointer-events-none" style={fadeOutStyle} />

      <RevealOnScroll className="relative px-6 md:px-14 pb-12 md:pb-10 text-center">
        <h3 className={`text-2xl md:text-4xl leading-[1.15] tracking-[-1px] max-w-2xl mx-auto text-white ${serif}`}>
          {headline}
        </h3>
        {subheadline && <p className="mt-4 text-base leading-[1.7] max-w-xl mx-auto text-white/60">{subheadline}</p>}
      </RevealOnScroll>

      <div
        className="relative mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr_1.15fr] md:items-center md:gap-14 md:px-10"
        onMouseLeave={() => setPaused(false)}
      >
        {/* Photo (desktop) */}
        <RevealOnScroll className="relative hidden md:block">
          <div className="relative h-[min(64vh,560px)] overflow-hidden rounded-[24px] bg-white/5">
            {SERVICES.map((s, i) => (
              <img
                key={s.slug}
                src={s.image}
                alt=""
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  i === active ? "opacity-100 scale-100" : "opacity-0 scale-[1.06]"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
              <div key={activeService.slug} className="animate-fade-in">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md">
                  <ActiveIcon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </div>
                <div className={`text-2xl text-white ${serif}`}>{activeContent.name}</div>
              </div>
              <Link
                to={serviceHref(activeService.slug)}
                aria-label={activeContent.name}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 hover:scale-105"
              >
                <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
        </RevealOnScroll>

        {/* Numbered list */}
        <RevealOnScroll delay={100}>
          <ol className="border-t border-white/10">
            {SERVICES.map((s, i) => {
              const c = getServiceContent(s.slug, i18n.language);
              const isActive = i === active;
              return (
                <li
                  key={s.slug}
                  className="relative border-b border-white/10"
                  onMouseEnter={() => {
                    if (document.documentElement.classList.contains("is-scrolling")) return;
                    setActive(i);
                    setPaused(true);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    className="group flex w-full items-baseline gap-5 py-5 text-start md:py-[11px]"
                  >
                    <span className={`w-7 shrink-0 font-mono text-xs transition-colors duration-500 ${isActive ? "text-[#c98a93]" : "text-white/30"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 text-[22px] md:text-[24px] leading-[1.15] tracking-[-0.6px] transition-all duration-500 ${serif} ${
                        isActive ? "text-white translate-x-1 rtl:-translate-x-1" : "text-white/40 group-hover:text-white/70"
                      }`}
                    >
                      {c.name}
                    </span>
                    <ArrowRight
                      className={`h-5 w-5 shrink-0 self-center transition-all duration-500 rtl:rotate-180 ${
                        isActive ? "text-white opacity-100" : "text-white/30 opacity-0 group-hover:opacity-60"
                      }`}
                    />
                  </button>

                  {/* Opening panel: summary, link, and the photo on mobile */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ps-12 pb-6 md:pb-3">
                        <img src={s.image} alt="" loading="lazy" className="mb-5 aspect-[16/10] w-full rounded-2xl object-cover md:hidden" />
                        <p className="max-w-md text-[15px] leading-[1.6] text-white/60">{c.short}</p>
                        <Link
                          to={serviceHref(s.slug)}
                          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-white/80"
                        >
                          {t("home.servicesIndex.explore")}
                          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Progress line for the auto-advance */}
                  {isActive && (
                    <span
                      key={`${active}-${paused}`}
                      className="absolute bottom-[-1px] start-0 h-px bg-white/70"
                      style={{
                        width: paused ? "100%" : undefined,
                        animation: paused ? undefined : `services-progress ${STEP_MS}ms linear forwards`,
                      }}
                    />
                  )}
                </li>
              );
            })}
          </ol>

          <Link
            to="/services"
            className="mt-7 inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-black"
          >
            {t("home.servicesIndex.viewAll")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default ServicesIndex;
