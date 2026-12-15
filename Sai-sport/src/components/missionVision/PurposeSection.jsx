import { useRef } from "react";
import { Award, Lightbulb, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const PURPOSE_PILLARS = [
  { id: "quality", label: "Quality", Icon: ShieldCheck },
  { id: "innovation", label: "Innovation", Icon: Lightbulb },
  { id: "excellence", label: "Excellence", Icon: Award },
];

const PurposeSection = () => {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (sectionEl) => {
      const headingPrimary = selectInScope(
        sectionEl,
        ".purpose-heading-primary"
      );
      const headingAccent = selectInScope(sectionEl, ".purpose-heading-accent");
      const divider = selectInScope(sectionEl, ".purpose-divider");
      const description = selectInScope(sectionEl, ".purpose-description");
      const strip = selectInScope(sectionEl, ".purpose-strip");
      const pillars = selectInScope(sectionEl, ".purpose-pillar");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 88%",
          once: true,
        },
      });

      if (headingPrimary.length) {
        tl.from(
          headingPrimary,
          {
            yPercent: 108,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.05
        );
      }
      if (headingAccent.length) {
        tl.from(
          headingAccent,
          {
            yPercent: 108,
            duration: 0.82,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.16
        );
      }
      if (divider.length) {
        tl.from(
          divider,
          {
            scaleX: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.26
        );
      }
      if (description.length) {
        tl.from(
          description,
          {
            y: 16,
            opacity: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.32
        );
      }
      if (strip.length) {
        tl.from(
          strip,
          {
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "opacity",
          },
          0.42
        );
      }
      if (pillars.length) {
        tl.from(
          pillars,
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.48
        );
      }
    },
    {
      onReducedMotion: (scopeEl) => {
        const els = selectInScope(
          scopeEl,
          ".purpose-heading-primary, .purpose-heading-accent, .purpose-divider, .purpose-description, .purpose-strip, .purpose-pillar"
        );
        if (els.length) {
          gsap.set(els, { clearProps: "all" });
        }
      },
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our Purpose"
      className="w-full overflow-hidden bg-white py-10 md:py-12 lg:py-[50px]"
    >
      <div className="site-container flex flex-col items-center text-center">
        {/* Two-Line Editorial Heading */}
        <h2 className="text-center">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="purpose-heading-primary font-heading block text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#243B60] sm:text-[36px] md:text-[42px] lg:text-[44px] will-change-transform">
              Driven by Purpose.
            </span>
          </span>
          <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="purpose-heading-accent font-heading block text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#38834B] sm:text-[36px] md:text-[42px] lg:text-[44px] will-change-transform">
              Inspired by Possibilities.
            </span>
          </span>
        </h2>

        {/* Short Elegant Green Horizontal Divider Below Heading */}
        <span
          aria-hidden="true"
          className="purpose-divider mx-auto mt-3 mb-4 block h-[2px] w-12 origin-left bg-[#38834B] will-change-transform"
        />

        {/* Centered Description (~900–1000px max width, 18–20px desktop) */}
        <p className="purpose-description mx-auto max-w-[960px] text-[16px] font-normal leading-[1.68] text-[#60656B] sm:text-[18px] lg:text-[19px]">
          At Sai Sports India, we believe in empowering individuals through
          quality, innovation, and a commitment to excellence in every stitch.
        </p>

        {/* Minimal Horizontal Quality, Innovation & Excellence Strip */}
        <div className="purpose-strip mx-auto mt-6 w-full max-w-[900px] border-y border-[#243B60]/12 py-3.5 sm:py-4">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
            {PURPOSE_PILLARS.map(({ id, label, Icon }) => (
              <div
                key={id}
                className="purpose-pillar group/pillar flex flex-col items-center text-center"
              >
                <Icon
                  size={22}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-[#38834B] transition-transform duration-350 ease-out group-hover/pillar:-translate-y-[5px] group-hover/pillar:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover/pillar:translate-y-0 motion-reduce:group-hover/pillar:scale-100"
                />
                <span className="mt-1.5 text-[15px] font-semibold tracking-[0.02em] text-[#243B60] transition-colors duration-350 group-hover/pillar:text-[#38834B] sm:text-[16px] motion-reduce:transition-none">
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1.5 block h-[2px] w-7 origin-center rounded-full bg-[#38834B] transition-transform duration-350 ease-out group-hover/pillar:scale-x-150 motion-reduce:transition-none motion-reduce:group-hover/pillar:scale-x-100"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PurposeSection;
