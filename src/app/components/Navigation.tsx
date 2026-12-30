"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Services & Rates", href: "/#services" },
  { label: "Backhaul", href: "/backhaul" },
  { label: "Boat & Gear", href: "/boat-gear" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Guides", href: "/guides" },
  { label: "Lodging", href: "/lodging" },
  { label: "FAQ", href: "/#faq" },
  { label: "Entries", href: "/entries" },
];

const PEEKPRO_URL =
  "https://book.peek.com/s/d760d72d-cfb5-45af-bdd4-69d4c67350a1/KM4WD";

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 1280px)");
    const close = () => setMobileOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    const behind = document.querySelectorAll<HTMLElement>("body > main, body > footer");
    behind.forEach(el => { el.inert = true; });
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      behind.forEach(el => { el.inert = false; });
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [mobileOpen]);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("/#") && pathname === "/") {
      const id = href.replace("/#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.location.href = href;
  };

  return (
    <>
      <nav aria-label="Main navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-canyon-deep/95 backdrop-blur-xl border-b border-sandstone/10 shadow-2xl shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 flex items-center justify-between h-[76px]">
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => {
              setMobileOpen(false);
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="relative z-10 flex items-center gap-3"
          >
            <Image
              src="/images/logo.png"
              alt="Lees Ferry On The Fly"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
            />
            <div className="hidden sm:block">
              <span className="font-serif text-lg text-cool-white leading-none block">
                Lees Ferry
              </span>
              <span className="text-xs tracking-[0.2em] uppercase text-sandstone font-light">
                On The Fly
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden xl:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="text-sm tracking-[0.18em] uppercase text-cool-white/90 hover:text-sandstone transition-colors duration-300 font-light"
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center gap-5">
            <a
              href="tel:+19283804504"
              className="flex items-center gap-2 text-sandstone text-base font-light hover:text-sunset-gold transition-colors"
            >
              <Phone size={14} strokeWidth={1.5} />
              (928) 380-4504
            </a>
            <a
              href={PEEKPRO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-2.5 bg-sandstone text-canyon-deep text-sm tracking-[0.25em] uppercase font-semibold hover:bg-canyon-orange transition-all duration-400"
            >
              Book Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            ref={toggle}
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(open => !open)}
            className="xl:hidden relative z-10 text-cool-white grid place-items-center w-11 h-11"
          >
            {mobileOpen ? <X aria-hidden="true" size={26} /> : <Menu aria-hidden="true" size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!mobileOpen}
        className="mobile-links fixed inset-0 z-40 bg-canyon-deep/[0.98] backdrop-blur-2xl overflow-y-auto"
      >
        <div className="flex min-h-full flex-col items-center justify-center gap-5 pt-24 pb-8">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="text-xl tracking-[0.12em] uppercase text-cool-white/90 hover:text-sandstone font-light"
              >
                {l.label}
              </button>
            ))}
            <div
              className="mt-4 flex flex-col items-center gap-5"
            >
              <a
                href="tel:+19283804504"
                className="text-sandstone text-lg font-light flex items-center gap-2"
              >
                <Phone size={18} />
                (928) 380-4504
              </a>
              <a
                href={PEEKPRO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-3.5 bg-sandstone text-canyon-deep text-sm tracking-[0.25em] uppercase font-semibold"
              >
                Book Now
              </a>
            </div>
        </div>
      </nav>
    </>
  );
}
