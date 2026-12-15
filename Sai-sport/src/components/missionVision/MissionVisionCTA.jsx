import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const MissionVisionCTA = () => {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, (sectionEl) => {
    const eyebrow = selectInScope(sectionEl, ".mv-cta-eyebrow");
    const lines = selectInScope(sectionEl, ".mv-cta-line");
    const fadeItems = selectInScope(sectionEl, ".mv-cta-fade");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 85%",
        once: true,
      },
    });

    if (eyebrow.length) {
      tl.from(eyebrow, {
        y: 12,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }
    if (lines.length) {
      tl.from(
        lines,
        {
          yPercent: 108,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.08
      );
    }
    if (fadeItems.length) {
      tl.from(
        fadeItems,
        {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.28
      );
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Partner With Sai Sports India"
      className="w-full overflow-x-clip bg-[#E4EDE6] py-12 md:py-14"
    >
      <div className="site-container flex flex-col items-center text-center">
        <div className="mv-cta-eyebrow mb-3 flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />
          <span className="text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
            PARTNER WITH US
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />
        </div>

        <h2 className="text-center">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="mv-cta-line font-heading block text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-[#243B60] sm:text-[40px] md:text-[46px] lg:text-[50px]">
              Crafting Excellence
            </span>
          </span>
          <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="mv-cta-line font-heading block text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-[#38834B] sm:text-[40px] md:text-[46px] lg:text-[50px]">
              for Every Team.
            </span>
          </span>
        </h2>

        <p className="mv-cta-fade mt-3.5 max-w-[56ch] text-[15.5px] font-normal leading-[1.65] text-[#60656B] sm:text-[16.5px]">
          From custom team kits to large-scale institutional apparel, discover
          sportswear engineered with quality, integrity, and lasting comfort.
        </p>

        <div className="mv-cta-fade mt-6 flex flex-wrap items-center justify-center gap-5">
          <Link
            to="/products"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden bg-[#243B60] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E4EDE6]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-[#38834B] transition-transform duration-400 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
            />
            <span className="relative z-10">Explore Our Products</span>
            <ArrowUpRight
              size={17}
              strokeWidth={1.85}
              aria-hidden="true"
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            />
          </Link>

          <Link
            to="/contact"
            className="group relative inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#243B60] transition-colors duration-250 hover:text-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
          >
            <span>Get in Touch</span>
            <ArrowUpRight
              size={16}
              strokeWidth={1.85}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-1 left-0 h-[1.5px] w-full bg-[#243B60]/25 transition-colors duration-300 group-hover:bg-[#38834B]"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionCTA;
