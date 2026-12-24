import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { whatsappLink } from "@/lib/whatsapp";
import PassportMock from "@/components/citizenship/PassportMock";
import flagPhoto from "@/assets/photos/citizenship/flag-ortakoy.webp";
import bosphorusPhoto from "@/assets/photos/testimonial-bosphorus.webp";

// Cards that sit between the listings on /properties: citizenship, a short
// enquiry form and calls to action. They come in one, two or three card
// widths and stretch to the height of the row, so they read as part of the
// grid. Properties.tsx decides where each one goes (PROMO_SLOTS).

type Lang = "en" | "ar" | "ru";

const COPY = {
  en: {
    citKicker: "Citizenship by investment",
    citTitle: "A $400,000 home can come with a Turkish passport.",
    citBody: "For you, your spouse and your children under 18.",
    citCta: "How it works",
    formKicker: "Can't see the right one?",
    formTitle: "Tell us what you're looking for.",
    formBody: "Many of our homes are never listed. Leave your details and an advisor will send you a shortlist within a day.",
    name: "Name",
    email: "Email",
    phone: "Phone or WhatsApp",
    budget: "Budget",
    budgets: ["Under $250,000", "$250,000 – $400,000", "$400,000 – $1M", "Over $1M"],
    citizenshipToo: "I'm also interested in citizenship",
    send: "Send me a shortlist",
    sending: "Sending…",
    sent: "Thank you. An advisor will be in touch within a day.",
    error: "Something went wrong. Please try again or message us on WhatsApp.",
    privacy: "We only use your details to reply to you.",
    wideKicker: "Speak with an advisor",
    wideTitle: "Buying in Istanbul from abroad? We handle it end to end.",
    wideBody: "Viewings by video, the title deed checks, the bank, the notary and the citizenship file, with one person looking after you throughout.",
    whatsapp: "Message us on WhatsApp",
    consult: "Book a free consultation",
    smallKicker: "Turkish citizenship",
    smallTitle: "Every step, from the first home to the passport.",
    smallCta: "Read the guide",
  },
  ar: {
    citKicker: "الجنسية عن طريق الاستثمار",
    citTitle: "منزل بقيمة 400,000 دولار قد يمنحك جوازاً تركياً.",
    citBody: "لك ولزوجك ولأبنائك دون الثامنة عشرة.",
    citCta: "كيف تعمل",
    formKicker: "لم تجد ما يناسبك؟",
    formTitle: "أخبرنا بما تبحث عنه.",
    formBody: "كثير من منازلنا لا تُعرض على الموقع. اترك بياناتك وسيرسل لك أحد مستشارينا قائمة مختارة خلال يوم.",
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "الهاتف أو واتساب",
    budget: "الميزانية",
    budgets: ["أقل من 250,000 دولار", "250,000 – 400,000 دولار", "400,000 دولار – مليون", "أكثر من مليون دولار"],
    citizenshipToo: "أهتم أيضاً بالجنسية",
    send: "أرسلوا لي قائمة مختارة",
    sending: "جارٍ الإرسال…",
    sent: "شكراً لك. سيتواصل معك أحد مستشارينا خلال يوم.",
    error: "حدث خطأ. حاول مرة أخرى أو راسلنا على واتساب.",
    privacy: "نستخدم بياناتك للرد عليك فقط.",
    wideKicker: "تحدّث إلى مستشار",
    wideTitle: "تشتري في إسطنبول من الخارج؟ نتولى كل شيء من البداية إلى النهاية.",
    wideBody: "معاينات بالفيديو، وفحص سند الملكية، والبنك، والكاتب العدل، وملف الجنسية، مع شخص واحد يرافقك طوال الطريق.",
    whatsapp: "راسلنا على واتساب",
    consult: "احجز استشارة مجانية",
    smallKicker: "الجنسية التركية",
    smallTitle: "كل خطوة، من أول منزل حتى الجواز.",
    smallCta: "اقرأ الدليل",
  },
  ru: {
    citKicker: "Гражданство за инвестиции",
    citTitle: "Дом за $400 000 может дать турецкий паспорт.",
    citBody: "Вам, супругу и детям до 18 лет.",
    citCta: "Как это работает",
    formKicker: "Не нашли подходящее?",
    formTitle: "Расскажите, что вы ищете.",
    formBody: "Многие наши объекты не публикуются. Оставьте контакты, и консультант пришлёт подборку в течение дня.",
    name: "Имя",
    email: "Email",
    phone: "Телефон или WhatsApp",
    budget: "Бюджет",
    budgets: ["До $250 000", "$250 000 – $400 000", "$400 000 – $1 млн", "Более $1 млн"],
    citizenshipToo: "Меня также интересует гражданство",
    send: "Прислать подборку",
    sending: "Отправка…",
    sent: "Спасибо. Консультант свяжется с вами в течение дня.",
    error: "Что-то пошло не так. Попробуйте ещё раз или напишите нам в WhatsApp.",
    privacy: "Мы используем ваши данные только для ответа.",
    wideKicker: "Поговорите с консультантом",
    wideTitle: "Покупаете в Стамбуле из-за рубежа? Мы ведём сделку от начала до конца.",
    wideBody: "Видеопросмотры, проверка тапу, банк, нотариус и документы на гражданство, и один человек рядом с вами на всём пути.",
    whatsapp: "Написать в WhatsApp",
    consult: "Бесплатная консультация",
    smallKicker: "Гражданство Турции",
    smallTitle: "Каждый шаг, от первого дома до паспорта.",
    smallCta: "Читать гид",
  },
};

const useCopy = () => {
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language === "ar" ? "ar" : i18n.language === "ru" ? "ru" : "en";
  return { c: COPY[lang], isAr: lang === "ar", serif: lang === "ar" ? "font-arabic" : "font-serif" };
};

const shell = "relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl";

/** One card wide: the passport, the $400,000 threshold, a link to the guide. */
export const CitizenshipCard = () => {
  const { c, serif } = useCopy();
  return (
    <Link to="/turkish-citizenship" className={`group ${shell} bg-burgundy p-7 text-white transition-shadow hover:shadow-2xl`}>
      <div className="text-[11px] font-medium uppercase tracking-[1.6px] text-white/70">{c.citKicker}</div>
      <div className="flex flex-1 items-center justify-center py-6">
        <PassportMock className="w-[44%] max-w-[150px] rotate-[-7deg] transition-transform duration-500 group-hover:rotate-0" />
      </div>
      <h3 className={`text-[26px] leading-[1.15] ${serif}`}>{c.citTitle}</h3>
      <p className="mt-2 text-sm text-white/75">{c.citBody}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
        {c.citCta}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
      </span>
    </Link>
  );
};

/** One card wide, photo-led: the citizenship guide. */
export const CitizenshipPhotoCard = () => {
  const { c, serif } = useCopy();
  return (
    <Link to="/turkish-citizenship" className={`group ${shell} justify-end bg-black p-7 text-white`}>
      <img src={flagPhoto} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.04]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
      <div className="relative">
        <div className="text-[11px] font-medium uppercase tracking-[1.6px] text-white/75">{c.smallKicker}</div>
        <h3 className={`mt-2 text-[26px] leading-[1.15] ${serif}`}>{c.smallTitle}</h3>
        <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-black">
          {c.smallCta}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </span>
      </div>
    </Link>
  );
};

/** Two cards wide: a short enquiry form, saved to Contact submissions in the dashboard. */
export const EnquiryFormCard = () => {
  const { c, serif } = useCopy();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", budget: "", citizenship: false });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    const message = [
      "Enquiry from the Properties page: please send a shortlist.",
      form.budget && `Budget: ${form.budget}`,
      form.citizenship && "Also interested in Turkish citizenship.",
    ]
      .filter(Boolean)
      .join("\n");
    const { error } = await supabase.from("contact_submissions").insert({
      name: form.name.trim().slice(0, 200),
      email: form.email.trim().slice(0, 200),
      phone: form.phone.trim().slice(0, 60) || null,
      message,
    });
    if (error) return setState("error");
    setState("sent");
    (window as unknown as { dataLayer?: object[] }).dataLayer?.push({ event: "generate_lead", form_location: "properties_grid" });
  };

  const input =
    "h-12 w-full rounded-xl border border-foreground/15 bg-white px-4 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-burgundy";

  return (
    <div className={`${shell} grid gap-8 bg-[#EFE6E1] p-7 md:grid-cols-[1fr_1.15fr] md:p-9`}>
      <div className="flex flex-col">
        <div className="text-[11px] font-medium uppercase tracking-[1.6px] text-burgundy">{c.formKicker}</div>
        <h3 className={`mt-3 text-[32px] leading-[1.08] text-foreground md:text-[38px] ${serif}`}>{c.formTitle}</h3>
        <p className="mt-4 text-[15px] leading-[1.6] text-muted-foreground">{c.formBody}</p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto hidden items-center gap-2 pt-6 text-sm font-medium text-foreground hover:text-burgundy md:inline-flex"
        >
          <MessageCircle className="h-4 w-4" />
          {c.whatsapp}
        </a>
      </div>
      {state === "sent" ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-white p-8 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-burgundy text-white">
            <Check className="h-5 w-5" />
          </span>
          <p className={`text-xl leading-snug ${serif}`}>{c.sent}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3">
          <input required maxLength={200} value={form.name} onChange={set("name")} placeholder={c.name} aria-label={c.name} className={input} />
          <input required type="email" maxLength={200} value={form.email} onChange={set("email")} placeholder={c.email} aria-label={c.email} className={input} />
          <input type="tel" maxLength={60} value={form.phone} onChange={set("phone")} placeholder={c.phone} aria-label={c.phone} className={input} />
          <select value={form.budget} onChange={set("budget")} aria-label={c.budget} className={`${input} ${form.budget ? "" : "text-muted-foreground"}`}>
            <option value="">{c.budget}</option>
            {c.budgets.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-foreground/80">
            <input type="checkbox" checked={form.citizenship} onChange={set("citizenship")} className="h-4 w-4 accent-burgundy" />
            {c.citizenshipToo}
          </label>
          <button
            type="submit"
            disabled={state === "sending"}
            className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-burgundy px-6 text-[15px] font-medium text-white transition-colors hover:bg-burgundy/90 disabled:opacity-60"
          >
            {state === "sending" ? c.sending : c.send}
            {state !== "sending" && <ArrowRight className="h-4 w-4 rtl:rotate-180" />}
          </button>
          <p className={`text-xs ${state === "error" ? "text-red-700" : "text-muted-foreground"}`}>{state === "error" ? c.error : c.privacy}</p>
        </form>
      )}
    </div>
  );
};

/** Three cards wide: photo plus the advisor pitch, WhatsApp and consultation buttons. */
export const AdvisorWideCard = () => {
  const { c, serif } = useCopy();
  return (
    <div className={`${shell} min-h-[380px] justify-end bg-black text-white md:justify-center`}>
      <img src={bosphorusPhoto} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-75" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 md:bg-gradient-to-r rtl:md:bg-gradient-to-l md:from-black/85 md:via-black/50 md:to-transparent" />
      <div className="relative max-w-xl p-7 md:p-12">
        <div className="text-[11px] font-medium uppercase tracking-[1.6px] text-white/75">{c.wideKicker}</div>
        <h3 className={`mt-3 text-[32px] leading-[1.08] md:text-[44px] ${serif}`}>{c.wideTitle}</h3>
        <p className="mt-4 text-[15px] leading-[1.6] text-white/80">{c.wideBody}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-black transition-colors hover:bg-white/90"
          >
            <MessageCircle className="h-4 w-4" />
            {c.whatsapp}
          </a>
          <Link
            to="/contact"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-[15px] transition-colors hover:bg-white hover:text-black"
          >
            {c.consult}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </div>
  );
};
