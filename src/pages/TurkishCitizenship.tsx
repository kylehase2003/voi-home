import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowRight, Briefcase, Building2, Check, Clock, Globe2, GraduationCap, Home, MessageCircle, Plane, Users,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import RevealOnScroll from "@/components/RevealOnScroll";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PassportMock, { PASSPORT_CREDIT } from "@/components/citizenship/PassportMock";
import { whatsappLink } from "@/lib/whatsapp";
import heroImage from "@/assets/photos/citizenship/flag-ortakoy.webp";

// Dedicated "Applying for Turkish citizenship" page, linked from Home,
// Services and Properties. Facts match the citizenship guide on the blog
// (USD 400,000, three-year holding, banking route); keep the two in step.

type L = { en: string; ar: string };
const C = {
  eyebrow: { en: "Citizenship by investment", ar: "الجنسية عن طريق الاستثمار" },
  title: { en: "Applying for Turkish citizenship", ar: "التقدّم بطلب الجنسية التركية" },
  intro: {
    en: "Buy qualifying property worth at least USD 400,000, keep it for three years, and you, your spouse and your children under 18 can apply for Turkish citizenship. Here is what the passport gives you and every step on the way.",
    ar: "اشترِ عقاراً مؤهلاً بقيمة لا تقل عن 400,000 دولار أمريكي واحتفظ به ثلاث سنوات، ليحق لك ولزوجك ولأبنائك دون الثامنة عشرة التقدّم بطلب الجنسية التركية. تعرّف هنا على ما يمنحه الجواز وعلى كل خطوة في الطريق.",
  },
  ctaConsult: { en: "Free consultation", ar: "استشارة مجانية" },
  ctaSteps: { en: "See the steps", ar: "اطلع على الخطوات" },
  whatsappMsg: {
    en: "Hello Voi Home, I would like a free consultation about Turkish citizenship by investment.",
    ar: "مرحباً Voi Home، أرغب في استشارة مجانية بشأن الجنسية التركية عن طريق الاستثمار.",
  },
  benefitsTag: { en: "Why a Turkish passport", ar: "لماذا الجواز التركي" },
  benefitsTitle: { en: "What citizenship gives you", ar: "ماذا تمنحك الجنسية" },
  needTag: { en: "The requirements", ar: "المتطلبات" },
  needTitle: { en: "What you need", ar: "ما تحتاج إليه" },
  stepsTag: { en: "The process", ar: "الإجراءات" },
  stepsTitle: { en: "Seven steps, from the first property to the decision", ar: "سبع خطوات، من أول عقار حتى القرار" },
  timeTitle: { en: "How long it takes", ar: "كم تستغرق العملية" },
  timeText: {
    en: "Many applications take several months from purchase to decision, and some take longer. Timelines depend on document checks and the authorities' workload, so no fixed date can be guaranteed. Preparing documents early is the best way to avoid delays.",
    ar: "تستغرق طلبات كثيرة عدة أشهر من الشراء إلى القرار، وبعضها أطول. وتعتمد المدد على تدقيق الوثائق وحجم العمل لدى الجهات المختصة، لذا لا يمكن ضمان موعد محدد. وتجهيز الوثائق مبكراً أفضل طريقة لتجنب التأخير.",
  },
  costTitle: { en: "What it costs beyond the property", ar: "التكاليف إلى جانب العقار" },
  faqTitle: { en: "Common questions", ar: "أسئلة شائعة" },
  bandTitle: { en: "Start with a free consultation", ar: "ابدأ باستشارة مجانية" },
  bandText: {
    en: "Tell us about your family and your budget. We will check which properties qualify, explain every step and coordinate the professionals involved.",
    ar: "أخبرنا عن عائلتك وميزانيتك. سنتحقق من العقارات المؤهلة ونشرح كل خطوة وننسق مع المختصين المعنيين.",
  },
  bandContact: { en: "Contact us", ar: "تواصل معنا" },
  readMore: { en: "Read the full guide", ar: "اقرأ الدليل الكامل" },
  browse: { en: "Browse qualifying homes", ar: "تصفح المنازل المؤهلة" },
  disclaimer: {
    en: "General information, not legal advice. Requirements and procedures can change, approval is decided by the authorities, and no outcome can be guaranteed.",
    ar: "معلومات عامة وليست استشارة قانونية. قد تتغير المتطلبات والإجراءات، والموافقة تعود للسلطات، ولا يمكن ضمان أي نتيجة.",
  },
} satisfies Record<string, L>;

const BENEFITS: { icon: typeof Plane; title: L; text: L }[] = [
  {
    icon: Plane,
    title: { en: "Travel", ar: "السفر" },
    text: {
      en: "A Turkish passport gives visa-free or visa-on-arrival access to many countries, and Turkish citizens can apply for the US E-2 investor visa.",
      ar: "يمنح الجواز التركي دخولاً دون تأشيرة أو بتأشيرة عند الوصول إلى دول كثيرة، ويمكن لمواطني تركيا التقدم لتأشيرة المستثمر الأمريكية E-2.",
    },
  },
  {
    icon: Users,
    title: { en: "Your whole family", ar: "عائلتك كلها" },
    text: {
      en: "Your spouse and children under 18 are included in the same application.",
      ar: "يُدرج زوجك وأبناؤك دون الثامنة عشرة في الطلب نفسه.",
    },
  },
  {
    icon: Globe2,
    title: { en: "Keep your nationality", ar: "احتفظ بجنسيتك" },
    text: {
      en: "Turkey allows dual citizenship, so in most cases you keep your current passport. Check your own country's rules.",
      ar: "تسمح تركيا بازدواج الجنسية، لذا تحتفظ في معظم الحالات بجوازك الحالي. تحقق من قواعد بلدك.",
    },
  },
  {
    icon: Home,
    title: { en: "No need to live here", ar: "لا تُشترط الإقامة" },
    text: {
      en: "There is no requirement to live in Turkey before or after applying through the property route.",
      ar: "لا يُشترط العيش في تركيا قبل تقديم الطلب عبر المسار العقاري ولا بعده.",
    },
  },
  {
    icon: GraduationCap,
    title: { en: "Live, work and study", ar: "السكن والعمل والدراسة" },
    text: {
      en: "As a citizen you can live, work and study in Turkey without permits, with the same rights as any Turkish citizen.",
      ar: "بصفتك مواطناً، يمكنك السكن والعمل والدراسة في تركيا دون تصاريح، ولك ما لأي مواطن تركي من حقوق.",
    },
  },
  {
    icon: Building2,
    title: { en: "A real asset", ar: "أصل حقيقي" },
    text: {
      en: "Your investment is a home you can live in or rent out, and sell after the three-year holding period.",
      ar: "استثمارك منزل يمكنك السكن فيه أو تأجيره، وبيعه بعد فترة الاحتفاظ البالغة ثلاث سنوات.",
    },
  },
];

const NEEDS: L[] = [
  {
    en: "Qualifying property worth at least USD 400,000, confirmed by an official valuation. Several properties can be combined.",
    ar: "عقار مؤهل بقيمة لا تقل عن 400,000 دولار أمريكي، يؤكدها تقييم رسمي. ويمكن الجمع بين عدة عقارات.",
  },
  {
    en: "A commitment not to sell for three years, registered on the title deed.",
    ar: "تعهد بعدم البيع لمدة ثلاث سنوات، يُسجل على سند الملكية.",
  },
  {
    en: "Payment through the banking system, converted and documented by a Turkish bank.",
    ar: "الدفع عبر النظام المصرفي، مع التحويل والتوثيق من مصرف تركي.",
  },
  {
    en: "An eligible property: some homes, such as those previously owned by foreigners or bought from relatives, may not qualify.",
    ar: "عقار مؤهل: بعض المنازل، مثل تلك التي سبق أن امتلكها أجانب أو المشتراة من أقارب، قد لا تكون مؤهلة.",
  },
  {
    en: "Passports, birth and marriage certificates for each family member, translated and legalised where required.",
    ar: "جوازات السفر وشهادات الميلاد والزواج لكل فرد من العائلة، مترجمة ومصدقة عند الحاجة.",
  },
];

const STEPS: { title: L; text: L }[] = [
  { title: { en: "Choose and check the property", ar: "اختر العقار وافحصه" }, text: { en: "We shortlist homes that qualify and check the title deed, permits and history.", ar: "نختار منازل مؤهلة ونفحص سند الملكية والتراخيص وسجل العقار." } },
  { title: { en: "Tax number and bank account", ar: "الرقم الضريبي والحساب المصرفي" }, text: { en: "Both are quick to arrange, in person or through a representative.", ar: "كلاهما سريع الإنجاز، شخصياً أو عن طريق ممثل." } },
  { title: { en: "Transfer the funds", ar: "تحويل الأموال" }, text: { en: "Money is sent and converted through the bank, which issues the documents the file needs.", ar: "تُرسل الأموال ويُجرى صرف العملة عبر المصرف الذي يصدر الوثائق المطلوبة للملف." } },
  { title: { en: "Valuation and title deed", ar: "التقييم وسند الملكية" }, text: { en: "The property is valued and transferred, with the three-year restriction noted on the deed.", ar: "يُقيّم العقار ويُنقل، مع تسجيل قيد السنوات الثلاث على السند." } },
  { title: { en: "Certificate of eligibility", ar: "شهادة الأهلية" }, text: { en: "The land registry confirms that the investment meets the requirements.", ar: "يؤكد السجل العقاري أن الاستثمار يستوفي المتطلبات." } },
  { title: { en: "Residence permit", ar: "تصريح الإقامة" }, text: { en: "Residence permits are issued for the applicant and family as part of the process.", ar: "تصدر تصاريح الإقامة لمقدم الطلب وعائلته ضمن الإجراءات." } },
  { title: { en: "Citizenship application", ar: "طلب الجنسية" }, text: { en: "The application is filed, background checks follow, and the authorities decide.", ar: "يُقدم الطلب، ثم يأتي التدقيق الأمني، وتتخذ السلطات القرار." } },
];

const COSTS: L[] = [
  { en: "Title deed fee, usually 4% of the declared value, often shared with the seller", ar: "رسوم الطابو، عادة 4% من القيمة المصرح بها، وتُقسم غالباً مع البائع" },
  { en: "VAT on some new properties bought from developers", ar: "ضريبة القيمة المضافة على بعض العقارات الجديدة المشتراة من المطورين" },
  { en: "Valuation report, translations, notary and legal fees", ar: "تقرير التقييم والترجمات ورسوم كاتب العدل والرسوم القانونية" },
  { en: "Residence permit costs and health insurance where required", ar: "تكاليف تصريح الإقامة والتأمين الصحي عند الحاجة" },
];

const FAQ: { q: L; a: L }[] = [
  { q: { en: "Can I rent out the property during the three years?", ar: "هل يمكنني تأجير العقار خلال السنوات الثلاث؟" }, a: { en: "Yes. You can live in it or rent it out, as long as you do not sell it.", ar: "نعم. يمكنك السكن فيه أو تأجيره، ما دمت لا تبيعه." } },
  { q: { en: "Can I combine several properties?", ar: "هل يمكنني الجمع بين عدة عقارات؟" }, a: { en: "Yes, as long as each one qualifies and together they reach USD 400,000.", ar: "نعم، بشرط أن يكون كل منها مؤهلاً وأن يبلغ مجموعها 400,000 دولار." } },
  { q: { en: "Can my children over 18 be included?", ar: "هل يمكن إدراج أبنائي فوق الثامنة عشرة؟" }, a: { en: "Not automatically. Children aged 18 or over would need to qualify in their own right.", ar: "ليس تلقائياً. يحتاج الأبناء في الثامنة عشرة فما فوق إلى التأهل بأنفسهم." } },
  { q: { en: "What happens after three years?", ar: "ماذا يحدث بعد ثلاث سنوات؟" }, a: { en: "You may sell the property. Citizenship is not withdrawn simply because the holding period has ended.", ar: "يمكنك بيع العقار، ولا تُسحب الجنسية لمجرد انتهاء فترة الاحتفاظ." } },
  { q: { en: "Are there routes other than property?", ar: "هل توجد مسارات غير العقار؟" }, a: { en: "Yes, such as bank deposits, government bonds or funds with higher minimum amounts, and job creation. Property remains the most popular route.", ar: "نعم، مثل الودائع المصرفية والسندات الحكومية أو الصناديق بحدود دنيا أعلى، وتوفير فرص العمل. ويبقى العقار المسار الأكثر رواجاً." } },
];

const TurkishCitizenship = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const l = (x: L) => (isAr ? x.ar : x.en);
  const serif = isAr ? "font-arabic" : "font-serif";
  const tag = "text-xs font-medium uppercase tracking-[1.5px] text-muted-foreground mb-4";
  const h2 = `text-3xl md:text-[42px] leading-[1.12] tracking-[-1.2px] text-foreground ${serif}`;

  return (
    <div className={`min-h-screen bg-background ${isAr ? "font-arabic" : ""}`} dir={isAr ? "rtl" : "ltr"}>
      <SEOHead
        title="Applying for Turkish Citizenship by Investment"
        description="How Turkish citizenship by investment works in 2026: the benefits of a Turkish passport, the USD 400,000 property requirement, the seven steps, timing and costs."
        path="/turkish-citizenship"
        breadcrumbs={[{ name: "Turkish citizenship", path: "/turkish-citizenship" }]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q.en, acceptedAnswer: { "@type": "Answer", text: f.a.en } })),
        }}
      />
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#140b0c] text-white">
        <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10 rtl:bg-gradient-to-l" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-20 pt-36 md:grid-cols-[1.4fr_1fr] md:pb-28 md:pt-44">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[2px] text-white/70">
              <span className="h-px w-8 bg-white/50" />
              {l(C.eyebrow)}
            </div>
            <h1 className={`text-[40px] leading-[1.04] tracking-[-1.5px] md:text-[64px] md:tracking-[-2px] ${serif}`}>{l(C.title)}</h1>
            <p className="mt-6 max-w-xl text-base leading-[1.7] text-white/80 md:text-lg">{l(C.intro)}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsappLink(l(C.whatsappMsg))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-burgundy px-6 text-[15px] font-medium text-white transition-colors hover:bg-burgundy/85"
              >
                <MessageCircle className="h-4 w-4" />
                {l(C.ctaConsult)}
              </a>
              <a
                href="#steps"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/10"
              >
                {l(C.ctaSteps)}
                <ArrowRight className="h-4 w-4 rotate-90" />
              </a>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <PassportMock className="w-56 rotate-[-8deg] lg:w-64" />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-6 py-20 md:py-28">
        <RevealOnScroll className="mx-auto mb-14 max-w-2xl text-center">
          <div className={tag}>{l(C.benefitsTag)}</div>
          <h2 className={h2}>{l(C.benefitsTitle)}</h2>
        </RevealOnScroll>
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, text }, i) => (
            <RevealOnScroll key={i} delay={i * 50} className="rounded-3xl border border-border bg-white p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-burgundy/10 text-burgundy">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className={`mb-2 text-xl text-foreground ${serif}`}>{l(title)}</h3>
              <p className="text-[15px] leading-[1.7] text-muted-foreground">{l(text)}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Requirements */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.3fr]">
          <RevealOnScroll>
            <div className={tag}>{l(C.needTag)}</div>
            <h2 className={h2}>{l(C.needTitle)}</h2>
            <div className="mt-8 inline-flex items-baseline gap-3 rounded-2xl bg-burgundy px-6 py-5 text-white">
              <span className={`text-4xl ${serif}`} dir="ltr">$400,000</span>
              <span className="text-sm text-white/80">{isAr ? "حد أدنى للاستثمار العقاري" : "minimum in property"}</span>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={80}>
            <ul className="space-y-4">
              {NEEDS.map((n, i) => (
                <li key={i} className="flex gap-4 rounded-2xl border border-border p-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-burgundy text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] leading-[1.7] text-foreground">{l(n)}</span>
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>
      </section>

      {/* Steps */}
      <section id="steps" className="scroll-mt-24 px-6 py-20 md:py-28">
        <RevealOnScroll className="mx-auto mb-14 max-w-2xl text-center">
          <div className={tag}>{l(C.stepsTag)}</div>
          <h2 className={h2}>{l(C.stepsTitle)}</h2>
        </RevealOnScroll>
        <ol className="mx-auto max-w-3xl">
          {STEPS.map((s, i) => (
            <RevealOnScroll key={i} delay={i * 40}>
              <li className="relative flex gap-6 pb-10 last:pb-0">
                {i < STEPS.length - 1 && <span className="absolute start-[19px] top-11 bottom-0 w-px bg-burgundy/25" />}
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-burgundy/40 bg-background font-serif text-burgundy">
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className={`text-xl text-foreground ${serif}`}>{l(s.title)}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.7] text-muted-foreground">{l(s.text)}</p>
                </div>
              </li>
            </RevealOnScroll>
          ))}
        </ol>
      </section>

      {/* Time and costs */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <RevealOnScroll className="rounded-3xl border border-border p-8">
            <Clock className="mb-5 h-6 w-6 text-burgundy" strokeWidth={1.75} />
            <h3 className={`mb-3 text-2xl text-foreground ${serif}`}>{l(C.timeTitle)}</h3>
            <p className="text-[15px] leading-[1.7] text-muted-foreground">{l(C.timeText)}</p>
          </RevealOnScroll>
          <RevealOnScroll delay={80} className="rounded-3xl border border-border p-8">
            <Briefcase className="mb-5 h-6 w-6 text-burgundy" strokeWidth={1.75} />
            <h3 className={`mb-3 text-2xl text-foreground ${serif}`}>{l(C.costTitle)}</h3>
            <ul className="space-y-2.5">
              {COSTS.map((c, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-[1.6] text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy" />
                  {l(c)}
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <RevealOnScroll className="mb-10 text-center">
            <h2 className={h2}>{l(C.faqTitle)}</h2>
          </RevealOnScroll>
          <Accordion type="single" collapsible className="rounded-3xl border border-border bg-white px-6">
            {FAQ.map((f, i) => (
              <AccordionItem key={i} value={`q${i}`} className={i === FAQ.length - 1 ? "border-b-0" : ""}>
                <AccordionTrigger className="text-start text-[16px] hover:no-underline">{l(f.q)}</AccordionTrigger>
                <AccordionContent className="text-[15px] leading-[1.7] text-muted-foreground">{l(f.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium">
            <Link to="/blog/turkish-citizenship-by-investment-2026" className="inline-flex items-center gap-1.5 text-burgundy hover:underline">
              {l(C.readMore)} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
            <Link to="/properties?min_price=400000" className="inline-flex items-center gap-1.5 text-burgundy hover:underline">
              {l(C.browse)} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Consultation band */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-burgundy px-8 py-14 text-center text-white md:px-16 md:py-20">
          <h2 className={`mx-auto max-w-2xl text-3xl leading-[1.12] md:text-[44px] ${serif}`}>{l(C.bandTitle)}</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/80">{l(C.bandText)}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink(l(C.whatsappMsg))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-burgundy transition-colors hover:bg-white/90"
            >
              <MessageCircle className="h-4 w-4" />
              {l(C.ctaConsult)}
            </a>
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/10"
            >
              {l(C.bandContact)}
            </Link>
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-xs text-white/55">{l(C.disclaimer)}</p>
          <p className="mx-auto mt-2 max-w-2xl text-[11px] text-white/40">
            <a href={PASSPORT_CREDIT.href} target="_blank" rel="noopener noreferrer" className="hover:text-white/70">
              {PASSPORT_CREDIT.text}
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TurkishCitizenship;
