import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const MISSION_PARAGRAPHS = [
  "Our mission at Sai Sports is to deliver exceptional sportswear and activewear products that meet the diverse needs of athletes. We believe in forging strong connections with our customers, listening to their needs, and continuously improving our products based on their feedback.",
  "Our goal is to become a trusted partner in every athlete's journey, providing them with the gear they need to excel, while upholding a legacy of integrity, innovation, and excellence in every stitch.",
];

const MissionSection = () => {
  const sectionRef = useRef(null);
  const imageRevealRef = useRef(null);
  const imageScaleRef = useRef(null);

  useGsapContext(sectionRef, (sectionEl) => {
    const eyebrow = selectInScope(sectionEl, ".mission-eyebrow");
    const headingPrimary = selectInScope(sectionEl, ".mission-heading-primary");
    const headingAccent = selectInScope(sectionEl, ".mission-heading-accent");
    const divider = selectInScope(sectionEl, ".mission-divider");
    const paragraphs = selectInScope(sectionEl, ".mission-paragraph");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 82%",
        once: true,
      },
    });

    if (imageRevealRef.current) {
      tl.fromTo(
        imageRevealRef.current,
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "power3.inOut",
          clearProps: "clipPath",
        },
        0
      );
    }

    if (imageScaleRef.current) {
      tl.fromTo(
        imageScaleRef.current,
        { scale: 1.06 },
        {
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          clearProps: "transform",
        },
        0
      );
    }

    if (eyebrow.length) {
      tl.from(
        eyebrow,
        {
          y: 12,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.12
      );
    }
    if (headingPrimary.length) {
      tl.from(
        headingPrimary,
        {
          yPercent: 108,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.18
      );
    }
    if (headingAccent.length) {
      tl.from(
        headingAccent,
        {
          yPercent: 108,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.28
      );
    }
    if (divider.length) {
      tl.from(
        divider,
        {
          scaleX: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.38
      );
    }
    if (paragraphs.length) {
      tl.from(
        paragraphs,
        {
          y: 14,
          opacity: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.44
      );
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Our Mission"
      className="w-full overflow-x-clip bg-[#F0F4F1]"
    >
      <div className="flex flex-col lg:min-h-[470px] lg:flex-row lg:items-stretch">
        {/* Left 45% Full-Bleed Image Column */}
        <div
          ref={imageRevealRef}
          className="relative h-[270px] w-full shrink-0 overflow-hidden sm:h-[300px] lg:h-auto lg:w-[45%]"
        >
          <img
            ref={imageScaleRef}
            src="/images/mission-vision/mission.webp"
            alt="Athletes training in Sai Sports tracksuits on an outdoor running track"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full rounded-none object-cover object-[center_18%]"
          />
        </div>

        {/* Right 55% Editorial Content Column */}
        <div className="flex w-full items-center px-5 py-8 sm:px-8 sm:py-9 lg:w-[55%] lg:px-12 lg:py-9 xl:px-14">
          <div className="w-full max-w-[600px]">
            <p className="mission-eyebrow mb-2.5 text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
              01 / OUR MISSION
            </p>

            <h2>
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="mission-heading-primary font-heading block text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#243B60] sm:text-[36px] lg:text-[42px]">
                  Empowering
                </span>
              </span>
              <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="mission-heading-accent font-heading block text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#38834B] sm:text-[36px] lg:text-[42px]">
                  Every Athlete.
                </span>
              </span>
            </h2>

            {/* Short Thin Green Divider */}
            <span
              aria-hidden="true"
              className="mission-divider mt-1.5 mb-4 block h-[2px] w-11 origin-left bg-[#38834B]"
            />

            {/* Mission Paragraphs */}
            <div className="space-y-4">
              {MISSION_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="mission-paragraph text-[15px] font-normal leading-[1.7] text-[#60656B] sm:text-[15.5px] lg:text-[16px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
