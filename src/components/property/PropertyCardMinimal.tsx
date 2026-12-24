import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowUpRight, Eye } from "lucide-react";
import PropertyQuickView from "@/components/property/PropertyQuickView";
import { Property } from "@/types/property";
import apartmentImage from "@/assets/photos/fallback-property.webp";
import { useTranslation } from "react-i18next";
import { getTranslatedContent } from "@/lib/i18n-content";
import OptimizedImage from "@/components/OptimizedImage";

interface PropertyCardMinimalProps {
  property: Property;
  animationDelay?: number;
  /** Show a panel of specifications over the photo on hover (home showcase). */
  hoverSpecs?: boolean;
  /** Add a "Quick view" button that opens the home in a dialog (listings page). */
  quickView?: boolean;
}

const propertyTypeTranslations: Record<string, Record<string, string>> = {
  en: {
    apartment: "Apartment", villa: "Villa", penthouse: "Penthouse",
    commercial: "Commercial", studio: "Studio", townhouse: "Townhouse",
    land: "Land", office: "Office", "villas and apartments": "Villas and Apartments",
  },
  ar: {
    apartment: "شقة", villa: "فيلا", penthouse: "بنتهاوس",
    commercial: "تجاري", studio: "استوديو", townhouse: "تاون هاوس",
    land: "أرض", office: "مكتب", "villas and apartments": "فلل وشقق",
  },
  ru: {
    apartment: "Квартира", villa: "Вилла", penthouse: "Пентхаус",
    commercial: "Коммерческая", studio: "Студия", townhouse: "Таунхаус",
    land: "Земля", office: "Офис", "villas and apartments": "Виллы и квартиры",
  },
};

const constructionStatusTranslations: Record<string, Record<string, string>> = {
  en: {
    ready: "Ready", "ready to move": "Ready", "under construction": "Under Construction",
    "under_construction": "Under Construction", "off plan": "Off Plan", "off_plan": "Off Plan",
  },
  ar: {
    ready: "جاهز", "ready to move": "جاهز", "under construction": "قيد الإنشاء",
    "under_construction": "قيد الإنشاء", "off plan": "على الخارطة", "off_plan": "على الخارطة",
  },
  ru: {
    ready: "Готово", "ready to move": "Готово", "under construction": "Строится",
    "under_construction": "Строится", "off plan": "На стадии проекта", "off_plan": "На стадии проекта",
  },
};

const locationTranslations: Record<string, Record<string, string>> = {
  en: {
    turkey: "Turkey", "business bay": "Business Bay",
    "arabian ranches": "Arabian Ranches", jlt: "JLT",
    "palm jumeirah": "Palm Jumeirah",
    istanbul: "Istanbul", bodrum: "Bodrum",
  },
  ar: {
    turkey: "تركيا", "business bay": "بزنس باي",
    "arabian ranches": "المرابع العربية", jlt: "أبراج بحيرات جميرا",
    "palm jumeirah": "نخلة جميرا",
    istanbul: "إسطنبول", bodrum: "بودروم",
  },
  ru: {
    turkey: "Турция", "business bay": "Бизнес Бэй",
    "arabian ranches": "Арабиан Ранчес", jlt: "JLT",
    "palm jumeirah": "Пальма Джумейра",
    istanbul: "Стамбул", bodrum: "Бодрум",
  },
};

// Photo strip for listing cards: a scroll-snap row of every photo. On touch
// screens people swipe it; with a mouse, hovering the card advances it every
// 1.4s and leaving the card returns it to the first photo.
const CardGallery = ({ images, alt, hovering }: { images: string[]; alt: string; hovering: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  // Start loading every photo once the card is hovered or swiped, so the next
  // slide is ready before it scrolls in.
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    if (hovering) setWarm(true);
  }, [hovering]);

  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollTo({ left: i * el.clientWidth * (rtl ? -1 : 1), behavior: "smooth" });
  };

  useEffect(() => {
    if (!hovering) {
      go(0);
      return;
    }
    const id = window.setInterval(() => {
      const el = ref.current;
      if (!el) return;
      const cur = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
      go((cur + 1) % images.length);
    }, 1400);
    return () => window.clearInterval(id);
  }, [hovering, images.length]);

  return (
    <>
      <div
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget;
          setIndex(Math.round(Math.abs(el.scrollLeft) / el.clientWidth));
          if (!warm) setWarm(true);
        }}
        className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
      >
        {images.map((src, i) => (
          <div key={src + i} className="h-full w-full shrink-0 snap-start snap-always overflow-hidden bg-muted">
            {i === 0 ? (
              <OptimizedImage
                src={src}
                alt={alt}
                className="transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
            ) : (
              warm && (
                <img
                  src={src}
                  alt={`${alt} (${i + 1})`}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )
            )}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-16 left-1/2 z-[2] flex -translate-x-1/2 gap-1.5">
        {images.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full bg-white shadow-sm transition-all duration-300 ${i === index ? "w-4 opacity-100" : "w-1.5 opacity-60"}`}
          />
        ))}
      </div>
    </>
  );
};

// Editorial, minimal alternative to PropertyCard - no colored badges on the
// image, no heavy shadowed card shell. Two quiet pills on the photo (type +
// construction status), then a plain typographic caption below it
// (title/price, location/specs), matching the rest of the site's
// serif-heading, generous-whitespace language instead of a generic
// real-estate-template look.
const PropertyCardMinimal = ({ property, animationDelay = 0, hoverSpecs = false, quickView = false }: PropertyCardMinimalProps) => {
  const { t, i18n } = useTranslation();
  const [quickOpen, setQuickOpen] = useState(false);
  const [hovering, setHovering] = useState(false);

  const getTranslatedPropertyType = (type: string) => {
    const lang = i18n.language;
    const translateOne = (raw: string) => {
      const key = raw.trim().toLowerCase();
      if (!key) return "";
      return propertyTypeTranslations[lang]?.[key] || propertyTypeTranslations["en"]?.[key] || raw.trim();
    };
    return type.split(",").map(translateOne).filter(Boolean).join(", ");
  };

  const getTranslatedLocation = (location: string) => {
    const lang = i18n.language;
    const key = location.toLowerCase();
    return locationTranslations[lang]?.[key] || locationTranslations["en"]?.[key] || location;
  };

  const getTranslatedConstructionStatus = (status: string) => {
    const lang = i18n.language;
    const key = status.toLowerCase().replace(/-/g, " ");
    return constructionStatusTranslations[lang]?.[key] || constructionStatusTranslations["en"]?.[key] || status;
  };

  const mainImage = property.images && property.images[0] ? property.images[0] : apartmentImage;
  const gallery = quickView && (property.images?.length ?? 0) > 1 ? property.images!.slice(0, 8) : null;
  const isRTL = i18n.language === "ar";

  const specs = hoverSpecs
    ? ([
        property.layout && [t("home.showcase.specs.layout"), property.layout],
        property.bedrooms && [t("home.showcase.specs.bedrooms"), String(property.bedrooms)],
        property.bathrooms && [t("home.showcase.specs.bathrooms"), String(property.bathrooms)],
        property.area_sqm && [t("home.showcase.specs.area"), `${property.area_sqm.toLocaleString()} m²`],
        property.construction_status && [t("home.showcase.specs.status"), getTranslatedConstructionStatus(property.construction_status)],
        property.completion_date && [t("home.showcase.specs.completion"), property.completion_date],
        property.gated_community && [t("home.showcase.specs.gated"), t("home.showcase.specs.yes")],
        property.furnished !== null && property.furnished !== undefined &&
          [t("home.showcase.specs.furnished"), property.furnished ? t("home.showcase.specs.yes") : t("home.showcase.specs.no")],
      ].filter(Boolean) as [string, string][]).slice(0, 6)
    : [];

  return (
    <>
    <Link
      to={`/property/${property.slug}`}
      className="group block animate-fade-in rounded-2xl transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 focus-visible:ring-offset-4"
      style={{ animationDelay: `${animationDelay}s` }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
    >
      <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-muted mb-5 shadow-sm transition-shadow duration-300 group-hover:shadow-xl">
        {gallery ? (
          <CardGallery images={gallery} alt={property.title} hovering={hovering && !quickOpen} />
        ) : (
          <OptimizedImage
            src={mainImage}
            alt={property.title}
            className="transition-transform duration-700 group-hover:scale-105"
            containerClassName="w-full h-full"
          />
        )}

        {property.property_type && (
          <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-[11px] font-medium uppercase tracking-[1px] whitespace-nowrap truncate transition-opacity duration-300 ${quickView ? "max-w-[calc(100%-9.5rem)] md:max-w-[calc(100%-2rem)] md:group-hover:opacity-0" : "max-w-[calc(100%-2rem)]"}`}>
            {/* Cards show the main type only; the full list is on the property page. */}
            {getTranslatedPropertyType(property.property_type.split(",")[0])}
          </div>
        )}

        {property.construction_status && (
          <div className={`absolute bottom-4 left-4 px-3 py-1.5 rounded-full transition-opacity duration-300 ${specs.length > 0 ? "group-hover:opacity-0" : ""} bg-black/40 backdrop-blur-md text-white text-[11px] font-medium uppercase tracking-[1px] whitespace-nowrap`}>
            {getTranslatedConstructionStatus(property.construction_status)}
          </div>
        )}

        {specs.length > 0 && (
          <div className={`absolute inset-0 z-[1] flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/55 to-black/10 p-5 pb-16 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 ${isRTL ? "font-arabic" : ""}`}>
            <dl className="grid grid-cols-2 gap-x-5 gap-y-3 translate-y-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
              {specs.map(([label, value]) => (
                <div key={label} className="border-t border-white/20 pt-2">
                  <dt className="text-[10px] uppercase tracking-[1.2px] text-white/60">{label}</dt>
                  <dd className="mt-0.5 text-[15px] text-white line-clamp-1">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {quickView && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickOpen(true);
            }}
            className="absolute z-[2] top-4 right-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-white/90 px-3.5 text-[12px] font-medium text-foreground shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-white md:translate-y-[-4px] md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" />
            {i18n.language === "ar" ? "نظرة سريعة" : "Quick view"}
          </button>
        )}

        <div className="absolute z-[2] bottom-4 right-4 h-10 w-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm transition-colors duration-300 group-hover:bg-burgundy">
          <ArrowUpRight className="h-4 w-4 text-foreground transition-colors group-hover:text-white" />
        </div>
      </div>

      <div className={`flex items-start justify-between gap-4 ${isRTL ? "font-arabic" : ""}`}>
        <div className="min-w-0">
          <h3 className="font-serif text-lg md:text-xl text-foreground leading-tight line-clamp-1 group-hover:text-burgundy transition-colors">
            {getTranslatedContent(property, "title", i18n.language)}
          </h3>
          <div className="flex items-center gap-1.5 mt-2 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="line-clamp-1">
              {getTranslatedLocation(property.district || property.location)}
            </span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-serif text-lg md:text-xl text-foreground">${property.price.toLocaleString()}</div>
          {(property.bedrooms || property.bathrooms) && (
            <div className="text-sm text-muted-foreground mt-2">
              {[
                property.bedrooms ? t("common.bed", { count: property.bedrooms }) : null,
                property.bathrooms ? t("common.bath", { count: property.bathrooms }) : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </div>
          )}
        </div>
      </div>
      <div className={`mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-burgundy ${isRTL ? "font-arabic" : ""}`}>
        {t("properties.quick.viewHome")}
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1">→</span>
      </div>
    </Link>
    {quickView && (
      <PropertyQuickView
        property={property}
        open={quickOpen}
        onOpenChange={setQuickOpen}
        typeLabel={property.property_type ? getTranslatedPropertyType(property.property_type) : undefined}
        statusLabel={property.construction_status ? getTranslatedConstructionStatus(property.construction_status) : undefined}
      />
    )}
    </>
  );
};

export default PropertyCardMinimal;
