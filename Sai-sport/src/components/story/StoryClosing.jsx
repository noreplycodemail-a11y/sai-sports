import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const StoryClosing = () => {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, (sectionEl) => {
    const eyebrow = selectInScope(sectionEl, ".closing-eyebrow");
    const lines = selectInScope(sectionEl, ".closing-line-reveal");
    const fadeItems = selectInScope(sectionEl, ".closing-fade-up");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 84%",
        once: true,
      },
    });

    if (eyebrow.length) {
      tl.from(eyebrow, {
        y: 12,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
      });
    }
    if (lines.length) {
      tl.from(
        lines,
        {
          yPercent: 108,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
        },
        0.08
      );
    }
    if (fadeItems.length) {
      tl.from(
        fadeItems,
        {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
        },
        0.3
      );
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-label="The Next Chapter"
      className="relative isolate w-full overflow-hidden bg-[#E4EDE6] py-12 md:py-14 lg:py-16"
    >
      {/* Subtle Outer-Edge Geometric Outline Patterns Inspired by Sai Sports Logo (< 8% opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-1/2 hidden -translate-y-1/2 sm:block"
      >
        <div className="h-44 w-44 rotate-45 border border-[#243B60]/[0.06]" />
        <div className="-mt-28 ml-12 h-32 w-32 rotate-45 border border-[#38834B]/[0.07]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/2 hidden -translate-y-1/2 sm:block"
      >
        <div className="h-44 w-44 rotate-45 border border-[#243B60]/[0.06]" />
        <div className="-mt-28 -ml-10 h-32 w-32 rotate-45 border border-[#38834B]/[0.07]" />
      </div>

      <div className="site-container relative z-10 flex flex-col items-center text-center">
        <div className="closing-eyebrow mb-3 flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />
          <span className="text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
            THE NEXT CHAPTER
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />
        </div>

        <h2 className="text-center">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="closing-line-reveal font-heading block text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-[#243B60] sm:text-[40px] md:text-[46px] lg:text-[52px] will-change-transform">
              Our Story Is Still
            </span>
          </span>
          <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="closing-line-reveal font-heading block text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-[#38834B] sm:text-[40px] md:text-[46px] lg:text-[52px] will-change-transform">
              Being Written.
            </span>
          </span>
        </h2>

        <p className="closing-fade-up font-accent italic mt-3.5 text-[16px] font-normal leading-relaxed text-[#60656B] sm:text-[17px] lg:text-[18px]">
          Driven by passion. Inspired by possibilities.
        </p>

        <div className="closing-fade-up mt-6">
          <Link
            to="/about/mission-vision"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden bg-[#243B60] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E4EDE6]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-[#38834B] transition-transform duration-400 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
            />
            <span className="relative z-10">Explore Our Vision</span>
            <ArrowUpRight
              size={17}
              strokeWidth={1.85}
              aria-hidden="true"
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StoryClosing;
