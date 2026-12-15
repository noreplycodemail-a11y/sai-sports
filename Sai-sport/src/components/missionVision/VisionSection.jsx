import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const VISION_PARAGRAPHS = [
  "At Sai Sports, our vision is to become a global leader in innovative and sustainable sportswear manufacturing. We aim to empower athletes, enthusiasts, and everyday individuals by providing high-quality, durable, and stylish fabric solutions that enhance performance and inspire confidence.",
  "We strive to build a future where our products are synonymous with excellence, innovation, and environmental responsibility in the sportswear industry.",
];

const VisionSection = () => {
  const sectionRef = useRef(null);
  const imageRevealRef = useRef(null);
  const imageScaleRef = useRef(null);

  useGsapContext(sectionRef, (sectionEl) => {
    const eyebrow = selectInScope(sectionEl, ".vision-eyebrow");
    const headingPrimary = selectInScope(sectionEl, ".vision-heading-primary");
    const headingAccent = selectInScope(sectionEl, ".vision-heading-accent");
    const divider = selectInScope(sectionEl, ".vision-divider");
    const paragraphs = selectInScope(sectionEl, ".vision-paragraph");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 82%",
        once: true,
      },
    });

    // Right-to-left masked image reveal
    if (imageRevealRef.current) {
      tl.fromTo(
        imageRevealRef.current,
        { clipPath: "inset(0% 0% 0% 100%)" },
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
      aria-label="Our Vision"
      className="w-full overflow-x-clip bg-white"
    >
      <div className="flex flex-col lg:min-h-[470px] lg:flex-row lg:items-stretch">
        {/* Left 55% Editorial Content Column (second on mobile) */}
        <div className="order-2 flex w-full items-center px-5 py-8 sm:px-8 sm:py-9 lg:order-1 lg:w-[55%] lg:py-9 lg:pl-14 lg:pr-12 xl:pl-16 xl:pr-14">
          <div className="w-full max-w-[600px]">
            <p className="vision-eyebrow mb-2.5 text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
              02 / OUR VISION
            </p>

            <h2>
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="vision-heading-primary font-heading block text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#243B60] sm:text-[36px] lg:text-[42px]">
                  Shaping the Future
                </span>
              </span>
              <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="vision-heading-accent font-heading block text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#38834B] sm:text-[36px] lg:text-[42px]">
                  of Sportswear.
                </span>
              </span>
            </h2>

            {/* Minimal Green Horizontal Divider */}
            <span
              aria-hidden="true"
              className="vision-divider mt-1.5 mb-4 block h-[2px] w-11 origin-left bg-[#38834B]"
            />

            {/* Vision Paragraphs */}
            <div className="space-y-4">
              {VISION_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="vision-paragraph text-[15px] font-normal leading-[1.7] text-[#60656B] sm:text-[15.5px] lg:text-[16px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right 45% Full-Bleed Image Column (first on mobile) */}
        <div
          ref={imageRevealRef}
          className="order-1 relative h-[270px] w-full shrink-0 overflow-hidden sm:h-[300px] lg:order-2 lg:h-auto lg:w-[45%]"
        >
          <img
            ref={imageScaleRef}
            src="/images/mission-vision/vision.webp"
            alt="Craftsman inspecting breathable navy and green sportswear performance fabric alongside design sketches"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full rounded-none object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
