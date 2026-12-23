import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DOMPurify from "dompurify";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Property } from "@/types/property";
import { getTranslatedContent } from "@/lib/i18n-content";
import { whatsappLink } from "@/lib/whatsapp";
import fallbackImage from "@/assets/photos/fallback-property.webp";

// A quick look at a home without leaving the listings: photos, price, the
// key specifications and a short description, with links to the full page and
// to WhatsApp.

interface Props {
  property: Property;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  statusLabel?: string;
  typeLabel?: string;
}

const PropertyQuickView = ({ property, open, onOpenChange, statusLabel, typeLabel }: Props) => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const images = property.images?.length ? property.images : [fallbackImage];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  const title = getTranslatedContent(property, "title", i18n.language);
  const plain = (html: string) => {
    const text = new DOMParser().parseFromString(DOMPurify.sanitize(html || ""), "text/html").body.textContent || "";
    return text.length > 320 ? `${text.slice(0, 320).trimEnd()}…` : text;
  };
  const description = plain(getTranslatedContent(property, "description", i18n.language));

  const specs = ([
    typeLabel && [t("home.showcase.specs.type"), typeLabel],
    property.layout && [t("home.showcase.specs.layout"), property.layout],
    property.bedrooms && [t("home.showcase.specs.bedrooms"), String(property.bedrooms)],
    property.bathrooms && [t("home.showcase.specs.bathrooms"), String(property.bathrooms)],
    property.area_sqm && [t("home.showcase.specs.area"), `${property.area_sqm.toLocaleString()} m²`],
    statusLabel && [t("home.showcase.specs.status"), statusLabel],
    property.completion_date && [t("home.showcase.specs.completion"), property.completion_date],
    property.gated_community && [t("home.showcase.specs.gated"), t("home.showcase.specs.yes")],
    property.furnished !== null && property.furnished !== undefined &&
      [t("home.showcase.specs.furnished"), property.furnished ? t("home.showcase.specs.yes") : t("home.showcase.specs.no")],
  ].filter(Boolean) as [string, string][]);

  const go = (step: number) => setIndex((i) => (i + step + images.length) % images.length);
  const enquiry = isAr
    ? `مرحباً Voi Home، أرغب في معرفة المزيد عن ${title}.`
    : `Hello Voi Home, I would like to know more about ${title}.`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`max-h-[92vh] w-[calc(100vw-24px)] max-w-5xl overflow-y-auto rounded-3xl border-none p-0 md:overflow-hidden ${isAr ? "font-arabic" : ""}`}
        dir={isAr ? "rtl" : "ltr"}
      >
        <div className="grid md:grid-cols-[1.25fr_1fr]">
          {/* Photos */}
          <div className="relative bg-black">
            <div className="relative aspect-[4/3] md:aspect-auto md:h-[min(78vh,640px)]">
              <img src={images[index]} alt={title} className="absolute inset-0 h-full w-full object-cover" />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous photo"
                    className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-foreground shadow hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next photo"
                    className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-foreground shadow hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                  </button>
                  <span className="absolute bottom-3 end-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] text-white" dir="ltr">
                    {index + 1} / {images.length}
                  </span>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="no-scrollbar flex gap-2 overflow-x-auto bg-black p-2 md:absolute md:inset-x-0 md:bottom-0 md:bg-gradient-to-t md:from-black/70 md:to-transparent md:p-3 md:pe-20">
                {images.slice(0, 12).map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Photo ${i + 1}`}
                    className={`h-12 w-16 shrink-0 overflow-hidden rounded-md ring-2 transition ${i === index ? "ring-white" : "ring-transparent opacity-70 hover:opacity-100"}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col p-6 md:max-h-[min(78vh,640px)] md:overflow-y-auto md:p-8">
            <div className="flex flex-wrap gap-2">
              {typeLabel && <span className="rounded-full bg-muted px-3 py-1 text-[11px] font-medium uppercase tracking-[1px]">{typeLabel}</span>}
              {statusLabel && <span className="rounded-full bg-burgundy/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[1px] text-burgundy">{statusLabel}</span>}
            </div>
            <DialogTitle className={`mt-4 text-2xl leading-tight md:text-3xl ${isAr ? "font-arabic" : "font-serif"} font-normal`}>{title}</DialogTitle>
            <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {property.district || property.location}
            </div>
            <div className="mt-5 font-serif text-3xl" dir="ltr">
              ${property.price.toLocaleString()}
            </div>

            {specs.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-border pt-5">
                {specs.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[10px] uppercase tracking-[1.2px] text-muted-foreground">{label}</dt>
                    <dd className="mt-0.5 text-[15px]">{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <DialogDescription asChild>
              <p className="mt-6 border-t border-border pt-5 text-[15px] leading-[1.7] text-muted-foreground">{description}</p>
            </DialogDescription>

            <div className="mt-auto flex flex-col gap-2.5 pt-7 sm:flex-row">
              <Link
                to={`/property/${property.slug}`}
                onClick={() => onOpenChange(false)}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-[15px] font-medium text-background transition-colors hover:bg-foreground/85"
              >
                {isAr ? "التفاصيل الكاملة" : "Full details"}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <a
                href={whatsappLink(enquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-border px-5 text-[15px] font-medium transition-colors hover:border-foreground/40"
              >
                <MessageCircle className="h-4 w-4" />
                {isAr ? "استفسر عبر واتساب" : "Ask on WhatsApp"}
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PropertyQuickView;
