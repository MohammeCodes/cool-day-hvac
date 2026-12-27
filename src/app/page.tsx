"use client";

import RfqForm from "../components/RfqForm";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Sun, Moon, Globe, ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";

const content = {
  en: {
    nav: {
      home: "Home",
      products: "Products",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      rfq: "Request Quote",
    },
    hero: {
      badge: "Addis Ababa • Corporate & VIP Bulk Supply",
      titleStart: "Industrial",
      titleHighlight: "HVAC",
      titleEnd: "& Cold Room Solutions",
      subtitle:
        "Premier importer of cold rooms, commercial ACs, compressors (Bitzer, Danfoss, Copeland), and refrigerant gases for Ethiopia’s leading organizations.",
      ctaPrimary: "Request a Quote",
      ctaSecondary: "Explore Products",
      archLabel: "Cold Room Showcase",
      archTitle: "Condensing Unit & Evaporator",
      archDesc: "Scroll-based exploded view animation coming next with your HD product photos.",
    },
    brandsTitle: "Global Brands We Supply",
    categoriesTitle: "Our Product Portfolio",
    categories: [
      { name: "Cold Rooms", desc: "Walk-in chillers & freezers (3×2m up to 10×6×3m)" },
      { name: "Condensing Units", desc: "Bitzer, Copeland & Danfoss systems" },
      { name: "Commercial ACs", desc: "Split, ducted & VRF air conditioners" },
      { name: "Compressors & Gases", desc: "Embraco, Tecumseh, R407C & Suniso oil" },
      { name: "Copper & Tools", desc: "Maksal/Westron pipes & Value HVAC tools" },
      { name: "Control & Spare Parts", desc: "Evaporators, AKO controllers & fans" },
    ],
    industriesTitle: "Industries We Serve",
    industries: [
      "Water & Beverage Factories",
      "5-Star Hotels & Lounges",
      "Banks & Corporate Offices",
      "Telecom & Data Centers",
      "Dairy & Food Processing",
      "Large Restaurants",
    ],
    footer: {
      address: "Bulgaria, Dimple Building, 1st Floor, Addis Ababa",
      phone: "+251 911 287 470 / +251 911 205 702 (Cold Room)",
      email: "cooldayhvac@gmail.com",
      rights: "© 2026 Cool Day HVAC Technology PLC. All rights reserved.",
    },
  },
  am: {
    nav: {
      home: "መነሻ",
      products: "ምርቶች",
      projects: "ፕሮጀክቶች",
      about: "ስለ እኛ",
      contact: "አድራሻ",
      rfq: "ዋጋ ይጠይቁ",
    },
    hero: {
      badge: "አዲስ አበባ • ለድርጅቶች እና VIP ደንበኞች",
      titleStart: "የኢንዱስትሪ",
      titleHighlight: "HVAC",
      titleEnd: "እና የኮልድ ሩም መፍትሄዎች",
      subtitle:
        "በአዲስ አበባ ለታላላቅ ድርጅቶች የኮልድ ሩም፣ የንግድ ኤሲ፣ ኮምፕሬሰሮች (Bitzer, Danfoss, Copeland) እና የማቀዝቀዣ ጋዞች ቀዳሚ አስመጪ።",
      ctaPrimary: "ዋጋ ይጠይቁ",
      ctaSecondary: "ምርቶችን ይመልከቱ",
      archLabel: "የኮልድ ሩም ማሳያ",
      archTitle: "Condensing Unit & Evaporator",
      archDesc: "የእርስዎ HD ምርት ፎቶዎች ሲገቡ የScroll አኒሜሽን እዚህ ይጨመራል።",
    },
    brandsTitle: "የምናስመጣቸው ዓለም አቀፍ ብራንዶች",
    categoriesTitle: "የምርት ዘርፎቻችን",
    categories: [
      { name: "ኮልድ ሩም (Cold Rooms)", desc: "ከ3×2ሜ እስከ 10×6×3ሜ ማቀዝቀዣ ክፍሎች" },
      { name: "Condensing Units", desc: "Bitzer, Copeland እና Danfoss ሲስተሞች" },
      { name: "የንግድ ኤሲ (Commercial ACs)", desc: "Split, Ducted እና VRF አየር ማቀዝቀዣዎች" },
      { name: "ኮምፕሬሰሮች እና ጋዞች", desc: "Embraco, Tecumseh, R407C እና Suniso ዘይት" },
      { name: "የኮፐር ቱቦዎች እና መሳሪያዎች", desc: "Maksal/Westron ቱቦዎች እና Value መሳሪያዎች" },
      { name: "መቆጣጠሪያዎች እና መለዋወጫዎች", desc: "Evaporators, AKO እና ፋኖች" },
    ],
    industriesTitle: "የምናገለግላቸው ዘርፎች",
    industries: [
      "የውሃና መጠጥ ፋብሪካዎች",
      "ባለ 5 ኮከብ ሆቴሎችና ላውንጆች",
      "ባንኮችና ትላልቅ ቢሮዎች",
      "ቴሌኮምና ዳታ ሴንተሮች",
      "የወተትና ምግብ ማቀነባበሪያዎች",
      "ትላልቅ ሬስቶራንቶች",
    ],
    footer: {
      address: "ቡልጋሪያ፣ ዲምፕል ህንፃ፣ 1ኛ ፎቅ፣ አዲስ አበባ",
      phone: "+251 998 933 110 / +251 911 205 702 (ኮልድ ሩም)",
      email: "cooldayethiopia@gmail.com",
      rights: "© 2026 ኩል ዴይ ኤችቫክ ቴክኖሎጂ። መብቱ በህግ የተጠበቀ ነው።",
    },
  },
};

const brands = [
  "Bitzer", "Danfoss", "Copeland", "Embraco", "Tecumseh", "Huayi", "Donper", "Value", "Suniso", "AKO", "Season", "RoyalCool",
];

export default function Home() {
  const [lang, setLang] = useState<"en" | "am">("en");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const t = content[lang];

  return (
    <main className={`min-h-screen transition-colors duration-300 ${dark ? "bg-[#121212] text-[#F4F4F4]" : "bg-white text-[#171717]"}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 border-b backdrop-blur-md ${dark ? "bg-[#121212]/90 border-neutral-800" : "bg-white/90 border-neutral-200"}`}>
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <Link href="/" className="text-xl md:text-2xl font-bold tracking-wider text-[#A51212]">
            COOL DAY <span className={`text-xs font-medium tracking-widest ${dark ? "text-neutral-400" : "text-neutral-500"}`}>HVAC </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-[#C8161D] transition">{t.nav.home}</a>
            <a href="#products" className="hover:text-[#C8161D] transition">{t.nav.products}</a>
            <a href="#industries" className="hover:text-[#C8161D] transition">{t.nav.projects}</a>
            <a href="#contact" className="hover:text-[#C8161D] transition">{t.nav.contact}</a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === "en" ? "am" : "en")}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                dark ? "border-neutral-700 hover:bg-neutral-800" : "border-neutral-300 hover:bg-neutral-100"
              }`}
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#C8161D]" />
              {lang === "en" ? "አማ" : "EN"}
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDark(!dark)}
              className={`rounded-full border p-2 transition ${
                dark ? "border-neutral-700 hover:bg-neutral-800" : "border-neutral-300 hover:bg-neutral-100"
              }`}
              title="Toggle Theme"
            >
              {dark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-[#A51212]" />}
            </button>

            <a
              href="#rfq"
              className="hidden sm:inline-block rounded-full bg-[#C8161D] px-5 py-2 text-sm font-medium text-white hover:bg-[#A51212] transition"
            >
              {t.nav.rfq}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden px-6 py-16 md:py-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold text-[#A51212] uppercase tracking-wide ${dark ? "bg-neutral-900 border border-neutral-800" : "bg-[#F4F4F4]"}`}>
            {t.hero.badge}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            {t.hero.titleStart} <span className="text-[#C8161D]">{t.hero.titleHighlight}</span> {t.hero.titleEnd}
          </h1>
          <p className={`text-base md:text-lg max-w-lg ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
            {t.hero.subtitle}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#rfq"
              className="inline-flex items-center gap-2 rounded-full bg-[#A51212] px-7 py-3.5 text-white font-medium hover:bg-[#C8161D] transition"
            >
              {t.hero.ctaPrimary} <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#products"
              className="rounded-full border border-[#A51212] px-7 py-3.5 text-[#A51212] dark:text-[#e52e35] font-medium hover:bg-[#A51212]/10 transition"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Red Arch Showcase */}
        <div className="relative flex justify-center">
          <div className="w-full max-w-md h-80 md:h-96 rounded-t-full bg-[#A51212] p-8 flex flex-col justify-end text-white shadow-2xl border-4 border-white/10">
            <p className="text-xs uppercase tracking-widest opacity-80">{t.hero.archLabel}</p>
            <h2 className="text-2xl font-bold mt-1">{t.hero.archTitle}</h2>
            <p className="text-sm opacity-90 mt-2">{t.hero.archDesc}</p>
          </div>
        </div>
      </section>

      {/* Brand Logos Strip */}
      <section className={`py-10 border-y ${dark ? "bg-[#1a1a1a] border-neutral-800" : "bg-[#F4F4F4] border-neutral-200"}`}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-[#A51212] mb-6">
            {t.brandsTitle}
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {brands.map((brand) => (
              <span
                key={brand}
                className={`text-sm md:text-base font-bold tracking-wide opacity-75 hover:opacity-100 hover:text-[#C8161D] transition cursor-default ${dark ? "text-neutral-200" : "text-neutral-700"}`}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section id="products" className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full bg-[#A51212] px-4 py-1 text-xs font-semibold text-white uppercase tracking-wider">
            Cool Day Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">{t.categoriesTitle}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.categories.map((cat) => (
            <div
              key={cat.name}
              className={`rounded-2xl p-6 border transition hover:shadow-lg hover:-translate-y-1 ${
                dark ? "bg-[#1e1e1e] border-neutral-800" : "bg-white border-neutral-200"
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-[#A51212]/10 flex items-center justify-center text-[#A51212] font-bold mb-4">
                ●
              </div>
              <h3 className="text-lg font-bold">{cat.name}</h3>
              <p className={`text-sm mt-2 ${dark ? "text-neutral-400" : "text-neutral-600"}`}>{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industries Served */}
      <section id="industries" className={`py-16 ${dark ? "bg-[#1a1a1a]" : "bg-[#F4F4F4]"}`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">{t.industriesTitle}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {t.industries.map((ind) => (
              <span
                key={ind}
                className={`rounded-full px-5 py-2.5 text-sm font-medium border ${
                  dark ? "bg-[#121212] border-neutral-700" : "bg-white border-neutral-200 shadow-sm"
                }`}
              >
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Request for Quotation (RFQ) Form */}
      <RfqForm lang={lang} dark={dark} />

      {/* Contact / Footer */}
      <footer id="contact" className="bg-[#A51212] text-white pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 pb-10 border-b border-white/20">
          <div>
            <h3 className="text-2xl font-bold tracking-wider">COOL DAY HVAC TECHNOLOGY</h3>
            <p className="text-sm text-white/80 mt-3 max-w-md">
              {lang === "en"
                ? "Sister company of Cool Day Refrigeration and Electric Material Importer. Managed by Mr. Awol Jemal Hussein."
                : "የኩል ዴይ ሪፍሪጅሬሽን እና ኤሌክትሪክ ማቴሪያል አስመጪ እህት ድርጅት። በአቶ አወል ጀማል ሁሴን የሚመራ።"}
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-3"><MapPin className="w-4 h-4 shrink-0" /> {t.footer.address}</p>
            <p className="flex items-center gap-3"><Phone className="w-4 h-4 shrink-0" /> {t.footer.phone}</p>
            <p className="flex items-center gap-3"><Mail className="w-4 h-4 shrink-0" /> {t.footer.email}</p>
          </div>
        </div>
        <p className="text-center text-xs text-white/70 mt-6">{t.footer.rights}</p>
      </footer>
    </main>
  );
}
