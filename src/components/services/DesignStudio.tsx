import { useState } from "react";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import portrait from "@/assets/photos/services/designer-abdulwahab-sharif.webp";
import pv03 from "@/assets/photos/services/pearl-villa/p03.webp";
import pv07 from "@/assets/photos/services/pearl-villa/p07.webp";
import pv11 from "@/assets/photos/services/pearl-villa/p11.webp";
import pv12 from "@/assets/photos/services/pearl-villa/p12.webp";
import pv14 from "@/assets/photos/services/pearl-villa/p14.webp";
import pv16 from "@/assets/photos/services/pearl-villa/p16.webp";
import pv17 from "@/assets/photos/services/pearl-villa/p17.webp";
import pv19 from "@/assets/photos/services/pearl-villa/p19.webp";
import pv20 from "@/assets/photos/services/pearl-villa/p20.webp";
import pv22 from "@/assets/photos/services/pearl-villa/p22.webp";
import in26 from "@/assets/photos/services/pearl-villa/int26.webp";
import in27 from "@/assets/photos/services/pearl-villa/int27.webp";
import in28 from "@/assets/photos/services/pearl-villa/int28.webp";
import in29 from "@/assets/photos/services/pearl-villa/int29.webp";
import in30 from "@/assets/photos/services/pearl-villa/int30.webp";
import in31 from "@/assets/photos/services/pearl-villa/int31.webp";
import in33 from "@/assets/photos/services/pearl-villa/int33.webp";
import in34 from "@/assets/photos/services/pearl-villa/int34.webp";
import in35 from "@/assets/photos/services/pearl-villa/int35.webp";

// Interior design page only: the designer we work with, Abdulwahab Sharif,
// and his recent project, Pearl Villa (exterior design and 3D renders, from
// his presentation "PEARL VILLA, Step 03"), including the interiors. Shows that Voi can offer 3D design
// and photoreal renders as well as interiors.

const COPY = {
  en: {
    tag: "Our designer",
    name: "Abdulwahab Sharif",
    role: "Interior designer",
    bio: [
      "Abdulwahab leads our interior design and 3D work. Based in Turkey, he designs homes, offices and shops, and has delivered projects in Egypt and Saudi Arabia.",
      "With him we can take a property from a bare shell to a finished concept: layouts, materials, furniture and photoreal renders you can see before anything is built or bought.",
    ],
    workTag: "Recent work",
    workTitle: "Pearl Villa",
    workLead: "Facade design and 3D renders for a private villa: stone, timber and planted courtyards, studied from the street, the roof and the garden.",
    groups: ["The facade", "Roof, terrace and courtyard", "Garden, entrance and stone"],
    interiorsTitle: "The interiors",
    interiorsLead: "Inside the villa: double-height rooms, a glazed courtyard at its heart and daylight filtered through tall timber screens.",
    close: "Close",
  },
  ar: {
    tag: "مصممنا",
    name: "عبد الوهاب شريف",
    role: "مصمم داخلي",
    bio: [
      "يقود عبد الوهاب أعمال التصميم الداخلي والتصميم ثلاثي الأبعاد لدينا. يعمل في تركيا على تصميم المنازل والمكاتب والمحلات، ونفّذ مشاريع في مصر والسعودية.",
      "معه نستطيع أن ننقل العقار من هيكل فارغ إلى تصور متكامل: المخططات والمواد والأثاث وصور واقعية ثلاثية الأبعاد ترى بها النتيجة قبل البناء أو الشراء.",
    ],
    workTag: "من أعماله الأخيرة",
    workTitle: "فيلا اللؤلؤة",
    workLead: "تصميم الواجهات وصور ثلاثية الأبعاد لفيلا خاصة: حجر وخشب وأفنية مزروعة، من الشارع والسطح والحديقة.",
    groups: ["الواجهة", "السطح والتراس والفناء", "الحديقة والمدخل والحجر"],
    interiorsTitle: "التصميم الداخلي",
    interiorsLead: "من داخل الفيلا: غرف بارتفاع مزدوج، وفناء زجاجي في قلبها، وضوء النهار يتسلل عبر ستائر خشبية طويلة.",
    close: "إغلاق",
  },
  ru: {
    tag: "Наш дизайнер",
    name: "Абдулвахаб Шариф",
    role: "Дизайнер интерьеров",
    bio: [
      "Абдулвахаб руководит нашими проектами дизайна интерьеров и 3D-визуализации. Он работает в Турции над домами, офисами и магазинами, а также реализовал проекты в Египте и Саудовской Аравии.",
      "Вместе с ним мы проводим объект от голых стен до готовой концепции: планировки, материалы, мебель и фотореалистичные рендеры до начала работ и покупок.",
    ],
    workTag: "Недавняя работа",
    workTitle: "Pearl Villa",
    workLead: "Дизайн фасада и 3D-рендеры частной виллы: камень, дерево и зелёные дворики, с улицы, с крыши и из сада.",
    groups: ["Фасад", "Крыша, терраса и дворик", "Сад, вход и камень"],
    interiorsTitle: "Интерьеры",
    interiorsLead: "Внутри виллы: комнаты двойной высоты, застеклённый дворик в центре и дневной свет сквозь высокие деревянные экраны.",
    close: "Закрыть",
  },
};

const INTERIORS = [in31, in30, in35, in26, in27, in29, in33, in28, in34];

const GROUPS = [
  [pv03, pv07],
  [pv11, pv14, pv16, pv17],
  [pv19, pv20, pv12, pv22],
];

const DesignStudio = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "ar" ? "ar" : i18n.language === "ru" ? "ru" : "en";
  const c = COPY[lang];
  const serif = lang === "ar" ? "font-arabic" : "font-serif";
  const [open, setOpen] = useState<string | null>(null);

  const Shot = ({ src, className = "" }: { src: string; className?: string }) => (
    <button type="button" onClick={() => setOpen(src)} className={`group block overflow-hidden rounded-2xl bg-muted ${className}`}>
      <img src={src} alt={`${c.workTitle}, ${c.name}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
    </button>
  );

  return (
    <>
      {/* The designer */}
      <section className="px-6 pb-14 md:pb-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <RevealOnScroll>
            <img src={portrait} alt={c.name} loading="lazy" className="aspect-[4/5] w-full max-w-sm rounded-[28px] object-cover md:max-w-none" />
          </RevealOnScroll>
          <RevealOnScroll delay={100}>
            <div className="mb-4 text-xs font-medium uppercase tracking-[1.5px] text-muted-foreground">{c.tag}</div>
            <h2 className={`text-4xl leading-[1.05] tracking-[-1.2px] text-foreground md:text-[52px] ${serif}`}>{c.name}</h2>
            <div className={`mt-2 text-xl italic text-burgundy ${serif}`}>{c.role}</div>
            {c.bio.map((p, i) => (
              <p key={i} className="mt-5 max-w-xl text-base leading-[1.75] text-muted-foreground md:text-lg">{p}</p>
            ))}
          </RevealOnScroll>
        </div>
      </section>

      {/* Pearl Villa */}
      <section className="bg-[#EFE6E1] px-6 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <RevealOnScroll className="mb-10 grid gap-4 md:mb-12 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-16">
            <div>
              <div className="mb-4 text-xs font-medium uppercase tracking-[1.5px] text-muted-foreground">{c.workTag} · {c.name}</div>
              <h2 className={`text-4xl italic leading-[1.05] tracking-[-1.2px] text-foreground md:text-[56px] ${serif}`}>{c.workTitle}</h2>
            </div>
            <p className="text-base leading-[1.7] text-muted-foreground">{c.workLead}</p>
          </RevealOnScroll>

          <RevealOnScroll>
            <Shot src={GROUPS[0][0]} className="aspect-[4/3] w-full md:aspect-[16/9]" />
          </RevealOnScroll>

          {GROUPS.map((group, g) => (
            <div key={g} className="mt-10 md:mt-14">
              <div className="mb-4 flex items-baseline gap-3 border-b border-foreground/15 pb-3">
                <span className="font-mono text-xs text-burgundy">{String(g + 1).padStart(2, "0")}</span>
                <h3 className={`text-2xl text-foreground ${serif}`}>{c.groups[g]}</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                {(g === 0 ? group.slice(1) : group).map((src, i) => (
                  <RevealOnScroll
                    key={src}
                    delay={i * 60}
                    className={g === 0 ? "col-span-2 md:col-span-4" : i === 0 ? "col-span-2 row-span-2" : ""}
                  >
                    <Shot src={src} className={g === 0 ? "aspect-[16/9] w-full md:aspect-[21/9]" : i === 0 ? "aspect-[4/3] h-full w-full" : "aspect-[4/3] w-full"} />
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          ))}

          {/* 04 The interiors */}
          <div className="mt-10 md:mt-14">
            <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-foreground/15 pb-3">
              <span className="font-mono text-xs text-burgundy">04</span>
              <h3 className={`text-2xl text-foreground ${serif}`}>{c.interiorsTitle}</h3>
              <p className="w-full text-sm text-muted-foreground md:ms-auto md:w-auto md:max-w-md md:text-end">{c.interiorsLead}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {INTERIORS.map((src, i) => (
                <RevealOnScroll key={src} delay={(i % 4) * 60} className={i === 8 ? "col-span-2 md:col-span-4" : ""}>
                  <Shot src={src} className={i === 8 ? "aspect-[16/9] w-full md:aspect-[21/9]" : "aspect-[3/4] w-full"} />
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button type="button" aria-label={c.close} className="absolute end-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X className="h-5 w-5" />
          </button>
          <img src={open} alt="" className="max-h-full max-w-full rounded-lg object-contain" />
        </div>
      )}
    </>
  );
};

export default DesignStudio;
