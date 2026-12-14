import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { useProperties } from "@/hooks/useProperties";
import PropertyCardMinimal from "@/components/property/PropertyCardMinimal";
import RevealOnScroll from "@/components/RevealOnScroll";
import { Button } from "@/components/ui/button";

const GENERAL_SANS = "'General Sans', -apple-system, sans-serif";

// Showcase of the first few properties, all side by side in a single row.
// Desktop shows them as a grid; on smaller screens the row scrolls
// horizontally (snap) so they still sit in one line instead of stacking.
const PropertyScrollShowcase = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const { properties, loading } = useProperties();
  const featured = properties.slice(0, 3);
  // On desktop the hovered home grows and steps forward while the others
  // shrink back; leaving the row returns to the middle one. Sizes change with
  // transforms only, so the layout (and the button below) never moves.
  const middle = Math.floor(featured.length / 2);
  const [active, setActive] = useState(middle);
  // Ignore hover changes caused by the page scrolling under a resting cursor.
  const scrolling = () => document.documentElement.classList.contains("is-scrolling");

  if (loading || featured.length === 0) return null;

  return (
    <section className="bg-background py-14 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-24 max-w-xl mx-auto" style={{ fontFamily: GENERAL_SANS }}>
          <div className="text-xs font-medium uppercase tracking-[1.5px] text-muted-foreground mb-4">
            {t("hero.eyebrow")}
          </div>
          <h2 className={`text-3xl md:text-[42px] leading-[1.12] tracking-[-1.2px] text-foreground ${isRTL ? "font-arabic" : "font-serif"}`}>
            {t("home.showcase.title")}
          </h2>
        </div>

        <div className={`-mx-4 px-4 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 md:mx-0 md:px-0 md:grid md:items-center md:gap-6 lg:gap-10 md:overflow-visible md:max-w-6xl md:mx-auto md:grid-cols-3`}
          onMouseLeave={() => !scrolling() && setActive(middle)}>
          {featured.map((property, i) => (
            <RevealOnScroll
              key={property.id}
              delay={i * 120}
              className="snap-start shrink-0 w-[78%] sm:w-[45%] md:w-auto"
            >
              <div
                onMouseEnter={() => !scrolling() && setActive(i)}
                className={`relative transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  i === active
                    ? "md:z-10 md:-translate-y-3 md:scale-[1.12] md:drop-shadow-[0_30px_40px_rgba(29,27,24,0.22)]"
                    : "md:z-0 md:translate-y-0 md:scale-[0.9] md:opacity-75"
                }`}
              >
                <PropertyCardMinimal property={property} hoverSpecs />
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="text-center mt-10 md:mt-20">
          <Link to="/properties">
            <Button className="rounded-full bg-foreground hover:bg-foreground/85 text-background px-7">
              {t("hero.exploreProperties")}
              <ArrowRight className="ml-2 h-4 w-4 rtl:rotate-180" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PropertyScrollShowcase;
