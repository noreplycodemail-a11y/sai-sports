import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const MissionVisionHero = () => {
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

    const line = selectInScope(heroEl, ".mv-hero-line");
    const eyebrowText = selectInScope(heroEl, ".mv-hero-eyebrow-text");
    const title = selectInScope(heroEl, ".mv-hero-title");

    const tl = gsap.timeline({ delay: 0.06 });
    if (line.length) {
      tl.from(line, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform",
      });
    }
    if (eyebrowText.length) {
      tl.from(
        eyebrowText,
        {
          y: 12,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.08
      );
    }
    if (title.length) {
      tl.from(
        title,
        {
          yPercent: 105,
          opacity: 0,
          duration: 0.85,
          ease: "power4.out",
          clearProps: "transform,opacity",
        },
        0.14
      );
    }
  });

  return (
    <section
      ref={heroRef}
      aria-label="Mission and Vision Banner"
      className="relative isolate mt-[85px] flex h-[220px] w-full items-center overflow-hidden bg-[#0A1624] sm:h-[260px] lg:h-[300px]"
    >
      {/* Full-Width Sportswear Manufacturing Background with Subtle Parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div
          ref={parallaxRef}
          className="absolute inset-x-0 -inset-y-[12%] will-change-transform"
        >
          <img
            src="/images/hero3-img.jpg"
            alt=""
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Subtle Dark Navy Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#0A1624]/88 via-[#0D1E33]/72 to-[#0A1624]/48"
      />

      {/* Left-Aligned & Vertically Centered Content */}
      <div className="site-container relative z-10">
        <div className="mb-2.5 flex items-center gap-3 sm:mb-3">
          <span
            aria-hidden="true"
            className="mv-hero-line h-[2px] w-9 bg-[#5AC475] will-change-transform"
          />
          <span className="mv-hero-eyebrow-text text-xs font-semibold uppercase tracking-[0.26em] text-[#5AC475]">
            ABOUT US
          </span>
        </div>

        <h1 className="font-heading text-[34px] font-black uppercase leading-[1.06] tracking-[-0.025em] text-white sm:text-[44px] md:text-[50px] lg:text-[56px]">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="mv-hero-title block will-change-transform">
              Mission &amp; Vision
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
};

export default MissionVisionHero;
