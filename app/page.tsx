"use client";

/**
 * M.M.Art — Engraving / Dark Aesthetic Edition
 *
 * Requires:
 * npm i framer-motion gsap @gsap/react lucide-react
 */

import { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  PenTool,
  Wand2,
  ArrowRight,
  Plus,
  Minus,
  Menu,
  X,
  Star,
  MapPin,
  Calendar,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type CraftKey = "tattoo" | "pmu";

function BrandLogo() {
  return (
    <a href="#" className="flex items-center gap-3 group">
      <div className="w-8 h-8 bg-black text-[#F5F4F0] flex items-center justify-center font-mono font-bold text-xs uppercase border border-black">
        MM
      </div>
      <div className="flex flex-col">
        <span className="font-serif font-bold text-base tracking-tighter uppercase text-[#18181B]">
          M.M.ART
        </span>
        <span className="font-mono text-[8px] text-[#18181B]/60 tracking-widest uppercase">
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
    accent: "#DC2626",
    heroSub:
      "Od pierwszego szkicu po gotowy wzór na skórze — autorskie projekty, cover-up i precyzja.",
    cta: "Zarezerwuj termin na Booksy",
    pricing: [
      {
        name: "Drobny tatuaż (do 5 cm)",
        price: "[cena]",
        note: "Napisy, symbole, micro-realizm",
      },
      {
        name: "Średni tatuaż (10-15 cm)",
        price: "[cena]",
        note: "Jednoelementowy projekt",
      },
      {
        name: "Sesja całodniowa",
        price: "[cena]",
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
    accent: "#DC2626",
    heroSub:
      "Brwi, usta, kreska — naturalny efekt bez przerysowania i zmiany koloru z czasem.",
    cta: "Sprawdź wolne terminy PMU",
    pricing: [
      {
        name: "Makijaż Permanentny Brwi",
        price: "[cena]",
        note: "Powder / Ombre / Microblading",
      },
      {
        name: "Makijaż Permanentny Ust",
        price: "[cena]",
        note: "Akwarela / Contour / Full Lip",
      },
      {
        name: "Kreska Zagęszczająca Rzęsy",
        price: "[cena]",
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
  { id: "01", title: "[tytuł pracy]", tag: "[tag]" },
  { id: "02", title: "[tytuł pracy]", tag: "[tag]" },
  { id: "03", title: "[tytuł pracy]", tag: "[tag]" },
  { id: "04", title: "[tytuł pracy]", tag: "[tag]" },
];

const BENTO_PMU: [string, string][] = [
  ["Przed 01", "Po 01"],
  ["Przed 02", "Po 02"],
  ["Przed 03", "Po 03"],
];

const REVIEWS = [
  {
    name: "[imię]",
    service: "[usługa]",
    text: "[treść prawdziwej opinii klienta]",
    rating: 5,
  },
  {
    name: "[imię]",
    service: "[usługa]",
    text: "[treść prawdziwej opinii klienta]",
    rating: 5,
  },
  {
    name: "[imię]",
    service: "[usługa]",
    text: "[treść prawdziwej opinii klienta]",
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
    a: "Stosujemy wyłącznie jednorazowe igły/kartridże, pigmenty zgodne z normami EU REACH oraz medyczną sterylizację stanowiska.",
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

function BeforeAfterTile({ before, after }: { before: string; after: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="bento-card relative aspect-[3/4] overflow-hidden cursor-pointer border border-black bg-white"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen((o) => !o)}
    >
      <div
        className="absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-wider transition-opacity duration-300"
        style={{ opacity: open ? 0 : 1 }}
      >
        {before}
      </div>
      <div
        className="absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-wider bg-black text-white transition-opacity duration-300"
        style={{ opacity: open ? 1 : 0 }}
      >
        {after}
      </div>
      <span className="absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-widest opacity-60 md:hidden z-10">
        Dotknij
      </span>
    </div>
  );
}

export default function MMArtLanding() {
  const [activeCraft, setActiveCraft] = useState<CraftKey>("tattoo");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>("f1");
  const craft = CRAFTS[activeCraft];
  const prefersReducedMotion = useReducedMotion();

  const bentoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      gsap.fromTo(
        ".bento-card",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bentoRef.current,
            start: "top 85%",
          },
        },
      );
    },
    { scope: bentoRef, dependencies: [activeCraft] },
  );

  return (
    <div className="w-full bg-[#F5F4F0] text-[#18181B] font-serif antialiased selection:bg-black selection:text-[#F5F4F0] pb-24 md:pb-0">
      {/* HEADER — Engraving / Brutalist style navbar */}
      <header className="sticky top-0 z-50 w-full bg-[#F5F4F0] border-b border-black px-4 sm:px-8 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <BrandLogo />

          <nav className="hidden md:flex items-center gap-8 font-serif text-xs uppercase tracking-widest text-[#18181B]">
            <a
              href="#portfolio"
              className="hover:underline underline-offset-4 transition-all"
            >
              Portfolio
            </a>
            <a
              href="#cennik"
              className="hover:underline underline-offset-4 transition-all"
            >
              Cennik
            </a>
            <a
              href="#proces"
              className="hover:underline underline-offset-4 transition-all"
            >
              Proces
            </a>
            <a
              href="#opinie"
              className="hover:underline underline-offset-4 transition-all"
            >
              Opinie
            </a>
            <a
              href="#faq"
              className="hover:underline underline-offset-4 transition-all"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#booksy"
              className="hidden sm:inline-flex items-center gap-2 border border-black px-4 py-1.5 font-mono text-xs uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              <Calendar size={13} />
              <span>Booksy ↗</span>
            </a>
            <button
              className="md:hidden p-2 border border-black text-[#18181B]"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-x-0 top-[57px] z-40 md:hidden bg-[#F5F4F0] border-b border-black p-6 flex flex-col gap-4 font-mono text-xs uppercase tracking-widest"
          >
            {["Portfolio", "Cennik", "Proces", "Opinie", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="py-2 border-b border-black/10"
              >
                {item}
              </a>
            ))}
            <a
              href="#booksy"
              onClick={() => setMenuOpen(false)}
              className="mt-2 py-3 text-center border border-black bg-black text-white font-mono text-xs uppercase tracking-widest"
            >
              Booksy ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION — Classic Monochromatic Engraving Aesthetic */}
      <section className="relative w-full min-h-[85vh] flex flex-col justify-between overflow-hidden bg-[#F5F4F0] text-[#18181B] px-6 py-8 border-b border-black">
        {/* HERO CENTER CONTENT */}
        <div className="relative w-full max-w-6xl mx-auto flex-1 flex items-center justify-center my-6 min-h-[450px]">
          {/* Левая гравюра — Ангел */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 max-w-[320px] pointer-events-none opacity-90 hidden sm:block">
            <img
              src="/angel.png"
              alt="Angel Graphic"
              className="w-full h-auto object-contain grayscale contrast-150 mix-blend-multiply"
            />
          </div>

          {/* Правая гравюра — Лис */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 max-w-[320px] pointer-events-none opacity-90 hidden sm:block">
            <img
              src="/fox1.png"
              alt="Fox Graphic"
              className="w-full h-auto object-contain grayscale contrast-150 mix-blend-multiply"
            />
          </div>

          {/* Центральный заголовок */}
          <div className="relative z-10 text-center max-w-md px-4">
            <div className="text-[#DC2626] font-serif text-2xl mb-1 flex justify-center">
              ✦
            </div>

            <h1 className="font-display text-5xl sm:text-7xl font-extrabold tracking-wider uppercase text-[#18181B] mb-1">
              TATTOO
            </h1>
            <p className="font-serif italic text-xs tracking-widest text-[#18181B]/70 uppercase mb-6">
              Studio Plewiska
            </p>

            {/* CRAFT SWITCHER */}
            <div className="inline-flex border border-black p-0.5 bg-[#F5F4F0] mb-6">
              {(
                Object.entries(CRAFTS) as [
                  CraftKey,
                  (typeof CRAFTS)[CraftKey],
                ][]
              ).map(([key, c]) => {
                const active = key === activeCraft;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveCraft(key)}
                    className={`px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      active
                        ? "bg-black text-white"
                        : "text-black hover:bg-black/5"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* HERO BOTTOM DESCRIPTION & RED CTA */}
        <div className="w-full max-w-5xl mx-auto z-20 space-y-6">
          <div className="flex justify-end">
            <p className="max-w-md text-xs sm:text-sm font-serif leading-relaxed text-right text-[#18181B]/80 italic">
              {craft.heroSub}
            </p>
          </div>

          <a
            href="#booksy"
            className="block w-full py-3.5 border border-[#DC2626] text-[#DC2626] font-mono text-xs uppercase tracking-widest text-center hover:bg-[#DC2626] hover:text-white transition-colors duration-200"
          >
            Zapisz się na Booksy
          </a>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section
        id="portfolio"
        ref={bentoRef}
        className="px-6 md:px-10 py-16 border-b border-black"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 block mb-1">
                Wybrane Realizacje
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase tracking-tight">
                Portfolio — {craft.label}
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#18181B]/50">
              [ 2026 Collection ]
            </span>
          </div>

          {activeCraft === "tattoo" ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {BENTO_TATTOOS.map((item) => (
                <div
                  key={item.id}
                  className="bento-card relative aspect-[3/4] border border-black bg-white p-4 flex flex-col justify-between group hover:bg-black hover:text-white transition-colors duration-200"
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">
                    {item.id}
                  </span>
                  <div>
                    <h3 className="font-serif text-sm font-bold uppercase">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[9px] uppercase tracking-wider opacity-60 mt-1">
                      {item.tag}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {BENTO_PMU.map(([before, after], idx) => (
                <BeforeAfterTile key={idx} before={before} after={after} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CENNIK SECTION */}
      <section
        id="cennik"
        className="px-6 md:px-10 py-16 border-b border-black bg-black/[0.02]"
      >
        <div className="max-w-4xl mx-auto">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 block mb-1">
            Transparentność
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase mb-10">
            Orientacyjny Cennik
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {craft.pricing.map((item) => (
              <div
                key={item.name}
                className="p-6 bg-white border border-black flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif font-bold text-base uppercase mb-2">
                    {item.name}
                  </h3>
                  <p className="font-mono text-xs text-[#18181B]/60 mb-6">
                    {item.note}
                  </p>
                </div>
                <div className="pt-4 border-t border-black/10 font-mono text-lg font-bold text-[#DC2626]">
                  {item.price}
                </div>
              </div>
            ))}
          </div>
          <p className="font-mono text-[10px] text-[#18181B]/60 mt-6 text-center uppercase tracking-wider">
            * Ostateczna cena ustalana jest po zaakceptowaniu indywidualnego
            projektu.
          </p>
        </div>
      </section>

      {/* PROCES SECTION */}
      <section
        id="proces"
        className="px-6 md:px-10 py-16 border-b border-black"
      >
        <div className="max-w-4xl mx-auto">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 block mb-1">
            Krok po kroku
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase mb-12">
            Jak Wygląda Wizyta?
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {craft.process.map(([title, desc], i) => (
              <div
                key={title}
                className="flex gap-4 p-5 bg-white border border-black"
              >
                <span className="font-mono text-xs font-bold border border-black px-2.5 py-1 h-fit bg-[#F5F4F0]">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-serif font-bold mb-1 text-sm uppercase">
                    {title}
                  </h3>
                  <p className="font-serif text-xs text-[#18181B]/80 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPINIE SECTION */}
      <section
        id="opinie"
        className="px-6 md:px-10 py-16 border-b border-black bg-black/[0.02]"
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 block mb-1">
                Opinie Klientów
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase">
                Co Mówią Inni?
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 font-mono text-xs bg-white border border-black px-3 py-1.5">
              <Star size={12} className="fill-[#DC2626] text-[#DC2626]" />
              <span className="font-bold">[ocena]</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((rev, i) => (
              <div
                key={i}
                className="p-6 bg-white border border-black flex flex-col justify-between"
              >
                <p className="font-serif text-xs italic text-[#18181B]/80 mb-6">
                  &ldquo;{rev.text}&rdquo;
                </p>
                <div>
                  <div className="flex gap-1 mb-2">
                    {[...Array(rev.rating)].map((_, j) => (
                      <Star
                        key={j}
                        size={12}
                        className="fill-[#DC2626] text-[#DC2626]"
                      />
                    ))}
                  </div>
                  <p className="font-serif font-bold text-xs uppercase">
                    {rev.name}
                  </p>
                  <p className="font-mono text-[10px] text-[#18181B]/50 uppercase">
                    {rev.service}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="px-6 md:px-10 py-16 border-b border-black">
        <div className="max-w-4xl flex flex-col justify-center gap-3 m-auto">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div
                key={item.id}
                className="bg-white border border-black overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between p-4 text-left font-serif font-bold text-sm gap-4 cursor-pointer uppercase"
                >
                  <span>{item.q}</span>
                  <div className="p-1 border border-black bg-[#F5F4F0] text-[#18181B] shrink-0">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 font-serif text-xs text-[#18181B]/80 leading-relaxed border-t border-black/10 pt-3">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* STICKY MOBILE CTA */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#F5F4F0] border-t border-black p-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-serif font-bold text-xs uppercase">
              {craft.label}
            </p>
            <p className="font-mono text-[9px] text-[#18181B]/60 uppercase">
              Wolne terminy Booksy
            </p>
          </div>
          <a
            href="#booksy"
            className="px-4 py-2 border border-[#DC2626] bg-[#DC2626] text-white font-mono text-xs uppercase tracking-wider"
          >
            Zarezerwuj
          </a>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="w-full bg-[#18181B] text-[#F5F4F0] pt-16 pb-24 md:pb-16 px-6 md:px-10 font-serif border-t border-black">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-[#F5F4F0] text-[#18181B] flex items-center justify-center font-mono font-bold text-xs border border-white">
                MM
              </div>
              <span className="font-serif font-bold text-base tracking-tight text-white uppercase">
                M.M.ART
              </span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed mb-4">
              Studio Tatuażu i Makijażu Permanentnego Marcina Maciejewskiego w
              Plewiskach.
            </p>
            <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest">
              © {new Date().getFullYear()} M.M.Art
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 mb-4">
              Nawigacja
            </h4>
            <ul className="space-y-2 text-xs text-neutral-300">
              <li>
                <a href="#portfolio" className="hover:underline">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#cennik" className="hover:underline">
                  Cennik usług
                </a>
              </li>
              <li>
                <a href="#proces" className="hover:underline">
                  Proces higieny
                </a>
              </li>
              <li>
                <a href="#opinie" className="hover:underline">
                  Opinie
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:underline">
                  Pytania i odpowiedzi
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 mb-4">
              Lokalizacja
            </h4>
            <div className="space-y-2 text-xs text-neutral-300">
              <p className="flex items-start gap-2">
                <MapPin size={14} className="shrink-0 text-[#DC2626] mt-0.5" />
                <span>
                  [adres], <br />
                  Plewiska
                </span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 mb-4">
              Godziny Otwarcia
            </h4>
            <div className="space-y-1.5 text-xs text-neutral-300 font-mono">
              <div className="flex justify-between">
                <span className="text-neutral-400">Pon – Pt:</span>
                <span>[godziny]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Sobota:</span>
                <span>[godziny]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Niedziela:</span>
                <span className="text-neutral-500">[godziny]</span>
              </div>
            </div>
            <a
              href="#booksy"
              className="mt-6 w-full py-2 bg-[#DC2626] text-white font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
            >
              <span>Booksy</span>
              <ArrowRight size={12} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
