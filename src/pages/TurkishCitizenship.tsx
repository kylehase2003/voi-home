import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, BadgeCheck, Building2, Check, FileSearch, Globe2, GraduationCap, Home, KeyRound, MessageCircle, Plane, Scale, ShieldCheck, TrendingUp, Users, X, Phone, Mail, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import RevealOnScroll from "@/components/RevealOnScroll";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PassportMock, { PASSPORT_CREDIT } from "@/components/citizenship/PassportMock";
import { whatsappLink } from "@/lib/whatsapp";
import heroImage from "@/assets/photos/citizenship/flag-ortakoy.webp";
import overviewPhoto from "@/assets/photos/hero-bosphorus.webp";
import bridgePhoto from "@/assets/photos/scroller-bosphorus-bridge.webp";
import rooftopsPhoto from "@/assets/photos/about-rooftops.webp";
import valuePhoto from "@/assets/photos/tile-villa-garden.webp";
import incomePhoto from "@/assets/photos/tile-marina-apartments.webp";
import splitPhoto from "@/assets/photos/tile-brick-residence.webp";
import livingRoomPhoto from "@/assets/photos/process-living-room.webp";
import facadePhoto from "@/assets/photos/about-facade.webp";
import loungePhoto from "@/assets/photos/tile-interior-lounge.webp";
import bandPhoto from "@/assets/photos/testimonial-bosphorus.webp";
import logo from "@/assets/logo-horizontal.png";

// Turkish citizenship by real estate investment: Voi's flagship advisory page.
// Positioning: citizenship is the opportunity, the investment is the strategy.
// Facts match the citizenship article on the blog and the cost guide
// (src/data/guides/articles/money.ts); keep them in step. Never promise
// approval, timelines or returns.
//
// Once the visitor scrolls past the hero, the site header gives way to a bar
// of anchor links to the page's sections.

type L = { en: string; ar: string };

const C = {
  eyebrow: { en: "Citizenship & global mobility", ar: "الجنسية والتنقل العالمي" },
  title: { en: "Turkish Citizenship by Real Estate Investment", ar: "الجنسية التركية عن طريق الاستثمار العقاري" },
  year: { en: "2026 guide", ar: "دليل 2026" },
  intro: {
    en: "Citizenship is the opportunity. The investment is the strategy. We help you choose property that qualifies, holds its value and earns while you hold it, then guide your family through every step to the passport.",
    ar: "الجنسية هي الفرصة، والاستثمار هو الاستراتيجية. نساعدك على اختيار عقار مؤهل يحافظ على قيمته ويدرّ دخلاً خلال فترة الاحتفاظ، ثم نرافق عائلتك في كل خطوة حتى الحصول على الجواز.",
  },
  stats: [
    { v: { en: "$400K", ar: "400 ألف $" }, k: { en: "Minimum in property", ar: "الحد الأدنى في العقار" } },
    { v: { en: "3 years", ar: "3 سنوات" }, k: { en: "Holding period", ar: "فترة الاحتفاظ" } },
    { v: { en: "Family", ar: "العائلة" }, k: { en: "Spouse and children under 18", ar: "الزوج والأبناء دون 18" } },
  ],
  ctaConsult: { en: "Request a private consultation", ar: "اطلب استشارة خاصة" },
  ctaShort: { en: "Consultation", ar: "استشارة" },
  ctaCosts: { en: "Estimate your costs", ar: "قدّر تكاليفك" },
  whatsappMsg: {
    en: "Hello Voi Home, I would like a private consultation about Turkish citizenship by real estate investment.",
    ar: "مرحباً Voi Home، أرغب في استشارة خاصة بشأن الجنسية التركية عن طريق الاستثمار العقاري.",
  },
  disclaimer: {
    en: "General information, not legal or tax advice. Requirements, fees and procedures change, approval is decided by the Turkish authorities, and no outcome, timeline or return can be guaranteed.",
    ar: "معلومات عامة وليست استشارة قانونية أو ضريبية. قد تتغير المتطلبات والرسوم والإجراءات، والموافقة قرار تعود للسلطات التركية، ولا يمكن ضمان أي نتيجة أو مدة أو عائد.",
  },
} as const;

const NAV: { id: string; label: L }[] = [
  { id: "overview", label: { en: "Overview", ar: "نظرة عامة" } },
  { id: "benefits", label: { en: "Benefits", ar: "المزايا" } },
  { id: "eligibility", label: { en: "Eligibility", ar: "الأهلية" } },
  { id: "investment", label: { en: "The investment", ar: "الاستثمار" } },
  { id: "process", label: { en: "Process", ar: "الإجراءات" } },
  { id: "costs", label: { en: "Costs", ar: "التكاليف" } },
  { id: "risks", label: { en: "Risks & checks", ar: "المخاطر والتدقيق" } },
  { id: "why-voi", label: { en: "Why Voi", ar: "لماذا Voi" } },
  { id: "faq", label: { en: "FAQ", ar: "الأسئلة" } },
];

const OVERVIEW: { q: L; a: L }[] = [
  { q: { en: "Who can apply", ar: "من يمكنه التقدّم" }, a: { en: "Foreign nationals who buy qualifying property, subject to nationality rules and background checks.", ar: "الأجانب الذين يشترون عقاراً مؤهلاً، مع مراعاة قواعد الجنسيات والتدقيق الأمني." } },
  { q: { en: "The investment", ar: "الاستثمار" }, a: { en: "Property worth at least USD 400,000, confirmed by an official valuation. One home or several.", ar: "عقار بقيمة لا تقل عن 400,000 دولار يؤكدها تقييم رسمي، منزل واحد أو عدة منازل." } },
  { q: { en: "The commitment", ar: "الالتزام" }, a: { en: "Keep the property for three years, noted on the title deed. You can live in it or rent it out.", ar: "الاحتفاظ بالعقار ثلاث سنوات مع تسجيل ذلك على سند الملكية، ويمكنك السكن فيه أو تأجيره." } },
  { q: { en: "Who is included", ar: "من يشمله الطلب" }, a: { en: "You, your spouse and your children under 18, in one application.", ar: "أنت وزوجك وأبناؤك دون الثامنة عشرة، في طلب واحد." } },
  { q: { en: "Residency", ar: "الإقامة" }, a: { en: "No requirement to live in Turkey before or after you apply.", ar: "لا يُشترط العيش في تركيا قبل التقديم ولا بعده." } },
  { q: { en: "The decision", ar: "القرار" }, a: { en: "Made by the Turkish authorities after document and security checks. It usually takes several months.", ar: "تتخذه السلطات التركية بعد تدقيق الوثائق والتدقيق الأمني، ويستغرق عادة عدة أشهر." } },
];

const BENEFITS: { icon: typeof Plane; title: L; text: L }[] = [
  { icon: Plane, title: { en: "Travel", ar: "السفر" }, text: { en: "Visa-free or visa-on-arrival access to many countries, and eligibility to apply for the US E-2 investor visa.", ar: "دخول دون تأشيرة أو بتأشيرة عند الوصول إلى دول كثيرة، وإمكانية التقدم لتأشيرة المستثمر الأمريكية E-2." } },
  { icon: Users, title: { en: "Your whole family", ar: "عائلتك كلها" }, text: { en: "Your spouse and children under 18 receive citizenship through the same application.", ar: "يحصل زوجك وأبناؤك دون الثامنة عشرة على الجنسية عبر الطلب نفسه." } },
  { icon: Globe2, title: { en: "Keep your nationality", ar: "احتفظ بجنسيتك" }, text: { en: "Turkey allows dual citizenship. Whether you keep your current passport depends on your own country's rules.", ar: "تسمح تركيا بازدواج الجنسية، أما احتفاظك بجوازك الحالي فيعتمد على قوانين بلدك." } },
  { icon: Home, title: { en: "No residency requirement", ar: "لا تُشترط الإقامة" }, text: { en: "You do not need to live in Turkey to apply through property, or afterwards.", ar: "لا تحتاج إلى العيش في تركيا للتقديم عبر العقار، ولا بعد ذلك." } },
  { icon: GraduationCap, title: { en: "Live, work and study", ar: "السكن والعمل والدراسة" }, text: { en: "The same rights as any Turkish citizen, including public schools, universities and healthcare.", ar: "الحقوق نفسها التي يتمتع بها أي مواطن تركي، بما فيها المدارس والجامعات الحكومية والرعاية الصحية." } },
  { icon: Building2, title: { en: "A working asset", ar: "أصل يعمل لصالحك" }, text: { en: "Your investment is real property in one of the world's great cities, which you can rent out and sell after three years.", ar: "استثمارك عقار حقيقي في واحدة من أعظم مدن العالم، يمكنك تأجيره وبيعه بعد ثلاث سنوات." } },
];

const ELIGIBILITY: { title: L; text: L }[] = [
  { title: { en: "Your nationality", ar: "جنسيتك" }, text: { en: "Most nationalities can buy property and apply. A small number face restrictions on buying property in Turkey or in certain areas, under reciprocity and security rules. We check this first, before any money moves.", ar: "يمكن لمعظم الجنسيات شراء العقار والتقديم، لكن عدداً قليلاً منها يواجه قيوداً على التملك في تركيا أو في مناطق معينة بموجب قواعد المعاملة بالمثل والأمن. نتحقق من ذلك أولاً قبل تحويل أي مبلغ." } },
  { title: { en: "Spouse and children", ar: "الزوج والأبناء" }, text: { en: "Your legal spouse and children under 18 are included. Children aged 18 or over are not included automatically and would need to qualify in their own right.", ar: "يُدرج زوجك القانوني وأبناؤك دون الثامنة عشرة. أما الأبناء في الثامنة عشرة فما فوق فلا يُدرجون تلقائياً ويحتاجون إلى التأهل بأنفسهم." } },
  { title: { en: "Dual citizenship", ar: "ازدواج الجنسية" }, text: { en: "Turkey permits it. Some countries do not, so check whether taking Turkish citizenship affects your current one.", ar: "تسمح به تركيا، لكن بعض الدول لا تسمح، فتحقق مما إذا كان الحصول على الجنسية التركية يؤثر في جنسيتك الحالية." } },
  { title: { en: "Military service", ar: "الخدمة العسكرية" }, text: { en: "Turkish men are subject to military service rules. Paid exemption and deferral for citizens living abroad exist, under conditions that change over time. We go through your family's situation with a lawyer.", ar: "يخضع الرجال الأتراك لقواعد الخدمة العسكرية، وتوجد خيارات البدل النقدي والتأجيل للمواطنين المقيمين في الخارج بشروط تتغير من وقت لآخر. نراجع وضع عائلتك مع محامٍ." } },
  { title: { en: "Background checks", ar: "التدقيق الأمني" }, text: { en: "Every applicant is checked by the authorities. Incomplete or inconsistent documents are the most common cause of delays.", ar: "تدقق السلطات في كل مقدم طلب، والوثائق الناقصة أو غير المتطابقة هي السبب الأكثر شيوعاً للتأخير." } },
];

const QUALIFIES: L[] = [
  { en: "Valued at USD 400,000 or more by an SPK-licensed valuer. The valuation, not the asking price, is what counts.", ar: "قيمة 400,000 دولار أو أكثر بتقييم من مقيّم مرخّص من هيئة أسواق المال (SPK)، فالعبرة بالتقييم لا بالسعر المعروض." },
  { en: "A registered flat, a flat in a project under construction, or land with a lawfully permitted building on it.", ar: "شقة مسجّلة، أو شقة في مشروع قيد الإنشاء، أو أرض عليها بناء مرخّص قانونياً." },
  { en: "Paid through a Turkish bank, with the foreign currency converted and documented.", ar: "الدفع عبر مصرف تركي مع صرف العملة الأجنبية وتوثيقها." },
  { en: "A three-year no-sale commitment registered on the title deed.", ar: "تعهد بعدم البيع لثلاث سنوات يُسجل على سند الملكية." },
  { en: "Several properties can be combined to reach the threshold.", ar: "يمكن الجمع بين عدة عقارات للوصول إلى الحد المطلوب." },
  { en: "Off-plan property can qualify when the full price is paid up front under a notarised sales promise contract.", ar: "يمكن أن يتأهل العقار قيد الإنشاء إذا سُدّد ثمنه كاملاً مقدماً بعقد وعد بالبيع موثّق لدى كاتب العدل." },
];

const NOT_QUALIFY: L[] = [
  { en: "Property already used for a citizenship application, in whole or in part.", ar: "العقار الذي سبق استخدامه في طلب جنسية، كلياً أو جزئياً." },
  { en: "Property in your spouse's or child's name, or a share of a jointly owned property.", ar: "العقار المسجّل باسم الزوج أو الأبناء، أو حصة في عقار مملوك على الشيوع." },
  { en: "Bare land and farmland.", ar: "الأراضي الفارغة والأراضي الزراعية." },
  { en: "A price paid in instalments that are not complete at application.", ar: "الثمن المقسّط الذي لم يُستكمل عند تقديم الطلب." },
  { en: "A valuation below USD 400,000, even if the agreed price is higher.", ar: "التقييم الذي يقل عن 400,000 دولار حتى لو كان السعر المتفق عليه أعلى." },
];

const STRATEGY: { icon: typeof Plane; img: string; title: L; text: L }[] = [
  { icon: TrendingUp, img: valuePhoto, title: { en: "Hold for value", ar: "الاحتفاظ لأجل القيمة" }, text: { en: "Established districts and well-built homes with lasting demand, chosen to hold their value through the three years and beyond.", ar: "أحياء راسخة ومنازل متينة البناء ذات طلب مستمر، تُختار لتحافظ على قيمتها خلال السنوات الثلاث وما بعدها." } },
  { icon: KeyRound, img: incomePhoto, title: { en: "Hold for income", ar: "الاحتفاظ لأجل الدخل" }, text: { en: "Homes that rent easily, near transport, universities and business districts, managed for you while you hold them.", ar: "منازل سهلة التأجير قرب المواصلات والجامعات ومراكز الأعمال، نديرها لك خلال فترة الاحتفاظ." } },
  { icon: Building2, img: splitPhoto, title: { en: "Split the investment", ar: "توزيع الاستثمار" }, text: { en: "Two or more smaller homes instead of one: more rental income streams and more flexibility when you sell.", ar: "منزلان أصغر أو أكثر بدلاً من منزل واحد: مصادر دخل إيجاري أكثر ومرونة أكبر عند البيع." } },
];

const STEPS: { title: L; text: L }[] = [
  { title: { en: "Private consultation", ar: "استشارة خاصة" }, text: { en: "Your family, your budget and your goals. We confirm your nationality and family can apply before anything else.", ar: "نتعرف على عائلتك وميزانيتك وأهدافك، ونتأكد أولاً من إمكانية تقديم جنسيتك وعائلتك." } },
  { title: { en: "Shortlist and due diligence", ar: "القائمة المختصرة والفحص القانوني" }, text: { en: "Qualifying homes, checked for title, permits, debts and eligibility before you commit.", ar: "منازل مؤهلة نفحص سند ملكيتها وتراخيصها والديون عليها وأهليتها قبل أن تلتزم." } },
  { title: { en: "Tax number and bank account", ar: "الرقم الضريبي والحساب المصرفي" }, text: { en: "Arranged in person or through a representative with power of attorney.", ar: "يُنجزان شخصياً أو عبر ممثل بوكالة رسمية." } },
  { title: { en: "Transfer and conversion", ar: "التحويل وصرف العملة" }, text: { en: "Funds are sent and converted through the bank, which issues the documents the file needs.", ar: "تُرسل الأموال وتُصرف عبر المصرف الذي يصدر الوثائق المطلوبة للملف." } },
  { title: { en: "Valuation and title deed", ar: "التقييم وسند الملكية" }, text: { en: "The licensed valuation is issued, the deed is transferred and the three-year commitment is registered.", ar: "يصدر التقييم المرخّص ويُنقل السند ويُسجّل تعهد السنوات الثلاث." } },
  { title: { en: "Certificate of eligibility", ar: "شهادة الأهلية" }, text: { en: "The land registry confirms the investment meets the requirements.", ar: "يؤكد السجل العقاري أن الاستثمار يستوفي المتطلبات." } },
  { title: { en: "Residence permits", ar: "تصاريح الإقامة" }, text: { en: "Issued for you and your family as part of the process.", ar: "تصدر لك ولعائلتك ضمن الإجراءات." } },
  { title: { en: "Application and decision", ar: "الطلب والقرار" }, text: { en: "The file is submitted, checks follow, and the authorities decide. Then passports and ID cards.", ar: "يُقدَّم الملف وتليه عمليات التدقيق ثم تتخذ السلطات قرارها، وبعدها تصدر الجوازات والهويات." } },
];

const DOCUMENTS: L[] = [
  { en: "Valid passports for every family member", ar: "جوازات سفر سارية لكل أفراد العائلة" },
  { en: "Birth certificates, and a marriage certificate if applicable", ar: "شهادات الميلاد، وشهادة الزواج عند الاقتضاء" },
  { en: "Biometric photographs", ar: "صور شخصية بمواصفات بيومترية" },
  { en: "Sworn translations and legalisation or apostille where required", ar: "ترجمات محلّفة وتصديق أو أبوستيل عند الحاجة" },
  { en: "Turkish tax number and bank documents for the transfer", ar: "الرقم الضريبي التركي والوثائق المصرفية الخاصة بالتحويل" },
  { en: "Title deed, valuation report and certificate of eligibility", ar: "سند الملكية وتقرير التقييم وشهادة الأهلية" },
];

const COST_ROWS: { item: L; amount: L; note: L }[] = [
  { item: { en: "Title deed fee", ar: "رسوم الطابو" }, amount: { en: "4% of declared value", ar: "4% من القيمة المصرح بها" }, note: { en: "By law 2% buyer and 2% seller; buyers often pay all of it by agreement", ar: "قانوناً 2% على المشتري و2% على البائع، وكثيراً ما يدفعها المشتري كاملة بالاتفاق" } },
  { item: { en: "VAT", ar: "ضريبة القيمة المضافة" }, amount: { en: "1%, 10% or 20%, if it applies", ar: "1% أو 10% أو 20% عند تطبيقها" }, note: { en: "On new property sold by a developer. A first sale to a buyer living abroad, paid in foreign currency brought into Turkey, can be exempt; the VAT becomes due if you sell within three years", ar: "على العقار الجديد الذي يبيعه المطور. قد يُعفى البيع الأول لمشترٍ مقيم خارج تركيا يدفع بعملة أجنبية محوّلة إلى تركيا، وتُستحق الضريبة إذا بعت خلال ثلاث سنوات" } },
  { item: { en: "Valuation report", ar: "تقرير التقييم" }, amount: { en: "Set by the valuation firm", ar: "تحدده شركة التقييم" }, note: { en: "Mandatory, by an SPK-licensed valuer; valid for 12 months", ar: "إلزامي، من مقيّم مرخّص من هيئة أسواق المال، وصالح لمدة 12 شهراً" } },
  { item: { en: "Translations and notary", ar: "الترجمة وكاتب العدل" }, amount: { en: "A few hundred USD per family", ar: "بضع مئات من الدولارات للعائلة" }, note: { en: "Passports, certificates, power of attorney", ar: "جوازات السفر والشهادات والوكالة" } },
  { item: { en: "Earthquake insurance (DASK)", ar: "تأمين الزلازل (DASK)" }, amount: { en: "Modest, yearly", ar: "مبلغ بسيط سنوياً" }, note: { en: "Required before the title deed transfer", ar: "مطلوب قبل نقل سند الملكية" } },
  { item: { en: "Residence permits and application fees", ar: "تصاريح الإقامة ورسوم الطلب" }, amount: { en: "Per family member", ar: "لكل فرد من العائلة" }, note: { en: "Official fees and health insurance where required", ar: "رسوم رسمية وتأمين صحي عند الحاجة" } },
  { item: { en: "Legal fees", ar: "أتعاب المحاماة" }, amount: { en: "Quoted per case", ar: "تُحدد لكل حالة" }, note: { en: "Depends on family size and scope of work", ar: "حسب حجم العائلة ونطاق العمل" } },
];

// Small official and professional fees (valuation, translations, notary,
// DASK, land registry service fee), excluding legal fees and VAT. A rough
// range only; keep in line with the cost guide.
const SMALL_FEES = { low: 1000, high: 3000 };

const RISKS: { icon: typeof Plane; risk: L; answer: L }[] = [
  { icon: FileSearch, risk: { en: "The property doesn't qualify", ar: "العقار غير مؤهل" }, answer: { en: "We confirm eligibility, ownership history and the likely valuation before you sign or pay anything.", ar: "نتأكد من الأهلية وتاريخ الملكية والتقييم المتوقع قبل أن توقّع أو تدفع أي مبلغ." } },
  { icon: Scale, risk: { en: "Hidden debts or title problems", ar: "ديون خفية أو مشكلات في السند" }, answer: { en: "Title deed, mortgages, liens, permits and occupancy certificate are checked, with a lawyer where needed.", ar: "نفحص السند والرهون والحجوزات والتراخيص وشهادة الإسكان، مع محامٍ عند الحاجة." } },
  { icon: Building2, risk: { en: "Overpaying for the passport", ar: "دفع مبلغ زائد مقابل الجواز" }, answer: { en: "We compare prices with similar homes nearby, so you are not paying a premium just because a property qualifies.", ar: "نقارن الأسعار بالمنازل المماثلة في المنطقة كي لا تدفع علاوة لمجرد أن العقار مؤهل." } },
  { icon: TrendingUp, risk: { en: "Currency and market changes", ar: "تقلبات العملة والسوق" }, answer: { en: "Prices and the lira move. We favour districts and homes with lasting demand, and talk honestly about the risks.", ar: "تتغير الأسعار وتتحرك الليرة، لذا نفضّل الأحياء والمنازل ذات الطلب المستمر ونتحدث بصراحة عن المخاطر." } },
  { icon: ShieldCheck, risk: { en: "Off-plan delays", ar: "تأخر المشاريع قيد الإنشاء" }, answer: { en: "We check the developer's record and the project's permits, and make sure the contract meets the citizenship rules.", ar: "نراجع سجل المطور وتراخيص المشروع ونتأكد من أن العقد يستوفي شروط الجنسية." } },
  { icon: BadgeCheck, risk: { en: "Rule changes", ar: "تغيّر القوانين" }, answer: { en: "The rules have changed before, including the threshold. We work to the rules in force on the day you apply.", ar: "تغيّرت القوانين من قبل، بما فيها الحد الأدنى، ونعمل وفق القوانين السارية يوم تقديم طلبك." } },
];

const AFTER: { title: L; text: L }[] = [
  { title: { en: "Renting and management", ar: "التأجير والإدارة" }, text: { en: "Finding tenants, contracts, rent collection and upkeep while you are away.", ar: "إيجاد المستأجرين والعقود وتحصيل الإيجار والصيانة أثناء غيابك." } },
  { title: { en: "Furnishing and handover", ar: "التأثيث والاستلام" }, text: { en: "Making the home ready to live in or let, from snagging to furniture.", ar: "تجهيز المنزل للسكن أو التأجير، من فحص التشطيبات إلى الأثاث." } },
  { title: { en: "Selling after three years", ar: "البيع بعد ثلاث سنوات" }, text: { en: "When the commitment ends, we help you sell, keep or reinvest.", ar: "عند انتهاء الالتزام نساعدك على البيع أو الاحتفاظ أو إعادة الاستثمار." } },
  { title: { en: "Your family in Turkey", ar: "عائلتك في تركيا" }, text: { en: "Schools, healthcare, banking and the practical side of settling in, if you choose to.", ar: "المدارس والرعاية الصحية والمصارف والجانب العملي للاستقرار، إن رغبت." } },
];

const FAQ: { q: L; a: L }[] = [
  { q: { en: "What is the minimum investment for Turkish citizenship?", ar: "ما الحد الأدنى للاستثمار للحصول على الجنسية التركية؟" }, a: { en: "USD 400,000 in qualifying property, confirmed by an official valuation. Purchase costs such as the title deed fee are on top of this.", ar: "400,000 دولار في عقار مؤهل يؤكدها تقييم رسمي، وتُضاف إليها تكاليف الشراء مثل رسوم الطابو." } },
  { q: { en: "How long does it take?", ar: "كم تستغرق العملية؟" }, a: { en: "Usually several months from purchase to decision, sometimes longer. It depends on document checks and the authorities' workload, so no date can be guaranteed. Preparing documents early helps most.", ar: "عادة عدة أشهر من الشراء إلى القرار، وأحياناً أطول. ويعتمد ذلك على تدقيق الوثائق وحجم العمل لدى السلطات، لذا لا يمكن ضمان موعد، وتجهيز الوثائق مبكراً هو أكثر ما يساعد." } },
  { q: { en: "Do I have to live in Turkey?", ar: "هل يجب أن أعيش في تركيا؟" }, a: { en: "No. There is no residency requirement before or after you apply through property.", ar: "لا، لا يوجد شرط إقامة قبل التقديم عبر العقار ولا بعده." } },
  { q: { en: "Do I need to travel to Turkey?", ar: "هل أحتاج إلى السفر إلى تركيا؟" }, a: { en: "Much of the process can be done through a representative with power of attorney. Some steps, such as biometrics, may need you in person. We plan the visits so you come as few times as possible.", ar: "يمكن إنجاز معظم الإجراءات عبر ممثل بوكالة رسمية، وقد تتطلب بعض الخطوات مثل البصمات حضورك شخصياً، ونخطط الزيارات لتأتي أقل عدد ممكن من المرات." } },
  { q: { en: "Can I rent out the property during the three years?", ar: "هل يمكنني تأجير العقار خلال السنوات الثلاث؟" }, a: { en: "Yes. You can live in it or rent it out, as long as you do not sell it. Rental income must be declared for tax.", ar: "نعم، يمكنك السكن فيه أو تأجيره ما دمت لا تبيعه، مع التصريح عن دخل الإيجار ضريبياً." } },
  { q: { en: "Can I buy more than one property?", ar: "هل يمكنني شراء أكثر من عقار؟" }, a: { en: "Yes, as long as each property qualifies and together they reach USD 400,000. The three-year commitment applies to each.", ar: "نعم، بشرط أن يكون كل عقار مؤهلاً وأن يبلغ مجموعها 400,000 دولار، ويسري تعهد السنوات الثلاث على كل منها." } },
  { q: { en: "Can I buy off-plan?", ar: "هل يمكنني الشراء على المخطط؟" }, a: { en: "Yes, for a flat in a registered project, if the full price is paid up front under a notarised sales promise contract and the three-year commitment is registered. Instalment plans that are not complete do not qualify, and some stalled or very old projects cannot be valued for citizenship.", ar: "نعم، لشقة في مشروع مسجّل، إذا سُدّد الثمن كاملاً مقدماً بعقد وعد بالبيع موثّق وسُجّل تعهد السنوات الثلاث. أما خطط التقسيط غير المكتملة فلا تتأهل، وبعض المشاريع المتعثرة أو القديمة جداً لا يمكن تقييمها لأغراض الجنسية." } },
  { q: { en: "Which family members are included?", ar: "من يشمل الطلب من أفراد العائلة؟" }, a: { en: "Your legal spouse and children under 18. Children aged 18 or over need to qualify in their own right.", ar: "زوجك القانوني وأبناؤك دون الثامنة عشرة، أما من بلغوا الثامنة عشرة فيحتاجون إلى التأهل بأنفسهم." } },
  { q: { en: "Will I lose my current citizenship?", ar: "هل سأفقد جنسيتي الحالية؟" }, a: { en: "Turkey allows dual citizenship. Whether you keep your current one depends on your own country's law.", ar: "تسمح تركيا بازدواج الجنسية، أما احتفاظك بجنسيتك الحالية فيعتمد على قانون بلدك." } },
  { q: { en: "What about military service?", ar: "ماذا عن الخدمة العسكرية؟" }, a: { en: "Turkish men are subject to military service rules. Paid exemption and deferral for citizens living abroad exist, under conditions that change. We review your family's case with a lawyer.", ar: "يخضع الرجال الأتراك لقواعد الخدمة العسكرية، وتوجد خيارات البدل النقدي والتأجيل للمقيمين في الخارج بشروط متغيرة، ونراجع حالة عائلتك مع محامٍ." } },
  { q: { en: "Can citizens of any country apply?", ar: "هل يمكن لمواطني أي دولة التقديم؟" }, a: { en: "Most can. A small number of nationalities face restrictions on buying property in Turkey or in certain areas. We check your nationality before anything else.", ar: "يمكن لمعظمهم ذلك، لكن عدداً قليلاً من الجنسيات يواجه قيوداً على التملك في تركيا أو في مناطق معينة، ونتحقق من جنسيتك قبل أي خطوة." } },
  { q: { en: "What happens if I sell before three years?", ar: "ماذا يحدث إذا بعت قبل ثلاث سنوات؟" }, a: { en: "The commitment on the title deed prevents a normal sale during the period, and breaking it puts the citizenship at risk. Plan to hold for the full three years.", ar: "يمنع التعهد المسجل على السند البيع العادي خلال المدة، وخرقه يعرّض الجنسية للخطر، لذا خطط للاحتفاظ بالعقار طوال السنوات الثلاث." } },
  { q: { en: "What happens after three years?", ar: "ماذا يحدث بعد ثلاث سنوات؟" }, a: { en: "You may sell, keep or reinvest. Citizenship is not withdrawn because the holding period has ended.", ar: "يمكنك البيع أو الاحتفاظ أو إعادة الاستثمار، ولا تُسحب الجنسية لانتهاء فترة الاحتفاظ." } },
  { q: { en: "What are the total costs beyond the price?", ar: "ما مجموع التكاليف إلى جانب السعر؟" }, a: { en: "Mainly the title deed fee (4% of the declared value, often paid by the buyer), VAT on some new property (with an exemption for some buyers living abroad), valuation, translations, notary, insurance, permit fees and legal fees. Use the estimator above for a starting figure.", ar: "أساساً رسوم الطابو (4% من القيمة المصرح بها وكثيراً ما يدفعها المشتري)، وضريبة القيمة المضافة على بعض العقارات الجديدة (مع إعفاء لبعض المقيمين خارج تركيا)، والتقييم والترجمة وكاتب العدل والتأمين ورسوم التصاريح وأتعاب المحاماة. استخدم أداة التقدير أعلاه للحصول على رقم مبدئي." } },
  { q: { en: "Is the property taxed while I own it?", ar: "هل يُفرض على العقار ضرائب خلال التملك؟" }, a: { en: "Yes, a low annual property tax based on the official tax value, plus tax on rental income if you rent it out. When you sell, gains may be taxed if you have owned it for less than five years.", ar: "نعم، ضريبة عقارية سنوية منخفضة تُحسب على القيمة الضريبية الرسمية، إضافة إلى ضريبة على دخل الإيجار إن أجّرته، وعند البيع قد تُفرض ضريبة على الأرباح إذا كانت مدة التملك أقل من خمس سنوات." } },
  { q: { en: "Is approval guaranteed?", ar: "هل الموافقة مضمونة؟" }, a: { en: "No. Meeting the investment requirements makes you eligible to apply; the decision belongs to the Turkish authorities. Anyone who guarantees approval should be treated with caution.", ar: "لا، فاستيفاء شروط الاستثمار يجعلك مؤهلاً للتقديم، أما القرار فيعود للسلطات التركية، ومن يضمن لك الموافقة فتعامل معه بحذر." } },
  { q: { en: "Can citizenship be withdrawn?", ar: "هل يمكن سحب الجنسية؟" }, a: { en: "It can be if the application relied on false information or the conditions were not met. Done correctly, it is full citizenship like any other Turkish citizen's.", ar: "يمكن ذلك إذا قام الطلب على معلومات غير صحيحة أو لم تُستوفَ الشروط، أما إذا تم بالشكل الصحيح فهي جنسية كاملة كأي مواطن تركي." } },
  { q: { en: "Are there routes other than property?", ar: "هل توجد مسارات غير العقار؟" }, a: { en: "Yes. USD 500,000 in fixed capital investment, a bank deposit, government bonds, real estate or venture capital fund shares, or a private pension fund (each held for three years), or creating jobs for 50 people. Property, at USD 400,000, remains the most popular route.", ar: "نعم: 500,000 دولار في استثمار رأسمالي ثابت، أو وديعة مصرفية، أو سندات حكومية، أو حصص في صناديق عقارية أو صناديق رأس المال المخاطر، أو صندوق تقاعد خاص (مع الاحتفاظ بها ثلاث سنوات)، أو توفير فرص عمل لـ50 شخصاً. ويبقى العقار، بحد أدنى 400,000 دولار، المسار الأكثر رواجاً." } },
  { q: { en: "Does my family get a residence permit first?", ar: "هل تحصل عائلتي على إقامة أولاً؟" }, a: { en: "Yes. Residence permits are issued for the applicant and family during the process, before the citizenship decision.", ar: "نعم، تصدر تصاريح الإقامة لمقدم الطلب وعائلته خلال الإجراءات وقبل قرار الجنسية." } },
  { q: { en: "How does Voi charge for this?", ar: "كيف تتقاضى Voi أتعابها؟" }, a: { en: "We explain every fee in writing before you commit, including ours and those of the lawyers and other professionals involved.", ar: "نوضح كل الرسوم كتابياً قبل أن تلتزم، بما فيها أتعابنا وأتعاب المحامين والمختصين الآخرين." } },
];

const GUIDES: { slug: string; label: L }[] = [
  { slug: "turkish-citizenship-by-investment-2026", label: { en: "Turkish citizenship by investment, the full article", ar: "الجنسية التركية عن طريق الاستثمار، المقال الكامل" } },
  { slug: "property-taxes-and-costs-in-turkey", label: { en: "Property taxes and costs in Turkey", ar: "الضرائب والتكاليف العقارية في تركيا" } },
  { slug: "tapu-title-deed-turkey-explained", label: { en: "The title deed (tapu), explained", ar: "سند الملكية (الطابو) بالتفصيل" } },
  { slug: "how-to-calculate-rental-yield", label: { en: "How to calculate rental yield", ar: "كيف تحسب العائد الإيجاري" } },
  { slug: "renting-out-your-property-in-turkey", label: { en: "Renting out your property in Turkey", ar: "تأجير عقارك في تركيا" } },
];

const fmtUsd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

// Estimate of upfront costs, plus gross yield if a rent is entered.
const CostEstimator = ({ isAr, serif }: { isAr: boolean; serif: string }) => {
  const [price, setPrice] = useState(400000);
  const [split, setSplit] = useState(false);
  const [rent, setRent] = useState(0);
  const t = (en: string, ar: string) => (isAr ? ar : en);
  const deed = price * (split ? 0.02 : 0.04);
  const totalLow = price + deed + SMALL_FEES.low;
  const totalHigh = price + deed + SMALL_FEES.high;
  const yieldPct = rent > 0 && price > 0 ? ((rent * 12) / price) * 100 : 0;
  const below = price < 400000;

  return (
    <div className="rounded-3xl bg-[#111] p-7 text-white md:p-10">
      <div className="text-xs uppercase tracking-[2px] text-white/55">{t("Cost estimator", "أداة تقدير التكاليف")}</div>
      <h3 className={`mt-3 text-3xl ${serif}`}>{t("What will it cost in total?", "كم ستكون التكلفة الإجمالية؟")}</h3>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <label className="block">
            <span className="text-sm text-white/70">{t("Property value (USD)", "قيمة العقار (بالدولار)")}</span>
            <input
              type="number"
              min={0}
              step={10000}
              value={price || ""}
              onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
              className="mt-2 h-12 w-full rounded-xl border border-white/20 bg-white/5 px-4 text-lg outline-none focus:border-white/60"
              dir="ltr"
            />
            <input
              type="range"
              min={400000}
              max={2000000}
              step={10000}
              value={Math.min(Math.max(price, 400000), 2000000)}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="mt-3 w-full accent-[hsl(var(--burgundy))]"
              aria-label={t("Property value", "قيمة العقار")}
            />
            {below && <span className="mt-2 block text-sm text-[#f2a9a9]">{t("Below the USD 400,000 minimum.", "أقل من الحد الأدنى البالغ 400,000 دولار.")}</span>}
          </label>
          <div>
            <span className="text-sm text-white/70">{t("Title deed fee", "رسوم الطابو")}</span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                [false, t("I pay all 4%", "أدفع 4% كاملة")],
                [true, t("Split 2% / 2%", "مقسّمة 2% / 2%")],
              ].map(([v, label]) => (
                <button
                  key={String(v)}
                  type="button"
                  onClick={() => setSplit(v as boolean)}
                  className={`h-11 rounded-xl border text-sm transition-colors ${split === v ? "border-white bg-white text-black" : "border-white/20 hover:border-white/50"}`}
                >
                  {label as string}
                </button>
              ))}
            </div>
          </div>
          <label className="block">
            <span className="text-sm text-white/70">{t("Expected monthly rent (USD, optional)", "الإيجار الشهري المتوقع (بالدولار، اختياري)")}</span>
            <input
              type="number"
              min={0}
              step={100}
              value={rent || ""}
              placeholder="0"
              onChange={(e) => setRent(Math.max(0, Number(e.target.value)))}
              className="mt-2 h-12 w-full rounded-xl border border-white/20 bg-white/5 px-4 text-lg outline-none focus:border-white/60"
              dir="ltr"
            />
          </label>
        </div>
        <dl className="space-y-4 rounded-2xl bg-white/[0.06] p-6 text-[15px]" dir="ltr">
          <div className="flex justify-between gap-4">
            <dt className="text-white/70">{t("Property", "العقار")}</dt>
            <dd>{fmtUsd(price)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-white/70">{t(`Title deed fee (${split ? "2" : "4"}%)`, `رسوم الطابو (${split ? "2" : "4"}%)`)}</dt>
            <dd>{fmtUsd(deed)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-white/70">{t("Valuation, translations, notary, insurance", "التقييم والترجمة وكاتب العدل والتأمين")}</dt>
            <dd className="shrink-0">
              {fmtUsd(SMALL_FEES.low)}–{fmtUsd(SMALL_FEES.high)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-white/15 pt-4">
            <dt className="text-white/70">{t("Estimated total", "الإجمالي التقديري")}</dt>
            <dd className={`text-2xl ${serif}`}>
              {fmtUsd(totalLow)}–{fmtUsd(totalHigh)}
            </dd>
          </div>
          {yieldPct > 0 && (
            <div className="flex justify-between gap-4 border-t border-white/15 pt-4">
              <dt className="text-white/70">{t("Gross rental yield", "العائد الإيجاري الإجمالي")}</dt>
              <dd>{yieldPct.toFixed(1)}%</dd>
            </div>
          )}
          <p className="pt-2 text-xs leading-[1.6] text-white/50" dir={isAr ? "rtl" : "ltr"}>
            {t(
              "Estimate only. Not included: VAT on new property where it applies, legal fees, residence permit fees and any agency commission. We give you a full written breakdown for your case.",
              "تقدير فقط، ولا يشمل: ضريبة القيمة المضافة على العقار الجديد عند تطبيقها، وأتعاب المحاماة، ورسوم تصاريح الإقامة، وأي عمولة وساطة. نقدم لك تفصيلاً كتابياً كاملاً لحالتك.",
            )}
          </p>
        </dl>
      </div>
    </div>
  );
};

const TurkishCitizenship = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const l = (x: L) => (isAr ? x.ar : x.en);
  const serif = isAr ? "font-arabic" : "font-serif";
  const tag = "mb-4 text-xs font-medium uppercase tracking-[1.8px] text-muted-foreground";
  const h2 = `text-3xl md:text-[44px] leading-[1.1] tracking-[-1.2px] text-foreground ${serif}`;
  const section = "scroll-mt-28 px-6 py-20 md:py-28";
  const consultHref = whatsappLink(l(C.whatsappMsg));

  // Swap the site header for the section bar once the hero is out of view,
  // and highlight the section being read.
  const heroRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [active, setActive] = useState(NAV[0].id);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: "-80px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Keep the active link visible in the bar on narrow screens.
  useEffect(() => {
    barRef.current?.querySelector(`[data-id="${active}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q.en, acceptedAnswer: { "@type": "Answer", text: f.a.en } })),
    }),
    [],
  );

  return (
    <div className={`min-h-screen bg-background ${isAr ? "font-arabic" : ""}`} dir={isAr ? "rtl" : "ltr"}>
      <SEOHead
        title="Turkish Citizenship by Real Estate Investment (2026 Guide)"
        description="Turkish citizenship by real estate investment in 2026: the USD 400,000 requirement, eligibility, which properties qualify, the process, full costs, risks and how to protect your investment."
        path="/turkish-citizenship"
        breadcrumbs={[{ name: "Turkish citizenship", path: "/turkish-citizenship" }]}
        jsonLd={jsonLd}
      />

      {/* The site header shows over the hero; past it, the section bar takes its place. */}
      <div className={`transition-opacity duration-300 ${pastHero ? "pointer-events-none invisible opacity-0" : "opacity-100"}`}>
        <Header />
      </div>
      <nav
        aria-label={isAr ? "أقسام الصفحة" : "On this page"}
        className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/90 text-white backdrop-blur-md transition-transform duration-300 ${
          pastHero ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Contact strip: phone, WhatsApp, email and the way back to the main site, always one tap away. */}
        <div className="border-b border-white/10 bg-burgundy">
          <div className="mx-auto flex h-8 max-w-7xl items-center gap-5 px-4 text-[12px] text-white/90 md:px-8" dir="ltr">
            <a href="tel:+905527971000" className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3 w-3" />+90 552 797 10 00
            </a>
            <a href={consultHref} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 hover:text-white sm:inline-flex">
              <MessageCircle className="h-3 w-3" />WhatsApp
            </a>
            <a href="mailto:info@voi-home.com" className="hidden items-center gap-1.5 hover:text-white sm:inline-flex">
              <Mail className="h-3 w-3" />info@voi-home.com
            </a>
            <Link to="/" className="ms-auto inline-flex items-center gap-1.5 hover:text-white">
              <ArrowLeft className="h-3 w-3" />
              {isAr ? "الموقع الرئيسي" : "Main site"}
            </Link>
          </div>
        </div>
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:px-8">
          <Link to="/" className="shrink-0" aria-label="Voi Home">
            <img src={logo} alt="Voi" className="h-7 w-auto brightness-0 invert" />
          </Link>
          <div ref={barRef} className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto md:justify-center">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                data-id={n.id}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                  active === n.id ? "bg-white text-black" : "text-white/70 hover:text-white"
                }`}
              >
                {l(n.label)}
              </a>
            ))}
          </div>
          <a
            href={consultHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-burgundy px-4 text-[13px] font-medium text-white hover:bg-burgundy/85"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{l(C.ctaShort)}</span>
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-[#0d0d0d] text-white">
        <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/10 rtl:bg-gradient-to-l" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-36 md:grid-cols-[1.5fr_1fr] md:pb-24 md:pt-44">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[2px] text-white/70">
              <span className="h-px w-8 bg-white/50" />
              {l(C.eyebrow)} · {l(C.year)}
            </div>
            <h1 className={`text-[40px] leading-[1.04] tracking-[-1.5px] md:text-[60px] md:tracking-[-2px] ${serif}`}>{l(C.title)}</h1>
            <p className="mt-6 max-w-xl text-base leading-[1.7] text-white/80 md:text-lg">{l(C.intro)}</p>
            <dl className="mt-9 grid max-w-xl grid-cols-3 gap-4 border-y border-white/15 py-5">
              {C.stats.map((s) => (
                <div key={s.k.en} className="flex flex-col-reverse">
                  <dt className="mt-1 text-[11px] uppercase tracking-[1.2px] text-white/55">{l(s.k)}</dt>
                  <dd className={`text-2xl md:text-3xl ${serif}`}>{l(s.v)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={consultHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-burgundy px-6 text-[15px] font-medium text-white transition-colors hover:bg-burgundy/85"
              >
                <MessageCircle className="h-4 w-4" />
                {l(C.ctaConsult)}
              </a>
              <a
                href="#costs"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/10"
              >
                {l(C.ctaCosts)}
                <ArrowRight className="h-4 w-4 rotate-90" />
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80" dir="ltr">
              <a href="tel:+905527971000" className="inline-flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4" />+90 552 797 10 00
              </a>
              <a href="mailto:info@voi-home.com" className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4" />info@voi-home.com
              </a>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <PassportMock className="w-56 rotate-[-8deg] lg:w-64" />
          </div>
        </div>
      </section>

      {/* 01 Overview */}
      <section id="overview" className={section}>
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.6fr]">
          <RevealOnScroll>
            <div className={tag}>01 · {isAr ? "نظرة عامة" : "At a glance"}</div>
            <h2 className={h2}>{isAr ? "البرنامج في ست نقاط" : "The programme in six points"}</h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-muted-foreground">
              {isAr
                ? "تمنح تركيا الجنسية للأجانب الذين يستثمرون في العقار وفق شروط محددة. إليك الأساسيات قبل التفاصيل."
                : "Turkey grants citizenship to foreign nationals who invest in property under set conditions. Here are the essentials before the detail."}
            </p>
            <img src={overviewPhoto} alt="" loading="lazy" className="mt-8 hidden aspect-[4/3] w-full rounded-3xl object-cover md:block" />
          </RevealOnScroll>
          <RevealOnScroll delay={80}>
            <dl className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
              {OVERVIEW.map((o) => (
                <div key={o.q.en} className="bg-white p-6">
                  <dt className="text-xs font-medium uppercase tracking-[1.4px] text-burgundy">{l(o.q)}</dt>
                  <dd className="mt-2 text-[15px] leading-[1.65] text-foreground">{l(o.a)}</dd>
                </div>
              ))}
            </dl>
          </RevealOnScroll>
        </div>
      </section>

      {/* 02 Benefits */}
      <section id="benefits" className={`${section} bg-white`}>
        <RevealOnScroll className="mx-auto mb-14 max-w-2xl text-center">
          <div className={tag}>02 · {isAr ? "لماذا الجواز التركي" : "Why a Turkish passport"}</div>
          <h2 className={h2}>{isAr ? "ما الذي تمنحه الجنسية لعائلتك" : "What citizenship gives your family"}</h2>
        </RevealOnScroll>
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, text }, i) => (
            <RevealOnScroll key={i} delay={i * 50} className="rounded-3xl border border-border bg-background p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className={`mb-2 text-xl text-foreground ${serif}`}>{l(title)}</h3>
              <p className="text-[15px] leading-[1.7] text-muted-foreground">{l(text)}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Photo band */}
      <section className="relative h-[52vh] min-h-[340px] overflow-hidden">
        <img src={bridgePhoto} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <p className={`absolute inset-x-0 bottom-10 mx-auto max-w-4xl px-6 text-center text-2xl leading-snug text-white md:text-4xl ${serif}`}>
          {isAr ? "جواز سفر لعائلتك، وعقار في مدينة تصل بين قارتين." : "A passport for your family, and a home in the city between two continents."}
        </p>
      </section>

      {/* 03 Eligibility */}
      <section id="eligibility" className={section}>
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.6fr]">
          <RevealOnScroll className="md:sticky md:top-28 md:self-start">
            <div className={tag}>03 · {isAr ? "الأهلية" : "Eligibility"}</div>
            <h2 className={h2}>{isAr ? "هل يمكنك أنت وعائلتك التقديم؟" : "Can you and your family apply?"}</h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-muted-foreground">
              {isAr
                ? "هذا أول ما نتحقق منه في الاستشارة، قبل اختيار أي عقار."
                : "This is the first thing we check in a consultation, before any property is chosen."}
            </p>
            <img src={rooftopsPhoto} alt="" loading="lazy" className="mt-8 hidden aspect-[4/5] w-full rounded-3xl object-cover md:block" />
          </RevealOnScroll>
          <div className="divide-y divide-border border-y border-border">
            {ELIGIBILITY.map((e, i) => (
              <RevealOnScroll key={i} delay={i * 40} className="grid gap-2 py-7 sm:grid-cols-[180px_1fr] sm:gap-8">
                <h3 className={`text-xl text-foreground ${serif}`}>{l(e.title)}</h3>
                <p className="text-[15px] leading-[1.75] text-muted-foreground">{l(e.text)}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 04 The investment */}
      <section id="investment" className={`${section} bg-white`}>
        <div className="mx-auto max-w-6xl">
          <RevealOnScroll className="max-w-2xl">
            <div className={tag}>04 · {isAr ? "الاستثمار" : "The investment"}</div>
            <h2 className={h2}>{isAr ? "عقار مؤهل، واستراتيجية واضحة" : "A qualifying property, and a clear strategy"}</h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-muted-foreground">
              {isAr
                ? "ليس كل عقار بقيمة 400,000 دولار مؤهلاً، وليس كل عقار مؤهل استثماراً جيداً. نبحث عن الاثنين معاً."
                : "Not every USD 400,000 property qualifies, and not every qualifying property is a good investment. We look for both."}
            </p>
          </RevealOnScroll>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <RevealOnScroll className="rounded-3xl border border-border p-7">
              <h3 className={`mb-5 text-2xl text-foreground ${serif}`}>{isAr ? "ما يتأهل" : "What qualifies"}</h3>
              <ul className="space-y-3.5">
                {QUALIFIES.map((q, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-[1.65]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-burgundy" />
                    {l(q)}
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
            <RevealOnScroll delay={80} className="rounded-3xl border border-border p-7">
              <h3 className={`mb-5 text-2xl text-foreground ${serif}`}>{isAr ? "ما لا يتأهل عادةً" : "What usually doesn't"}</h3>
              <ul className="space-y-3.5">
                {NOT_QUALIFY.map((q, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-[1.65]">
                    <X className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
                    {l(q)}
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {STRATEGY.map(({ icon: Icon, img, title, text }, i) => (
              <RevealOnScroll key={i} delay={i * 60} className="overflow-hidden rounded-3xl bg-background">
                <img src={img} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <div className="p-7">
                <Icon className="mb-4 h-6 w-6 text-burgundy" strokeWidth={1.6} />
                <h3 className={`mb-2 text-xl text-foreground ${serif}`}>{l(title)}</h3>
                <p className="text-[15px] leading-[1.7] text-muted-foreground">{l(text)}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/properties?min_price=400000" className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:underline">
              {isAr ? "تصفح المنازل بقيمة 400,000 دولار فأكثر" : "Browse homes from USD 400,000"}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* 05 Process */}
      <section id="process" className={section}>
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1.4fr_1fr]">
          <div>
            <RevealOnScroll className="mb-12">
              <div className={tag}>05 · {isAr ? "الإجراءات" : "The process"}</div>
              <h2 className={h2}>{isAr ? "ثماني خطوات، من الاستشارة الأولى إلى الجواز" : "Eight steps, from the first conversation to the passport"}</h2>
            </RevealOnScroll>
            <ol>
              {STEPS.map((s, i) => (
                <RevealOnScroll key={i} delay={i * 30}>
                  <li className="relative flex gap-6 pb-9 last:pb-0">
                    {i < STEPS.length - 1 && <span className="absolute start-[19px] top-11 bottom-0 w-px bg-black/15" />}
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/25 bg-background font-serif text-foreground">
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
          </div>
          <RevealOnScroll delay={80} className="md:sticky md:top-28 md:self-start">
            <img src={livingRoomPhoto} alt="" loading="lazy" className="mb-5 aspect-[16/10] w-full rounded-3xl object-cover" />
            <div className="rounded-3xl border border-border bg-white p-7">
              <h3 className={`mb-5 text-2xl text-foreground ${serif}`}>{isAr ? "الوثائق المطلوبة" : "Documents you will need"}</h3>
              <ul className="space-y-3">
                {DOCUMENTS.map((d, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-[1.6]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy" />
                    {l(d)}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-5 text-sm leading-[1.65] text-muted-foreground">
                {isAr
                  ? "المدة: عادة عدة أشهر من الشراء إلى القرار، وأحياناً أطول. لا يمكن لأحد ضمان موعد، والوثائق الجاهزة مبكراً هي أفضل طريقة لتجنب التأخير."
                  : "Timing: usually several months from purchase to decision, sometimes longer. No one can guarantee a date; documents prepared early are the best way to avoid delays."}
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 06 Costs */}
      <section id="costs" className={`${section} bg-white`}>
        <div className="mx-auto max-w-6xl">
          <RevealOnScroll className="max-w-2xl">
            <div className={tag}>06 · {isAr ? "التكاليف" : "Costs and taxes"}</div>
            <h2 className={h2}>{isAr ? "التكلفة الكاملة، دون مفاجآت" : "The full cost, without surprises"}</h2>
          </RevealOnScroll>
          <RevealOnScroll className="mt-12">
            <CostEstimator isAr={isAr} serif={serif} />
          </RevealOnScroll>
          <RevealOnScroll className="mt-10">
            <div className="hidden grid-cols-[1fr_1fr_2fr] gap-4 border-b border-black/20 py-3 text-xs font-medium uppercase tracking-[1.4px] text-muted-foreground sm:grid">
              <span>{isAr ? "البند" : "Item"}</span>
              <span>{isAr ? "المبلغ" : "Amount"}</span>
              <span>{isAr ? "ملاحظات" : "Notes"}</span>
            </div>
            {COST_ROWS.map((r) => (
              <div key={r.item.en} className="grid gap-1 border-b border-border py-4 text-[15px] sm:grid-cols-[1fr_1fr_2fr] sm:gap-4">
                <span className="font-medium text-foreground">{l(r.item)}</span>
                <span className="text-foreground">{l(r.amount)}</span>
                <span className="text-muted-foreground">{l(r.note)}</span>
              </div>
            ))}
            <p className="mt-5 text-sm leading-[1.65] text-muted-foreground">
              {isAr
                ? "خلال التملك: ضريبة عقارية سنوية منخفضة، وضريبة على دخل الإيجار إن أجّرت، ورسوم الصيانة المشتركة. وعند البيع قبل مرور خمس سنوات قد تُفرض ضريبة على الأرباح."
                : "While you own it: a low annual property tax, tax on rental income if you let it, and building fees. Selling within five years may trigger tax on the gain."}{" "}
              <Link to="/blog/property-taxes-and-costs-in-turkey" className="text-burgundy hover:underline">
                {isAr ? "دليل الضرائب والتكاليف" : "Our guide to taxes and costs"}
              </Link>
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* 07 Risks and due diligence */}
      <section id="risks" className={section}>
        <div className="mx-auto max-w-6xl">
          <div className="grid items-end gap-10 md:grid-cols-[1.3fr_1fr]">
          <RevealOnScroll className="max-w-2xl">
            <div className={tag}>07 · {isAr ? "المخاطر والتدقيق" : "Risks and due diligence"}</div>
            <h2 className={h2}>{isAr ? "ما الذي قد يسوء، وكيف نمنعه" : "What can go wrong, and how we prevent it"}</h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-muted-foreground">
              {isAr
                ? "لا يوجد استثمار بلا مخاطر، ومن يقول غير ذلك لا يقول الحقيقة. هذه أكثر المخاطر شيوعاً وكيف نتعامل معها."
                : "No investment is free of risk, and anyone who says otherwise is not being straight with you. These are the common ones, and how we handle each."}
            </p>
          </RevealOnScroll>
          <img src={facadePhoto} alt="" loading="lazy" className="hidden aspect-[4/3] w-full rounded-3xl object-cover grayscale md:block" />
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RISKS.map(({ icon: Icon, risk, answer }, i) => (
              <RevealOnScroll key={i} delay={i * 50} className="rounded-3xl border border-border bg-white p-7">
                <Icon className="mb-5 h-6 w-6 text-foreground" strokeWidth={1.6} />
                <h3 className={`mb-2 text-xl text-foreground ${serif}`}>{l(risk)}</h3>
                <p className="text-[15px] leading-[1.7] text-muted-foreground">{l(answer)}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 08 Why Voi, and after the purchase */}
      <section id="why-voi" className={`${section} bg-black text-white`}>
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1fr_1.3fr]">
          <RevealOnScroll>
            <div className="mb-4 text-xs font-medium uppercase tracking-[1.8px] text-white/55">08 · {isAr ? "لماذا Voi" : "Why Voi"}</div>
            <h2 className={`text-3xl leading-[1.1] tracking-[-1.2px] md:text-[44px] ${serif}`}>
              {isAr ? "مستشار واحد، من الاستشارة الأولى إلى ما بعد الجواز" : "One advisor, from the first conversation to long after the passport"}
            </h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-white/70">
              {isAr
                ? "نختار عدداً قليلاً من المنازل ونعرف كل تفاصيلها. ننسق مع المحامين والمقيّمين والمصارف، ونوضح كل رسم كتابياً قبل أن تلتزم، ونبقى معك بعد الشراء."
                : "We work with a small number of homes and know each one in detail. We coordinate the lawyers, valuers and banks, explain every fee in writing before you commit, and stay with you after the purchase."}
            </p>
            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-black transition-colors hover:bg-white/90"
            >
              <MessageCircle className="h-4 w-4" />
              {l(C.ctaConsult)}
            </a>
          </RevealOnScroll>
          <div>
            <img src={loungePhoto} alt="" loading="lazy" className="mb-8 aspect-[16/9] w-full rounded-3xl object-cover" />
            <div className="mb-6 text-xs font-medium uppercase tracking-[1.8px] text-white/55">{isAr ? "بعد الشراء" : "After the purchase"}</div>
            <div className="grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2">
              {AFTER.map((a, i) => (
                <RevealOnScroll key={i} delay={i * 50} className="bg-black p-7">
                  <h3 className={`mb-2 text-xl ${serif}`}>{l(a.title)}</h3>
                  <p className="text-[15px] leading-[1.7] text-white/65">{l(a.text)}</p>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 09 FAQ */}
      <section id="faq" className={section}>
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.8fr]">
          <RevealOnScroll className="md:sticky md:top-28 md:self-start">
            <div className={tag}>09 · {isAr ? "الأسئلة الشائعة" : "Questions"}</div>
            <h2 className={h2}>{isAr ? "أسئلة يطرحها المستثمرون" : "What investors ask us"}</h2>
            <div className="mt-8 space-y-3">
              <div className="text-xs font-medium uppercase tracking-[1.4px] text-muted-foreground">{isAr ? "اقرأ المزيد" : "Read further"}</div>
              {GUIDES.map((g) => (
                <Link key={g.slug} to={`/blog/${g.slug}`} className="flex items-start gap-2 text-[15px] text-burgundy hover:underline">
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 rtl:rotate-180" />
                  {l(g.label)}
                </Link>
              ))}
            </div>
          </RevealOnScroll>
          <Accordion type="single" collapsible className="rounded-3xl border border-border bg-white px-6">
            {FAQ.map((f, i) => (
              <AccordionItem key={i} value={`q${i}`} className={i === FAQ.length - 1 ? "border-b-0" : ""}>
                <AccordionTrigger className="text-start text-[16px] hover:no-underline">{l(f.q)}</AccordionTrigger>
                <AccordionContent className="text-[15px] leading-[1.7] text-muted-foreground">{l(f.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Private consultation */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-burgundy px-8 py-14 text-center text-white md:px-16 md:py-20">
          <img src={bandPhoto} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity" />
          <div className="relative">
          <div className="text-xs uppercase tracking-[2px] text-white/60">{isAr ? "استشارة خاصة" : "Private consultation"}</div>
          <h2 className={`mx-auto mt-4 max-w-2xl text-3xl leading-[1.12] md:text-[44px] ${serif}`}>
            {isAr ? "الجنسية هي الفرصة، والاستثمار هو الاستراتيجية." : "Citizenship is the opportunity. The investment is the strategy."}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/80">
            {isAr
              ? "أخبرنا عن عائلتك وميزانيتك وأهدافك. سنتحقق من أهليتك، ونقترح العقارات المناسبة، ونقدم لك تفصيلاً كاملاً للتكاليف، دون أي التزام."
              : "Tell us about your family, your budget and your goals. We will check your eligibility, suggest suitable properties and give you a full cost breakdown, with no obligation."}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href={consultHref}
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
              {isAr ? "تواصل معنا" : "Contact us"}
            </Link>
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-xs text-white/55">{l(C.disclaimer)}</p>
          <p className="mx-auto mt-2 max-w-2xl text-[11px] text-white/40">
            <a href={PASSPORT_CREDIT.href} target="_blank" rel="noopener noreferrer" className="hover:text-white/70">
              {PASSPORT_CREDIT.text}
            </a>
          </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TurkishCitizenship;
