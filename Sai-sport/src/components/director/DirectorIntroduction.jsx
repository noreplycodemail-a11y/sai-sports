import { useRef } from "react";
import { Eye, Flag, Users } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { DIRECTOR_INTRO_DATA } from "../../data/directorData";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const INTRO_VALUES = [
  { id: "belief", label: "BELIEF", Icon: Flag },
  { id: "vision", label: "VISION", Icon: Eye },
  { id: "leadership", label: "LEADERSHIP", Icon: Users },
];

const DirectorIntroduction = () => {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (sectionEl) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 85%",
          once: true,
        },
      });

      const headingPrimary = selectInScope(
        sectionEl,
        ".dir-intro-heading-primary"
      );
      const headingAccent = selectInScope(
        sectionEl,
        ".dir-intro-heading-accent"
      );
      const divider = selectInScope(sectionEl, ".dir-intro-divider");
      const description = selectInScope(sectionEl, ".dir-intro-description");
      const valuesBox = selectInScope(sectionEl, ".dir-intro-values-box");
      const valueItems = selectInScope(sectionEl, ".dir-intro-value-item");

      if (headingPrimary.length) {
        tl.from(
          headingPrimary,
          {
            yPercent: 108,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.06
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
            y: 18,
            opacity: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.32
        );
      }

      if (valuesBox.length) {
        tl.fromTo(
          valuesBox,
          { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
          },
          0.42
        );
      }

      if (valueItems.length) {
        tl.from(
          valueItems,
          {
            y: 10,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.55"
        );
      }
    },
    {
      onReducedMotion: (scopeEl) => {
        const els = selectInScope(
          scopeEl,
          ".dir-intro-heading-primary, .dir-intro-heading-accent, .dir-intro-divider, .dir-intro-description, .dir-intro-values-box, .dir-intro-value-item"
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
      aria-label="Founder Introduction"
      className="w-full overflow-hidden bg-white py-10 md:py-12 lg:py-[56px]"
    >
      <div className="site-container flex flex-col items-center text-center">
        {/* Two-Line Centered Editorial Heading */}
        <h2 className="text-center">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="dir-intro-heading-primary font-heading block text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[40px] md:text-[46px] lg:text-[50px] will-change-transform">
              {DIRECTOR_INTRO_DATA.headingPrimary}
            </span>
          </span>
          <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="dir-intro-heading-accent font-heading block text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-[#38834B] sm:text-[40px] md:text-[46px] lg:text-[50px] will-change-transform">
              {DIRECTOR_INTRO_DATA.headingAccent}
            </span>
          </span>
        </h2>

        {/* Short Thin Green Divider Below Heading */}
        <span
          aria-hidden="true"
          className="dir-intro-divider mx-auto mt-4 mb-5 block h-[2px] w-12 origin-left bg-[#38834B] will-change-transform"
        />

        {/* Centered Description Paragraph (~1000px max width) */}
        <p className="dir-intro-description mx-auto max-w-[1000px] text-[16.5px] font-normal leading-[1.75] text-[#60656B] sm:text-[18px] lg:text-[19px]">
          {DIRECTOR_INTRO_DATA.description}
        </p>

        {/* Single Centered Belief, Vision & Leadership Container */}
        <div className="dir-intro-values-box mx-auto mt-7 w-full max-w-[820px] rounded-[14px] border border-[#38834B]/20 bg-[#F3F8F4] shadow-[0_6px_22px_-8px_rgba(36,59,96,0.08)] transition-[box-shadow,border-color] duration-300 hover:border-[#38834B]/35 hover:shadow-[0_12px_28px_-8px_rgba(36,59,96,0.14)] motion-reduce:transition-none md:mt-8">
          <div className="grid grid-cols-1 divide-y divide-[#38834B]/18 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {INTRO_VALUES.map(({ id, label, Icon }) => (
              <div
                key={id}
                className="dir-intro-value-item group/val flex items-center justify-center gap-3 px-5 py-3.5 sm:py-4"
              >
                <Icon
                  size={19}
                  strokeWidth={1.85}
                  aria-hidden="true"
                  className="shrink-0 text-[#38834B] transition-transform duration-250 ease-out group-hover/val:scale-115 motion-reduce:transition-none motion-reduce:group-hover/val:scale-100"
                />
                <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#243B60] transition-colors duration-250 group-hover/val:text-[#38834B] sm:text-[14px] motion-reduce:transition-none">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DirectorIntroduction;
