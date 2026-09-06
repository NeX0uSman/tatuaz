"use client";

/**
 * M.M.Art — Engraving / Dark Aesthetic Edition
 *
 * Requires:
 * npm i framer-motion gsap @gsap/react lucide-react
 */

import { useEffect, useRef, useState } from "react";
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
import Link from "next/link";
import Image from "next/image";
import MMMark from "./OrnamentStar";
import GlitchHeading from "./GlitchedHeading";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type CraftKey = "tattoo" | "pmu";

// NOTE: "#o-studio" and "Mistrzowie" have no dedicated sections in this
// markup yet — I pointed them at the closest existing sections (hero /
// portfolio) rather than inventing content. Add real sections + ids
// when that copy exists, then repoint these.
const NAV_ITEMS: { label: string; href: string }[] = [
  { label: "O studio", href: "#hero" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Ceny", href: "#cennik" },
  { label: "Usługi", href: "#proces" },
  { label: "Opinie", href: "#opinie" },
  { label: "Kontakty", href: "#kontakty" },
  { label: "FAQ", href: "FAQ" },
];

function OrnamentStar({ className = "" }: { className?: string }) {
  const [scrolled, setScrolled] = useState(false);
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeLinecap="round">
        <line x1="50" y1="50" x2="50" y2="4" strokeWidth="3.5" />
        <line x1="50" y1="50" x2="50" y2="96" strokeWidth="3.5" />
        <line x1="50" y1="50" x2="4" y2="50" strokeWidth="3.5" />
        <line x1="50" y1="50" x2="96" y2="50" strokeWidth="3.5" />
        <line x1="50" y1="50" x2="76" y2="24" strokeWidth="2" />
        <line x1="50" y1="50" x2="24" y2="24" strokeWidth="2" />
        <line x1="50" y1="50" x2="76" y2="76" strokeWidth="2" />
        <line x1="50" y1="50" x2="24" y2="76" strokeWidth="2" />
        <line x1="50" y1="50" x2="50" y2="16" strokeWidth="1" opacity="0.5" />
        <line x1="50" y1="50" x2="88" y2="50" strokeWidth="1" opacity="0.5" />
      </g>
      <circle cx="50" cy="50" r="3.5" fill="currentColor" />
    </svg>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.5,
        delay: prefersReducedMotion ? 0 : delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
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

  const heroReveal = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren: 0.3,
      },
    },
  };
  const heroItem = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: "easeOut" as const,
      },
    },
  };
  const navReveal = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.06,
        delayChildren: 0.2,
      },
    },
  };
  const navItem = {
    hidden: { opacity: 0, y: -8 },
    visible: { opacity: 1, y: 0 },
  };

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

  const CRAFT_KEYS = Object.keys(CRAFTS) as CraftKey[];
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="w-full bg-[#F5F4F0] text-[#18181B] font-serif antialiased selection:bg-black selection:text-[#F5F4F0]">
      {/* HEADER — fixed, outside hero's overflow-hidden wrapper, shrinks on scroll */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
          ease: "easeOut",
        }}
        className={`fixed top-0 inset-x-0 z-50 px-6 transition-[padding,background-color] duration-300 ${
          scrolled
            ? "py-2 bg-[#F5F4F0]/95 backdrop-blur-sm border-b border-black"
            : "py-6 bg-transparent"
        }`}
      >
        <motion.nav
          initial="hidden"
          animate="visible"
          variants={navReveal}
          className={`hidden md:flex items-center justify-center gap-8 font-serif uppercase tracking-widest text-[#18181B] max-w-4xl mx-auto transition-[font-size] duration-300 ${
            scrolled ? "text-[11px]" : "text-xs"
          }`}
        >
          {NAV_ITEMS.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              variants={navItem}
              className="hover:underline underline-offset-4 transition-all"
            >
              {item.label}
            </motion.a>
          ))}
        </motion.nav>

        <div className="md:hidden flex justify-end">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="text-[#18181B]"
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* MOBILE MENU — offset matches header's current (shrunk or full) height */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className={`fixed inset-x-0 z-40 md:hidden bg-[#F5F4F0] border-b border-black p-6 flex flex-col gap-4 font-mono text-xs uppercase tracking-widest ${
              scrolled ? "top-12" : "top-[72px]"
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 border-b border-black/10"
              >
                {item.label}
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

      {/* HERO WRAPPER — background spans just the hero content now (no header inside) */}
      <div
        id="hero"
        className="relative w-full overflow-hidden bg-[#F5F4F0] border-b border-black"
      >
        {/* BACKGROUND */}
        <div className="absolute inset-0 pointer-events-none opacity-95 z-0 overflow-hidden">
          <div className="relative w-full h-full">
            <Image
              src="/final2.png"
              alt="Angel Figures Graphic"
              fill
              className="object-contain object-center mix-blend-multiply scale-[2.35] sm:scale-100"
              priority
            />
          </div>
        </div>

        {/* HERO SECTION — pt-24 replaces the space the in-flow header used to take */}
        <section className="relative w-full min-h-[85vh] flex flex-col justify-between px-6 pt-24 pb-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={heroReveal}
            className="relative z-10 w-full max-w-6xl mx-auto flex-1 flex items-center justify-center my-6 min-h-[450px]"
          >
            <div className="text-center max-w-md px-4">
              <motion.div variants={heroItem}>
                <MMMark className="h-8 w-auto text-[#DC2626] mx-auto mb-2" />
              </motion.div>

              <motion.div variants={heroItem}>
                <GlitchHeading
                  text="TATTOO"
                  className="font-display text-5xl sm:text-8xl font-bold tracking-wider uppercase text-[#18181B] mb-1"
                />
              </motion.div>

              <motion.p
                variants={heroItem}
                className="font-serif italic text-xs tracking-widest text-[#18181B]/70 uppercase mb-6"
              >
                Studio Plewiska
              </motion.p>

              <motion.div
                variants={heroItem}
                className="relative inline-flex border border-black bg-[#F5F4F0] mb-6 p-0.5 overflow-hidden"
              >
                <motion.div
                  className="absolute inset-y-0.5 left-0.5 bg-black"
                  style={{ width: "7rem" }}
                  animate={{ x: activeCraft === "tattoo" ? 0 : "7rem" }}
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
                {CRAFT_KEYS.map((key) => {
                  const c = CRAFTS[key];
                  const active = key === activeCraft;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveCraft(key)}
                      className={`relative z-10 w-28 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 ${
                        active ? "text-white" : "text-black hover:bg-black/5"
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>

          {/* HERO BOTTOM DESCRIPTION & RED CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.6,
              delay: prefersReducedMotion ? 0 : 0.9,
              ease: "easeOut",
            }}
            className="relative z-10 w-full max-w-5xl mx-auto space-y-6"
          >
            <div className="flex justify-end">
              <p className="max-w-md min-h-[4.5rem] sm:min-h-0 bg-[#F5F4F0]/90 backdrop-blur-sm px-4 py-3 border-l-2 border-[#DC2626] text-xs sm:text-sm font-serif leading-relaxed text-right text-[#18181B] italic shadow-sm">
                {craft.heroSub}
              </p>
            </div>

            <Link
              href="#booksy"
              className="group relative block w-full py-3.5 border border-[#DC2626] overflow-hidden text-center"
            >
              <span className="absolute inset-0 bg-[#DC2626] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              <span className="relative z-10 font-mono text-xs uppercase tracking-widest text-[#DC2626] group-hover:text-white transition-colors duration-300">
                Zapisz się na Booksy
              </span>
            </Link>
          </motion.div>
        </section>
      </div>
      {/* O STUDIO / OWNER SECTION */}
      <section
        id="o-studio"
        className="px-6 md:px-10 py-16 border-b border-black"
      >
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 block mb-1">
              Poznaj Twórcę
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase mb-10">
              O Studio
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-[280px_1fr] gap-8 items-start">
            <Reveal>
              <div className="aspect-[3/4] border border-black bg-white flex items-center justify-center font-mono text-xs uppercase tracking-widest text-[#18181B]/40">
                [zdjęcie właściciela]
              </div>
            </Reveal>

            <Reveal delay={0.1} className="space-y-4">
              <div>
                <h3 className="font-serif font-bold text-xl uppercase mb-1">
                  [Imię i Nazwisko]
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60">
                  Właściciel · Tatuator · PMU Artist
                </p>
              </div>

              <p className="font-serif text-sm leading-relaxed text-[#18181B]/80">
                [Krótka historia — od kiedy tworzysz, jakie masz doświadczenie,
                co Cię wyróżnia. To studio to jednoosobowy warsztat, więc każdy
                projekt wykonujesz osobiście, od pierwszej konsultacji po
                finalny efekt.]
              </p>

              <ul className="font-mono text-xs text-[#18181B]/70 space-y-1.5 pt-2 border-t border-black/10">
                <li>[X] lat doświadczenia</li>
                <li>[Certyfikaty / szkolenia]</li>
                <li>Pracownia w Plewiskach</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section
        id="portfolio"
        ref={bentoRef}
        className="px-6 md:px-10 py-16 border-b border-black"
      >
        <div className="max-w-5xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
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
          </Reveal>

          {activeCraft === "tattoo" ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {BENTO_TATTOOS.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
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
                </motion.div>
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
          <Reveal>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 block mb-1">
              Transparentność
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase mb-10">
              Orientacyjny Cennik
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {craft.pricing.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.1}>
                <div className="h-full p-6 bg-white border border-black flex flex-col justify-between">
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
              </Reveal>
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
          <Reveal>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 block mb-1">
              Krok po kroku
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase mb-12">
              Jak Wygląda Wizyta?
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {craft.process.map(([title, desc], i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="flex gap-4 p-5 bg-white border border-black">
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
              </Reveal>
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
          <Reveal className="flex items-center justify-between mb-10">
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
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((rev, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="h-full p-6 bg-white border border-black flex flex-col justify-between">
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {/* KONTAKT SECTION */}
      <section
        id="kontakt"
        className="px-6 md:px-10 py-16 border-b border-black bg-black/[0.02]"
      >
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 block mb-1">
              Umów się lub zapytaj
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase mb-10">
              Kontakt
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full p-6 bg-white border border-black space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={16}
                    className="shrink-0 text-[#DC2626] mt-0.5"
                  />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 mb-1">
                      Adres
                    </p>
                    <p className="font-serif text-sm">
                      [ul. Przykładowa 1], <br />
                      Plewiska
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-black/10">
                  <Calendar
                    size={16}
                    className="shrink-0 text-[#DC2626] mt-0.5"
                  />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 mb-1">
                      Telefon
                    </p>
                    <a
                      href="tel:+48000000000"
                      className="font-serif text-sm hover:underline"
                    >
                      [+48 000 000 000]
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-black/10">
                  <Wand2 size={16} className="shrink-0 text-[#DC2626] mt-0.5" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#18181B]/60 mb-1">
                      E-mail
                    </p>
                    <a
                      href="mailto:kontakt@example.com"
                      className="font-serif text-sm hover:underline"
                    >
                      [kontakt@mmart.pl]
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <a
                href="#booksy"
                className="h-full min-h-[220px] p-6 bg-black text-white border border-black flex flex-col items-center justify-center text-center gap-4 hover:bg-[#DC2626] transition-colors duration-200"
              >
                <Calendar size={28} />
                <div>
                  <p className="font-serif font-bold text-lg uppercase mb-1">
                    Zarezerwuj online
                  </p>
                  <p className="font-mono text-xs uppercase tracking-widest opacity-80">
                    Sprawdź wolne terminy na Booksy
                  </p>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
      {/* FAQ SECTION */}
      <section id="faq" className="px-6 md:px-10 py-16 border-b border-black">
        <div className="max-w-4xl flex flex-col justify-center gap-3 m-auto">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openFaq === item.id;
            return (
              <Reveal key={item.id} delay={i * 0.06}>
                <div className="bg-white border border-black overflow-hidden">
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
              </Reveal>
            );
          })}
        </div>
      </section>
      {/* FOOTER */}
      <footer
        id="footer"
        className="w-full bg-[#18181B] text-[#F5F4F0] pt-16 pb-24 md:pb-16 px-6 md:px-10 font-serif border-t border-black"
      >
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
