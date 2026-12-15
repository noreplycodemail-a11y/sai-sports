import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { DIRECTOR_HERO_DATA } from "../../data/directorData";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const DirectorHero = () => {
  const heroRef = useRef(null);
  const parallaxRef = useRef(null);

  useGsapContext(heroRef, (heroEl) => {
    if (parallaxRef.current) {
      gsap.fromTo(
        parallaxRef.current,
        { yPercent: -5 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }

    const eyebrow = selectInScope(heroEl, ".director-hero-eyebrow");
    const title = selectInScope(heroEl, ".director-hero-title");

    const tl = gsap.timeline({ delay: 0.06 });
    if (eyebrow.length) {
      tl.from(eyebrow, {
        y: 14,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      });
    }
    if (title.length) {
      tl.from(
        title,
        {
          yPercent: 108,
          duration: 0.85,
          ease: "power4.out",
        },
        0.1
      );
    }
  });

  return (
    <section
      ref={heroRef}
      aria-label="Director's Message Banner"
      className="relative isolate flex h-[340px] w-full items-end overflow-hidden bg-[#0A1624] pt-[85px] sm:h-[370px] lg:h-[395px]"
    >
      {/* Full-Width Dark Navy & Green Textile Background with Parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div
          ref={parallaxRef}
          className="absolute inset-x-0 -inset-y-[12%] will-change-transform"
        >
          <img
            src={DIRECTOR_HERO_DATA.image}
            alt={DIRECTOR_HERO_DATA.alt}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Subtle Dark Overlay for Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-[#08131E]/82 via-[#08131E]/42 to-[#08131E]/45"
      />

      {/* Bottom-Left Heading Aligned with Navbar */}
      <div className="site-container relative z-10 pb-9 sm:pb-11 lg:pb-12">
        <div className="director-hero-eyebrow mb-2.5 flex items-center gap-3">
          <span aria-hidden="true" className="h-[2px] w-9 bg-[#5AC475]" />
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5AC475]">
            {DIRECTOR_HERO_DATA.eyebrow}
          </span>
        </div>

        <h1 className="font-heading text-[34px] font-black uppercase leading-[1.04] tracking-[-0.025em] text-white sm:text-[44px] md:text-[50px] lg:text-[56px]">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="director-hero-title block will-change-transform">
              {DIRECTOR_HERO_DATA.title}
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
};

export default DirectorHero;
