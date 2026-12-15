import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, ArrowUpRight } from "lucide-react";

import AnimatedTailor from "./AnimatedTailor";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const DIRECT_CV_EMAIL = "puri.saisports@gmail.com";

const CareerIntroduction = () => {
  const introRef = useRef(null);

  useGsapContext(
    introRef,
    (rootEl) => {
      const revealEls = selectInScope(rootEl, ".career-intro-reveal");
      if (!revealEls.length) return;

      gsap.from(revealEls, {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: rootEl,
          start: "top 88%",
          once: true,
        },
      });
    },
    {
      onReducedMotion: (rootEl) => {
        const revealEls = selectInScope(rootEl, ".career-intro-reveal");
        if (revealEls.length) {
          gsap.set(revealEls, { clearProps: "all" });
        }
      },
    }
  );

  return (
    <div ref={introRef} className="flex flex-col">
      {/* Eyebrow & Heading */}
      <div className="career-intro-reveal">
        <div className="inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-[2px] w-7 shrink-0 rounded-full bg-[#38834B]"
          />
          <span className="font-heading text-[12px] font-bold uppercase tracking-[0.2em] text-[#38834B]">
            WE&apos;RE HIRING
          </span>
        </div>

        <h2 className="mt-2 font-heading text-[32px] font-bold leading-[1.06] tracking-[-0.025em] text-[#243B60] sm:text-[38px] lg:text-[46px]">
          <span className="block">Build Your Future.</span>
          <span className="block text-[#38834B]">Grow With Us.</span>
        </h2>
      </div>

      {/* Supporting Description */}
      <p className="career-intro-reveal mt-2.5 max-w-[600px] text-[14.5px] leading-[1.64] text-[#526071] sm:text-[15px]">
        Are you passionate about sports and ready to take your career to the
        next level? Join our dynamic team at Sai Sports India and become part
        of a supportive environment where talent, creativity, and dedication
        come together.
      </p>

      {/* Custom SVG Vector Tailor Illustration */}
      <div className="mt-2.5 mb-2">
        <AnimatedTailor />
      </div>

      {/* Direct CV Email */}
      <div className="career-intro-reveal mt-1.5 border-t border-[#243B60]/10 pt-3">
        <p className="text-[12.5px] font-medium tracking-[0.01em] text-[#687787]">
          Send your CV directly
        </p>

        <a
          href={`mailto:${DIRECT_CV_EMAIL}`}
          className="group mt-1.5 inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#243B60] transition-colors duration-300 hover:text-[#38834B] focus:outline-none focus-visible:rounded-[4px] focus-visible:ring-2 focus-visible:ring-[#38834B]"
        >
          <span className="pointer-events-none flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF4EC] text-[#38834B] transition-colors duration-300 group-hover:bg-[#38834B] group-hover:text-white">
            <Mail className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="pointer-events-none relative pb-0.5">
            {DIRECT_CV_EMAIL}
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[#38834B] transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
          </span>
          <ArrowUpRight
            className="pointer-events-none h-4 w-4 text-[#38834B] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
};

export default CareerIntroduction;
