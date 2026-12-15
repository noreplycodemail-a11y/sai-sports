import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { getLenis } from "../../hooks/useLenis";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const StoryHero = () => {
  const heroRef = useRef(null);
  const parallaxRef = useRef(null);
  const zoomRef = useRef(null);

  useGsapContext(heroRef, (heroEl) => {
    // Slow, subtle continuous fabric zoom
    if (zoomRef.current) {
      gsap.fromTo(
        zoomRef.current,
        { scale: 1.03 },
        {
          scale: 1.11,
          duration: 16,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        }
      );
    }

    // Subtle vertical scroll parallax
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

    const eyebrow = selectInScope(heroEl, ".story-hero-eyebrow");
    const title = selectInScope(heroEl, ".story-hero-title");
    const scrollBtn = selectInScope(heroEl, ".story-hero-scroll");

    // Masked text reveal on mount
    const tl = gsap.timeline({ delay: 0.08 });
    if (eyebrow.length) {
      tl.from(eyebrow, {
        y: 16,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
      });
    }
    if (title.length) {
      tl.from(
        title,
        {
          yPercent: 108,
          duration: 0.9,
          ease: "power4.out",
        },
        0.12
      );
    }
    if (scrollBtn.length) {
      tl.from(
        scrollBtn,
        {
          y: 14,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
        },
        0.35
      );
    }
  });

  const handleScrollDown = () => {
    const target = document.getElementById("brand-story");
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, {
        offset: -85,
        immediate: prefersReducedMotion,
      });
      return;
    }

    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={heroRef}
      aria-label="Our Story Banner"
      className="relative isolate flex h-[470px] w-full items-end overflow-hidden bg-[#0A1624] pt-[85px] sm:h-[500px] lg:h-[520px]"
    >
      {/* Full-Width Moving & Parallax Dark Navy/Green Textile Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div
          ref={parallaxRef}
          className="absolute inset-x-0 -inset-y-[10%] will-change-transform"
        >
          <div ref={zoomRef} className="h-full w-full will-change-transform">
            <img
              src="/images/cta-textile-bg.webp"
              alt=""
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Subtle Editorial Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-[#08131E]/80 via-[#08131E]/35 to-[#08131E]/40"
      />

      {/* Bottom-Left Heading + Bottom-Right Scroll Indicator */}
      <div className="site-container relative z-10 pb-10 sm:pb-12 lg:pb-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="story-hero-eyebrow mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-9 bg-[#5AC475]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5AC475]">
                ABOUT US
              </span>
            </div>

            <h1 className="font-heading text-[42px] font-black uppercase leading-[1.02] tracking-[-0.03em] text-white sm:text-[54px] md:text-[64px] lg:text-[74px]">
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="story-hero-title block will-change-transform">
                  Our Story.
                </span>
              </span>
            </h1>
          </div>

          <button
            type="button"
            onClick={handleScrollDown}
            aria-label="Scroll to brand story"
            className="story-hero-scroll group hidden items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-white/75 transition-colors duration-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5AC475] sm:inline-flex"
          >
            <span>Scroll</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35 transition-colors duration-300 group-hover:border-[#5AC475] group-hover:bg-[#38834B]">
              <ArrowDown
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default StoryHero;
