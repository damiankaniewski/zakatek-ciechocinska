"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { href: "#investment", label: "Inwestycja" },
  { href: "#profits", label: "Atuty" },
  { href: "#apartments", label: "Mieszkania" },
  { href: "#location", label: "Lokalizacja" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
  }, [isMenuOpen]);

  const solid = isScrolled && !isMenuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        solid
          ? "bg-linen/90 shadow-[0_1px_0_rgba(28,31,29,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        className={`container-x flex items-center justify-between transition-all duration-500 ${
          solid ? "py-3" : "py-5 lg:py-7"
        }`}
      >
        <Link
          href="#home"
          className={`relative z-50 leading-none transition-colors ${
            solid ? "text-ink" : "text-white"
          }`}
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="block text-[10px] font-semibold uppercase tracking-[0.35em] opacity-80">
            Zakątek
          </span>
          <span className="block font-serif text-2xl font-normal tracking-tight lg:text-[28px]">
            Ciechocińska
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`group relative text-sm font-medium tracking-wide transition-colors ${
                solid ? "text-ink" : "text-white"
              }`}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-oak transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <Link
          href="#contact"
          className={`hidden md:inline-flex ${solid ? "btn-dark" : "btn-ghost"} !py-2.5`}
        >
          Umów prezentację
        </Link>

        <button
          aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
          className={`relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden ${
            solid ? "text-ink" : "text-white"
          }`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span
            className={`block h-px w-6 bg-current transition-transform duration-300 ${
              isMenuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-current transition-transform duration-300 ${
              isMenuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-forest px-8 pb-10 pt-32 text-white transition-all duration-500 md:hidden ${
          isMenuOpen
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-2">
          {[...links, { href: "#contact", label: "Kontakt" }].map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-baseline gap-4 border-b border-white/10 py-4 font-serif text-3xl font-light"
            >
              <span className="font-sans text-xs text-oak">0{i + 1}</span>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm text-white/70">
          <p>Iwona Nagacz · N20 Nieruchomości</p>
          <a href="tel:+48790557503" className="text-white">
            +48 790 557 503
          </a>
        </div>
      </div>
    </header>
  );
}
