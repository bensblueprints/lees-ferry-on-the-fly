import { ChevronDown, Phone } from "lucide-react";
import Image from "next/image";
import DesktopRiver from "./DesktopRiver";

export default function Hero() {
  return (
    <section className="river-hero relative min-h-[max(700px,100svh)] pt-24 pb-16 flex flex-col justify-center overflow-hidden">
      {/* Video Background with image fallback */}
      <div className="absolute inset-0">
        <Image
          src="/images/original/drone-aerial-river.jpg"
          alt="Colorado River at Lees Ferry"
          fill
          loading="eager"
          fetchPriority="high"
          className="object-cover"
          sizes="100vw"
        />
        <DesktopRiver />
      </div>

      {/* Stronger overlay for readable text */}
      <div className="absolute inset-0 bg-canyon-deep/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-canyon-deep/50 via-canyon-deep/20 to-canyon-deep" />

      {/* Vignette edges */}
      <div className="absolute inset-0 shadow-[inset_0_0_220px_80px_rgba(11,22,34,0.65)]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 w-full text-center">
        <p className="river-location">Colorado River &nbsp;·&nbsp; Arizona</p>
        <h1 className="font-serif leading-[0.92] mb-8">
          <span className="hero-line block text-[clamp(2.7rem,5.5vw,5rem)] text-cool-white">
            Lees Ferry
          </span>
          <span className="hero-line block text-[clamp(3rem,10vw,7rem)] text-canyon-orange italic font-light mt-2">
            On The Fly
          </span>
        </h1>

        {/* Subtitle */}
        <p className="hero-sub text-warm-cream text-base md:text-xl font-normal max-w-2xl mx-auto leading-relaxed mb-9">
          Water taxi &amp; kayak rentals through Horseshoe Bend. Guided fly
          fishing &amp; spin fishing on the Colorado River. Family owned and
          operated &mdash; guiding Lees Ferry since 1999.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <a
            href="https://book.peek.com/s/d760d72d-cfb5-45af-bdd4-69d4c67350a1/KM4WD"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta inline-flex items-center justify-center px-12 py-4.5 bg-canyon-orange text-canyon-deep text-sm tracking-[0.25em] uppercase font-semibold hover:bg-sunset-gold transition-all duration-400 hover:tracking-[0.15em]"
          >
            Book Your Trip
          </a>
          <a
            href="tel:+19283804504"
            className="hero-cta inline-flex items-center justify-center gap-2 px-12 py-4.5 border border-cool-white/25 text-cool-white text-sm tracking-[0.2em] uppercase font-light hover:border-sandstone/50 hover:text-sandstone transition-all duration-400"
          >
            <Phone size={14} />
            (928) 380-4504
          </a>
        </div>

        {/* Stats bar */}
        <div className="river-stats">
          {[
            { label: "Water Taxi", value: "$80 / Person" },
            { label: "Kayak Rentals", value: "From $40" },
            { label: "Fly Fishing", value: "From $650" },
            { label: "Guiding Since", value: "1999" },
          ].map((s) => (
            <div key={s.label} className="hero-stat">
              <span className="block text-sm tracking-[0.18em] uppercase text-[#ffc894] mb-1.5 font-medium">
                {s.label}
              </span>
              <span className="text-warm-cream text-lg font-normal">
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div aria-hidden="true" className="scroll-hint absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="text-sandstone-light" size={26} />
      </div>
    </section>
  );
}
