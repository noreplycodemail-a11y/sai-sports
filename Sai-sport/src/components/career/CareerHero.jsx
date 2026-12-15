import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

const HERO_BREADCRUMBS = [
  { label: "Home", path: "/" },
  { label: "Career", path: "/career" },
];

const CareerHero = () => {
  const heroRef = useRef(null);

  useGsapContext(
    heroRef,
    (heroEl) => {
      const bgEl = selectInScope(heroEl, ".career-hero-bg");
      const breadcrumbEl = selectInScope(heroEl, ".career-hero-breadcrumb");
      const titleEl = selectInScope(heroEl, ".career-hero-title");

      const tl = gsap.timeline({ delay: 0.05 });

      if (bgEl.length) {
        tl.fromTo(
          bgEl,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 1.0,
            ease: "power3.out",
            clearProps: "transform",
          },
          0
        );
      }

      if (breadcrumbEl.length) {
        tl.from(
          breadcrumbEl,
          {
            y: 12,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.06
        );
      }

      if (titleEl.length) {
        tl.from(
          titleEl,
          {
            yPercent: 110,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.12
        );
      }
    },
    {
      onReducedMotion: (heroEl) => {
        const targets = selectInScope(
          heroEl,
          ".career-hero-bg, .career-hero-breadcrumb, .career-hero-title"
        );
        if (targets.length) gsap.set(targets, { clearProps: "all" });
      },
    }
  );

  return (
    <section
      ref={heroRef}
      aria-label="Careers Banner"
      className="relative isolate flex h-[470px] w-full items-end overflow-hidden bg-[#0A1624] pt-[85px] sm:h-[500px] lg:h-[520px]"
    >
      {/* Garment Production Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <img
          src="/images/hero/manufacturing-campaign.webp"
          alt="Tailoring artisans crafting custom sportswear at Sai Sports India"
          loading="eager"
          decoding="async"
          className="career-hero-bg h-full w-full object-cover object-center will-change-transform"
        />
      </div>

      {/* Subtle Navy Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#0A1829]/92 via-[#12263F]/80 to-[#0A1829]/62"
      />

      {/* Left-Aligned Breadcrumb & Heading */}
      <div className="site-container relative z-10 pb-10 sm:pb-12 lg:pb-14">
        <nav aria-label="Breadcrumb" className="career-hero-breadcrumb mb-3">
          <ol className="flex items-center gap-2 text-[12.5px] leading-none">
            {HERO_BREADCRUMBS.map((crumb, idx) => {
              const isLast = idx === HERO_BREADCRUMBS.length - 1;
              return (
                <li key={crumb.label} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="select-none text-white/45"
                    >
                      /
                    </span>
                  )}
                  {crumb.path && !isLast ? (
                    <Link
                      to={crumb.path}
                      className="font-medium text-white/75 transition-colors duration-200 hover:text-[#70B88A] focus:outline-none focus-visible:underline"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className="font-semibold text-white"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <h1 className="font-heading text-[42px] font-black uppercase leading-[1.02] tracking-[-0.03em] text-white sm:text-[54px] md:text-[64px] lg:text-[74px]">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="career-hero-title block will-change-transform">
              CAREERS
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
};

export default CareerHero;
