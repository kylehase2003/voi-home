import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import PassportMock from "./PassportMock";

// "Applying for Turkish citizenship" strip, linked from Home, Services and
// Properties to the dedicated page.
const CitizenshipBanner = ({ className = "" }: { className?: string }) => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  return (
    <Link
      to="/turkish-citizenship"
      dir={isAr ? "rtl" : "ltr"}
      className={`group relative flex items-center gap-6 overflow-hidden rounded-3xl bg-burgundy px-6 py-6 text-white transition-shadow hover:shadow-2xl md:gap-10 md:px-10 md:py-8 ${isAr ? "font-arabic" : ""} ${className}`}
    >
      <PassportMock mini className="hidden w-16 shrink-0 rotate-[-6deg] transition-transform duration-500 group-hover:rotate-0 sm:block md:w-20" />
      <div className="min-w-0 flex-1">
        <div className="mb-1.5 text-[11px] font-medium uppercase tracking-[1.6px] text-white/70">
          {isAr ? "الجنسية عن طريق الاستثمار" : "Citizenship by investment"}
        </div>
        <div className={`text-2xl leading-tight md:text-[30px] ${isAr ? "font-arabic" : "font-serif"}`}>
          {isAr ? "التقدّم بطلب الجنسية التركية" : "Applying for Turkish citizenship"}
        </div>
        <p className="mt-2 max-w-xl text-sm text-white/75 md:text-[15px]">
          {isAr
            ? "مزايا الجواز التركي، وما تحتاج إليه، والخطوات من أول عقار حتى القرار."
            : "What a Turkish passport gives you, what you need, and every step from the first property to the decision."}
        </p>
      </div>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-burgundy transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
        <ArrowRight className="h-5 w-5 rtl:rotate-180" />
      </span>
    </Link>
  );
};

export default CitizenshipBanner;
