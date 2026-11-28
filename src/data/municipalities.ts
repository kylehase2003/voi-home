import sisli from "@/assets/photos/districts/sisli.webp";
import uskudar from "@/assets/photos/districts/uskudar.webp";
import beykoz from "@/assets/photos/districts/beykoz.webp";
import sariyer from "@/assets/photos/districts/sariyer.webp";
import beyoglu from "@/assets/photos/districts/beyoglu.webp";
import kadikoy from "@/assets/photos/districts/kadikoy.webp";
import besiktas from "@/assets/photos/districts/besiktas.webp";
import fatih from "@/assets/photos/districts/fatih.webp";
import atasehir from "@/assets/photos/districts/atasehir.webp";

// Municipality cards for the homepage photo strip. Each card links to
// /blog/<blogSlug>, so a published blog post with that exact slug must exist
// in the dashboard for the link to resolve. Photos (Unsplash) are chosen to
// show each district itself: İstiklal for Beyoğlu, Anadoluhisarı for Beykoz,
// Bebek for Beşiktaş and so on.
export interface Municipality {
  blogSlug: string;
  image: string;
  name: { en: string; ar: string; ru: string };
}

export const MUNICIPALITIES: Municipality[] = [
  { blogSlug: "besiktas", image: besiktas, name: { en: "Beşiktaş", ar: "بشكتاش", ru: "Бешикташ" } },
  { blogSlug: "sariyer", image: sariyer, name: { en: "Sarıyer", ar: "صاريير", ru: "Сарыер" } },
  { blogSlug: "beyoglu", image: beyoglu, name: { en: "Beyoğlu", ar: "بيوغلو", ru: "Бейоглу" } },
  { blogSlug: "sisli", image: sisli, name: { en: "Şişli", ar: "شيشلي", ru: "Шишли" } },
  { blogSlug: "fatih", image: fatih, name: { en: "Fatih", ar: "الفاتح", ru: "Фатих" } },
  { blogSlug: "uskudar", image: uskudar, name: { en: "Üsküdar", ar: "أوسكودار", ru: "Ускюдар" } },
  { blogSlug: "kadikoy", image: kadikoy, name: { en: "Kadıköy", ar: "قاضي كوي", ru: "Кадыкёй" } },
  { blogSlug: "beykoz", image: beykoz, name: { en: "Beykoz", ar: "بيكوز", ru: "Бейкоз" } },
  { blogSlug: "atasehir", image: atasehir, name: { en: "Ataşehir", ar: "أتاشهير", ru: "Аташехир" } },
];
