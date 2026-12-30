"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronRight, ArrowUpRight } from "lucide-react";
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
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 1152px)");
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

  const groupLinks = [navLinks.slice(0, 3).concat(navLinks[4]), [navLinks[3], ...navLinks.slice(5)]];
  const renderLink = (item: typeof navLinks[number], mobile: boolean) => (
    <a key={item.href} href={item.href}
       aria-current={pathname === item.href ? "page" : undefined}
       onClick={() => setMobileOpen(false)}>
      {item.label}
      {mobile && <ChevronRight size={17} aria-hidden="true" />}
    </a>
  );

  return (
    <>
      <nav aria-label="Main navigation" className="river-nav">
        <div className="river-row">
          <a href="/" className="river-brand" aria-label="Lees Ferry On The Fly home"
             onClick={() => setMobileOpen(false)}>
            <Image src="/images/logo.png" alt="Lees Ferry On The Fly"
              width={96} height={64} loading="eager" fetchPriority="high" />
          </a>
          <div className="river-links">
            {navLinks.map(item => renderLink(item, false))}
          </div>
          <div className="river-actions">
            <a className="river-call" href="tel:+19283804504">
              <Phone size={15} aria-hidden="true" /> (928) 380-4504
            </a>
            <a className="river-reserve" href={PEEKPRO_URL} target="_blank" rel="noopener noreferrer">
              Book Now <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button type="button" ref={toggle}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen} aria-controls="mobile-menu"
              onClick={() => setMobileOpen(open => !open)}>
              {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>
      <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!mobileOpen} className="mobile-links">
        <div className="river-menu-inner">
          {groupLinks.map((items, i) => (
            <div key={i}>
              <p>{i === 0 ? "Trips & guides" : "Explore Lees Ferry"}</p>
              {items.map(item => renderLink(item, true))}
            </div>
          ))}
          <a className="river-call" href="tel:+19283804504">
            <Phone aria-hidden="true" size={18} /> (928) 380-4504
          </a>
        </div>
      </nav>
    </>
  );
}
