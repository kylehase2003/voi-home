import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ShatterHero from "@/components/ShatterHero";
import FeaturedProperties from "@/components/FeaturedProperties";
import RevealOnScroll from "@/components/RevealOnScroll";
import ServicesRows from "@/components/editorial/ServicesRows";
import TestimonialBreak from "@/components/editorial/TestimonialBreak";
import ProcessSteps from "@/components/editorial/ProcessSteps";
import BlogCategoryPicker from "@/components/editorial/BlogCategoryPicker";
import PropertyScrollShowcase from "@/components/editorial/PropertyScrollShowcase";
import PhotoScroller from "@/components/editorial/PhotoScroller";
import PartnerStrip from "@/components/editorial/PartnerStrip";
import CitizenshipBanner from "@/components/citizenship/CitizenshipBanner";
import { MUNICIPALITIES } from "@/data/municipalities";
import serviceKitchen from "@/assets/photos/service-kitchen.webp";
import serviceTower from "@/assets/photos/service-tower.webp";
import testimonialBosphorus from "@/assets/photos/testimonial-bosphorus.webp";
import processLivingRoom from "@/assets/photos/process-living-room.webp";

const Experience = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <div className={`min-h-screen bg-background ${isRTL ? "font-arabic" : ""}`}>
      <SEOHead
        title="Boutique Real Estate in Istanbul & Bodrum, Türkiye"
        description="Voi Home is a boutique real estate firm in Istanbul and Bodrum. A few carefully chosen homes, each checked down to the title deed, with personal guidance on investment and Turkish citizenship."
        path="/"
      />
      <Helmet>
        {/* Satoshi + General Sans: free fonts from Fontshare, used for this page's editorial typography */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&f[]=satoshi@500&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      <Header />
      <ShatterHero />
      <PropertyScrollShowcase />

      <main>
        <ServicesRows
          headline={t("home.services.headline")}
          subheadline={t("home.services.subheadline")}
          rows={[
            {
              tag: t("ourServices.item3.title"),
              title: t("home.services.row1.title"),
              description: t("home.services.row1.description"),
              image: serviceKitchen,
            },
            {
              reversed: true,
              tag: t("ourServices.item1.title"),
              title: t("home.services.row2.title"),
              description: t("home.services.row2.description"),
              image: serviceTower,
            },
          ]}
        />

        <RevealOnScroll>
          <FeaturedProperties />
        </RevealOnScroll>

        <RevealOnScroll className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
          <CitizenshipBanner />
        </RevealOnScroll>

        <PartnerStrip />

        <TestimonialBreak backgroundImage={testimonialBosphorus} />


        <ProcessSteps
          tag={t("home.process.tag")}
          title={t("home.process.title")}
          description={t("home.process.description")}
          image={processLivingRoom}
          steps={[
            { num: "01", title: t("home.process.step1.title"), desc: t("home.process.step1.desc") },
            { num: "02", title: t("home.process.step2.title"), desc: t("home.process.step2.desc") },
            { num: "03", title: t("home.process.step3.title"), desc: t("home.process.step3.desc") },
            { num: "04", title: t("home.process.step4.title"), desc: t("home.process.step4.desc") },
          ]}
        />

        <PhotoScroller items={MUNICIPALITIES} />

        <BlogCategoryPicker />

        <RevealOnScroll>
          <section className="py-16 md:py-20 bg-gradient-to-b from-burgundy from-35% to-black text-[#E6E2DA] text-center">
            <div className="container mx-auto px-4">
              <h2 className={`text-3xl md:text-5xl mb-6 ${isRTL ? "" : "font-serif"}`}>
                {t("experience.ctaTitle")}
              </h2>
              <p className="max-w-xl mx-auto text-[#E6E2DA]/75 mb-8">{t("hero.subtitle")}</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/properties">
                  <Button className="bg-[#E6E2DA] hover:bg-white text-burgundy px-7 py-6 text-base rounded-full">
                    {t("hero.exploreProperties")}
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    variant="outline"
                    className="px-7 py-6 text-base rounded-full border-[#E6E2DA]/35 bg-transparent text-[#E6E2DA] hover:bg-[#E6E2DA]/10 hover:text-[#E6E2DA]"
                  >
                    {t("hero.bookConsultation")}
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </RevealOnScroll>
      </main>

      <Footer />
    </div>
  );
};

export default Experience;
