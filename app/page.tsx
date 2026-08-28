"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PenTool,
  Wand2,
  ArrowRight,
  Plus,
  Minus,
  Menu,
  X,
  Star,
  ShieldCheck,
  Sparkles,
  MapPin,
  Calendar,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type CraftKey = "tattoo" | "pmu";

// LOGO COMPONENT — Минималистичный векторный знак (M.M.Art)
function BrandLogo({ accent }: { accent: string }) {
  return (
    <a href="#" className="flex items-center gap-2.5 group">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs text-[#F2F0EA] transition-colors duration-300 shadow-sm"
        style={{ backgroundColor: accent }}
      >
        MM
      </div>
      <div className="flex flex-col">
        <span className="font-display font-bold text-sm tracking-tight leading-none text-[#201E1C]">
          M.M.ART
        </span>
        <span className="font-mono text-[9px] text-[#201E1C]/50 tracking-widest uppercase">
          Studio Plewiska
        </span>
      </div>
    </a>
  );
}

const CRAFTS: Record<
  CraftKey,
  {
    label: string;
    icon: typeof PenTool;
    accent: string;
    heroSub: string;
    cta: string;
    process: [string, string][];
    pricing: { name: string; price: string; note: string }[];
  }
> = {
  tattoo: {
    label: "Tatuaż",
    icon: PenTool,
    accent: "#18181B", // Премиальный глубокий темный
    heroSub:
      "Od pierwszego szkicu po gotowy wzór na skórze — autorskie projekty, cover-up i precyzja.",
    cta: "Zarezerwuj termin na Booksy",
    pricing: [
      {
        name: "Drobny tatuaż (do 5 cm)",
        price: "od 250 PLN",
        note: "Napisy, symbole, micro-realizm",
      },
      {
        name: "Średni tatuaż (10-15 cm)",
        price: "od 500 PLN",
        note: "Jednoelementowy проект",
      },
      {
        name: "Sesja całodniowa",
        price: "1200 - 1600 PLN",
        note: "Duże kompozycje, rękawy, plecy",
      },
    ],
    process: [
      [
        "Konsultacja",
        "Rozmowa o motywie, miejscu, rozmiarze i Twoich oczekiwaniach.",
      ],
      [
        "Projekt",
        "Przygotowanie indywidualnego wzoru, ewentualne poprawki przed sesją.",
      ],
      [
        "Sesja",
        "Wykonanie tatuażu w sterylnych warunkach z użyciem markowych igieł.",
      ],
      [
        "Pielęgnacja",
        "Dedykowany opatrunek i instrukcja gojenia krok po kroku.",
      ],
    ],
  },
  pmu: {
    label: "PMU",
    icon: Wand2,
    accent: "#8C6A5D", // Тёплый элитный нюд
    heroSub:
      "Brwi, usta, kreska — naturalny efekt bez przerysowania i zmiany koloru z czasem.",
    cta: "Sprawdź wolne terminy PMU",
    pricing: [
      {
        name: "Makijaż Permanentny Brwi",
        price: "800 PLN",
        note: "Powder / Ombre / Microblading",
      },
      {
        name: "Makijaż Permanentny Ust",
        price: "850 PLN",
        note: "Awarela / Contour / Full Lip",
      },
      {
        name: "Kreska Zagęszczająca Rzęsy",
        price: "500 PLN",
        note: "Subtelne podkreślenie oka",
      },
    ],
    process: [
      [
        "Konsultacja i rysunek",
        "Geometria twarzy i dobór odcienia pigmentu REACH.",
      ],
      [
        "Zabieg",
        "Precyzyjna pigmentacja z użyciem znieczulenia powierzchniowego.",
      ],
      [
        "Gojenie",
        "Naturalny proces regeneracji (3-5 dni) bez wyłączenia z codzienności.",
      ],
      [
        "Dopigmentowanie",
        "Wizyta korekcyjna do 8 tygodni domykająca ostateczny efekt.",
      ],
    ],
  },
};

const BENTO_TATTOOS = [
  {
    id: "01",
    title: "Blackwork Backpiece",
    tag: "Large Scale",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: "02",
    title: "Micro-realism Pet",
    tag: "Fine Line",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: "03",
    title: "Graphic Lettering",
    tag: "Custom Font",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: "04",
    title: "Floral Sleeve Element",
    tag: "Botanical",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    id: "05",
    title: "Cyber-Organic Coverup",
    tag: "Cover-Up",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: "06",
    title: "Minimal Ornament",
    tag: "Geometry",
    span: "md:col-span-1 md:row-span-1",
  },
];

const REVIEWS = [
  {
    name: "Anna K.",
    service: "PMU Brwi",
    text: "Brwi wyglądają mega naturalnie! Marcin i zespół то profesjonaliści. Zero bólu i czystość 10/10.",
    rating: 5,
  },
  {
    name: "Piotr W.",
    service: "Tatuaż Rękaw",
    text: "Świetny kontakt przy projekcie. Sam tatuaż wygoił się idealnie. Najlepsze studio pod Poznaniem.",
    rating: 5,
  },
  {
    name: "Katarzyna M.",
    service: "PMU Usta",
    text: "Kolor dobrany idealnie pod moją karnację. Przestałam używać szminek na co dzień!",
    rating: 5,
  },
];

const FAQ_ITEMS = [
  {
    id: "f1",
    tag: "Rezerwacja",
    q: "Jak zapisać się na wizytę?",
    a: "Rezerwacja odbywa się przez Booksy — wybierasz usługę, termin i wpłacasz zadatek online w 2 minuty.",
  },
  {
    id: "f2",
    tag: "Bezpieczeństwo",
    q: "Jak dbacie o higienę i bezpieczeństwo?",
    a: "Stosujemy wyłącznie jednorazowe igły/kartyze, pigmenty zgodne z normami EU REACH oraz medyczną sterylizację stanowiska.",
  },
  {
    id: "f3",
    tag: "Tatuaż",
    q: "Czy tatuaż boli?",
    a: "Odczucia zależą od miejsca na ciele. Na miejscu stosujemy profesjonalne preparaty łagodzące dyskomfort.",
  },
  {
    id: "f4",
    tag: "PMU",
    q: "Ile utrzymuje się makijaż permanentny?",
    a: "Zwykle od 1.5 do 3 lat. Po tym czasie zalecamy odświeżenie koloru.",
  },
];

export default function MMArtLanding() {
  const [activeCraft, setActiveCraft] = useState<CraftKey>("tattoo");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>("f1");
  const craft = CRAFTS[activeCraft];

  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 50], [0, 0]);

  const bentoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bentoRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bento-card",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bentoRef.current,
            start: "top 85%",
          },
        },
      );
    }, bentoRef);
    return () => ctx.revert();
  }, [activeCraft]);

  return (
    <div className="w-full bg-[#F5F4F0] text-[#201E1C] font-sans antialiased selection:bg-[#201E1C] selection:text-[#F5F4F0] pb-24 md:pb-0">
      {/* iOS 26 GLASS HEADER */}
      <motion.header
        style={{ y: headerY }}
        className="sticky top-3 z-50 mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="rounded-2xl bg-white/70 backdrop-blur-xl backdrop-saturate-150 border border-white/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.06),inset_0_1px_1px_0_rgba(255,255,255,0.8)] px-5 py-3 flex items-center justify-between transition-all">
          <BrandLogo accent={craft.accent} />

          <nav className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-widest uppercase opacity-75">
            <a href="#portfolio" className="hover:text-black transition-colors">
              Portfolio
            </a>
            <a href="#cennik" className="hover:text-black transition-colors">
              Cennik
            </a>
            <a href="#proces" className="hover:text-black transition-colors">
              Proces
            </a>
            <a href="#opinie" className="hover:text-black transition-colors">
              Opinie
            </a>
            <a href="#faq" className="hover:text-black transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#booksy"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white transition-transform active:scale-95 shadow-sm"
              style={{ backgroundColor: craft.accent }}
            >
              <Calendar size={13} />
              <span>Booksy</span>
            </a>

            <button
              className="md:hidden p-2 rounded-xl bg-black/5 text-[#201E1C]"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU DROPDOWN (GLASS) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden p-6 rounded-2xl bg-white/90 backdrop-blur-2xl border border-white/50 shadow-2xl flex flex-col gap-4 font-mono text-xs uppercase tracking-widest"
          >
            {["Portfolio", "Cennik", "Proces", "Opinie", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="py-2 border-b border-black/5"
              >
                {item}
              </a>
            ))}
            <a
              href="#booksy"
              onClick={() => setMenuOpen(false)}
              className="mt-2 py-3 text-center rounded-xl text-white font-medium"
              style={{ backgroundColor: craft.accent }}
            >
              Booksy ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="px-6 md:px-10 pt-12 pb-20 max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/10 text-xs font-mono font-medium shadow-sm">
            <MapPin size={12} className="text-[#201E1C]/60" />
            <span>Plewiska</span>
          </span>

          {/* Новая минималистичная плашка Booksy */}
          <a
            href="#booksy"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/10 text-xs font-mono hover:bg-white transition-all shadow-sm group"
          >
            <div className="flex items-center gap-1 font-bold text-[#201E1C]">
              <Star size={12} className="fill-[#201E1C] text-[#201E1C]" />
              <span>5.0</span>
            </div>
            <span className="text-[#201E1C]/30">•</span>
            <span className="text-[#201E1C]/70 group-hover:text-black transition-colors">
              200+ opinii na Booksy
            </span>
          </a>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
          Sztuka na skórze. <br />
          Bez kompromisów.
        </h1>

        {/* CRAFT SWITCHER TABS */}
        <div className="inline-flex p-1.5 rounded-2xl bg-black/5 border border-black/5 mb-8">
          {(
            Object.entries(CRAFTS) as [CraftKey, (typeof CRAFTS)[CraftKey]][]
          ).map(([key, c]) => {
            const active = key === activeCraft;
            return (
              <button
                key={key}
                onClick={() => setActiveCraft(key)}
                className={`relative px-6 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                  active
                    ? "text-white shadow-md"
                    : "text-[#201E1C]/60 hover:text-[#201E1C]"
                }`}
                style={{ backgroundColor: active ? c.accent : "transparent" }}
              >
                <c.icon size={15} />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={activeCraft}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="text-lg md:text-xl text-[#201E1C]/70 mb-10 max-w-xl font-light"
          >
            {craft.heroSub}
          </motion.p>
        </AnimatePresence>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <a
            href="#booksy"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-medium text-sm inline-flex items-center justify-center gap-2 transition-transform active:scale-98 shadow-lg"
            style={{ backgroundColor: craft.accent }}
          >
            <span>{craft.cta}</span>
            <ArrowRight size={16} />
          </a>
          <span className="font-mono text-xs text-[#201E1C]/50">
            ✓ Bezpieczna rezerwacja online
          </span>
        </div>
      </section>

      {/* BENTO GALLERY (RANDOMIZED/JOURNAL LAYOUT) */}
      <section
        id="portfolio"
        className="px-6 md:px-10 py-16 border-t border-black/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#201E1C]/50 block mb-2">
                Portfolio / {craft.label}
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Wybrane Realizacje
              </h2>
            </div>
            <p className="font-mono text-xs text-[#201E1C]/60">
              [Kliknij zdjęcie, aby powiększyć]
            </p>
          </div>

          <div
            ref={bentoRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[220px]"
          >
            {BENTO_TATTOOS.map((item) => (
              <div
                key={item.id}
                className={`bento-card group relative rounded-2xl overflow-hidden border border-black/10 bg-black/5 p-6 flex flex-col justify-between transition-all duration-500 hover:shadow-xl ${item.span}`}
              >
                {/* Background Placeholder — w produkcji podmień na <img> */}
                <div className="absolute inset-0 bg-neutral-200 group-hover:scale-105 transition-transform duration-700 opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                <div className="relative z-10 flex justify-between items-start">
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20">
                    {item.tag}
                  </span>
                  <span className="font-mono text-xs text-white/50">
                    #{item.id}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-xl text-white font-medium">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CENNIK (КРИТИЧЕСКИЙ CRO БЛОК) */}
      <section
        id="cennik"
        className="px-6 md:px-10 py-16 border-t border-black/10 bg-black/[0.02]"
      >
        <div className="max-w-4xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-widest text-[#201E1C]/50 block mb-2">
            Transparentność
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">
            Orientacyjny Cennik
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            {craft.pricing.map((item) => (
              <div
                key={item.name}
                className="p-6 rounded-2xl bg-white border border-black/10 flex flex-col justify-between shadow-sm hover:border-black/30 transition-colors"
              >
                <div>
                  <h3 className="font-body font-semibold text-base mb-2">
                    {item.name}
                  </h3>
                  <p className="font-mono text-xs text-[#201E1C]/50 mb-6">
                    {item.note}
                  </p>
                </div>
                <div
                  className="pt-4 border-t border-black/5 font-display text-xl font-bold"
                  style={{ color: craft.accent }}
                >
                  {item.price}
                </div>
              </div>
            ))}
          </div>
          <p className="font-mono text-[11px] text-[#201E1C]/50 mt-4 text-center">
            * Ostateczna cena tatuażu ustalana jest po zaakceptowaniu
            indywidualnego projektu.
          </p>
        </div>
      </section>

      {/* PROCES WIZYTY */}
      <section
        id="proces"
        className="px-6 md:px-10 py-16 border-t border-black/10"
      >
        <div className="max-w-4xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-widest text-[#201E1C]/50 block mb-2">
            Krok po kroku
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">
            Jak Wygląda Wizyta?
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {craft.process.map(([title, desc], i) => (
              <div
                key={title}
                className="flex gap-4 p-5 rounded-2xl bg-white/50 border border-black/5"
              >
                <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-xl bg-black/5 h-fit">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-body font-semibold mb-1 text-base">
                    {title}
                  </h3>
                  <p className="text-sm text-[#201E1C]/70 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF (ОТЗЫВЫ) */}
      <section
        id="opinie"
        className="px-6 md:px-10 py-16 border-t border-black/10 bg-black/[0.02]"
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#201E1C]/50 block mb-2">
                Opinie Klientów
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Co Mówią Inni?
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-1 font-mono text-xs bg-white px-3 py-1.5 rounded-xl border border-black/10">
              <Star size={14} className="fill-amber-500 text-amber-500" />
              <span className="font-bold">5.0 / 5.0</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((rev) => (
              <div
                key={rev.name}
                className="p-6 rounded-2xl bg-white border border-black/10 flex flex-col justify-between"
              >
                <p className="text-sm text-[#201E1C]/80 italic mb-6">
                  "{rev.text}"
                </p>
                <div>
                  <div className="flex gap-1 mb-2">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className="fill-amber-500 text-amber-500"
                      />
                    ))}
                  </div>
                  <p className="font-body font-semibold text-xs">{rev.name}</p>
                  <p className="font-mono text-[10px] text-[#201E1C]/40">
                    {rev.service}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="px-6 md:px-10 py-16 border-t border-black/10"
      >
        <div className="max-w-4xl flex flex-col justify-center gap-3 m-auto">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-black/10 overflow-hidden transition-colors duration-200"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-medium text-sm gap-4 cursor-pointer"
                >
                  <span>{item.q}</span>
                  <div className="p-1 rounded-full bg-black/5 text-[#201E1C] shrink-0">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                {/* Мгновенная GPU-анимация через CSS Grid */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-xs text-[#201E1C]/70 leading-relaxed border-t border-black/5 pt-3">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* STICKY MOBILE CTA (iOS Liquid Glass) */}
      <div className="fixed bottom-4 inset-x-4 z-40 md:hidden">
        <div className="p-2 rounded-2xl bg-white/80 backdrop-blur-2xl border border-white/60 shadow-2xl flex items-center justify-between">
          <div className="px-3">
            <p className="font-display font-bold text-xs">{craft.label}</p>
            <p className="font-mono text-[10px] text-[#201E1C]/50">
              Wolne terminy w Booksy
            </p>
          </div>
          <a
            href="#booksy"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white shadow-md"
            style={{ backgroundColor: craft.accent }}
          >
            Zarezerwuj
          </a>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="w-full bg-[#18181B] text-[#F5F4F0] pt-16 pb-24 md:pb-16 px-6 md:px-10 font-sans border-t border-black/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-white text-[#18181B] flex items-center justify-center font-mono font-bold text-xs">
                MM
              </div>
              <span className="font-display font-bold text-base tracking-tight text-white">
                M.M.ART
              </span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed mb-4">
              Studio Tatuażu i Makijażu Permanentnego Marcina Maciejewskiego w
              Plewiskach.
            </p>
            <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
              © {new Date().getFullYear()} M.M.Art. All rights reserved.
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-4">
              Nawigacja
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-300 font-light">
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-white transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#cennik"
                  className="hover:text-white transition-colors"
                >
                  Cennik usług
                </a>
              </li>
              <li>
                <a
                  href="#proces"
                  className="hover:text-white transition-colors"
                >
                  Proces higieny
                </a>
              </li>
              <li>
                <a
                  href="#opinie"
                  className="hover:text-white transition-colors"
                >
                  Opinie z Booksy
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Pytania i odpowiedzi
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Kontakt & Adres */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-4">
              Lokalizacja
            </h4>
            <div className="space-y-2.5 text-xs text-neutral-300 font-light">
              <p className="flex items-start gap-2">
                <MapPin size={14} className="shrink-0 text-amber-500 mt-0.5" />
                <span>
                  ul. Grunwaldzka XX, <br />
                  62-064 Plewiska
                </span>
              </p>
              <p className="text-neutral-400 text-[11px] pt-1">
                ✓ Darmowy parking dla klientów
              </p>
            </div>
          </div>

          {/* Col 4: Godziny otwarcia */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-4">
              Godziny Otwarcia
            </h4>
            <div className="space-y-1.5 text-xs text-neutral-300 font-mono">
              <div className="flex justify-between">
                <span className="text-neutral-400">Pon – Pt:</span>
                <span>10:00 – 18:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Sobota:</span>
                <span>Tylko rezerwacje</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Niedziela:</span>
                <span className="text-neutral-500">Zamknięte</span>
              </div>
            </div>

            <a
              href="#booksy"
              className="mt-6 w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs flex items-center justify-center gap-2 transition-colors border border-white/10"
            >
              <span>Rezerwuj na Booksy</span>
              <ArrowRight size={12} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
