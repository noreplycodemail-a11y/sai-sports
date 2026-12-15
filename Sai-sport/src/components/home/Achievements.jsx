import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HEADING_LINES = [
  { text: "Beyond Style.", accent: false },
  { text: "Built on Expertise.", accent: true },
];

const STATS = [
  {
    value: 5,
    decimals: 0,
    suffix: "L+",
    label: "Clients Served",
  },
  {
    value: 20,
    decimals: 0,
    suffix: "K+",
    label: "Projects Completed",
  },
  {
    value: 4.8,
    decimals: 1,
    suffix: "+",
    label: "Customer Reviews",
  },
  {
    value: 50,
    decimals: 0,
    suffix: "+",
    label: "Product Variety",
  },
];

const Achievements = () => {
  const sectionRef = useRef(null);
  const heroNumRef = useRef(null);
  const statNumRefs = useRef([]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const select = gsap.utils.selector(sectionRef);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // Small heading
      tl.from(
        select(".ach-eyebrow"),
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        0
      );

      // Oversized 22+ masked reveal + count-up
      tl.from(
        select(".ach-hero-num-wrap"),
        {
          yPercent: 105,
          opacity: 0,
          duration: 0.9,
          ease: "power4.out",
        },
        0.05
      );

      const heroCounter = { val: 0 };
      tl.to(
        heroCounter,
        {
          val: 22,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            if (heroNumRef.current) {
              heroNumRef.current.textContent = String(
                Math.round(heroCounter.val)
              );
            }
          },
        },
        0.08
      );

      tl.from(
        select(".ach-hero-label"),
        {
          y: 16,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        0.22
      );

      // Character-by-character heading reveal
      tl.from(
        select(".ach-char"),
        {
          yPercent: 110,
          opacity: 0,
          duration: 0.65,
          stagger: 0.025,
          ease: "power3.out",
        },
        0.12
      );

      // Description fade-up
      tl.from(
        select(".ach-desc"),
        {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        0.42
      );

      // Horizontal dividers left-to-right
      tl.from(
        select(".ach-divider"),
        {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.85,
          stagger: 0.16,
          ease: "power3.inOut",
        },
        0.35
      );

      // Four statistics sequential reveal + staggered count-up
      tl.from(
        select(".ach-stat"),
        {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power3.out",
        },
        0.52
      );

      STATS.forEach((stat, index) => {
        const counter = { val: 0 };
        tl.to(
          counter,
          {
            val: stat.value,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
              const el = statNumRefs.current[index];
              if (!el) return;
              el.textContent =
                stat.decimals > 0
                  ? counter.val.toFixed(stat.decimals)
                  : String(Math.round(counter.val));
            },
          },
          0.56 + index * 0.12
        );
      });

      // Bottom tagline
      tl.from(
        select(".ach-tagline"),
        {
          y: 16,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        0.85
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Sai Sports Achievements"
      className="bg-[#E5EDE5] py-12 md:py-14 lg:py-[56px] overflow-x-clip"
    >
      <div className="site-container">
        {/* Upper Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-8 lg:gap-14 items-end">
          {/* Left: Oversized 22+ Years of Experience */}
          <div>
            <div className="overflow-hidden">
              <div className="ach-hero-num-wrap inline-flex items-baseline font-heading font-black text-[#38834B] text-[104px] sm:text-[132px] md:text-[152px] lg:text-[164px] xl:text-[180px] leading-[0.88] tracking-[-0.04em] tabular-nums">
                <span ref={heroNumRef}>22</span>
                <span>+</span>
              </div>
            </div>

            <p className="ach-hero-label mt-3 text-[11px] md:text-xs font-semibold tracking-[0.26em] uppercase text-[#243B60]">
              YEARS OF EXPERIENCE
            </p>
          </div>

          {/* Right: Heading & Description */}
          <div>
            <div className="ach-eyebrow flex items-center gap-3 mb-4">
              <span className="w-10 h-[2px] bg-[#38834B]" aria-hidden="true" />
              <span className="text-[#38834B] text-xs font-semibold uppercase tracking-[3px]">
                THE SAI SPORTS LEGACY
              </span>
            </div>

            <h2
              aria-label="Beyond Style. Built on Expertise."
              className="font-heading font-extrabold text-[32px] sm:text-[40px] md:text-[46px] lg:text-[52px] leading-[1.08] tracking-[-0.025em]"
            >
              {HEADING_LINES.map((line, lineIdx) => {
                const words = line.text.split(" ");
                return (
                  <span
                    key={lineIdx}
                    aria-hidden="true"
                    className={`block ${
                      line.accent ? "text-[#38834B]" : "text-[#243B60]"
                    }`}
                  >
                    {words.map((word, wordIdx) => (
                      <span
                        key={wordIdx}
                        className={`inline-block whitespace-nowrap ${
                          wordIdx < words.length - 1 ? "mr-[0.25em]" : ""
                        }`}
                      >
                        {Array.from(word).map((char, charIdx) => (
                          <span
                            key={charIdx}
                            className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
                          >
                            <span className="ach-char inline-block will-change-transform">
                              {char}
                            </span>
                          </span>
                        ))}
                      </span>
                    ))}
                  </span>
                );
              })}
            </h2>

            <p className="ach-desc mt-4 md:mt-5 text-[#4B5550] text-sm md:text-base leading-relaxed max-w-[54ch]">
              Transforming ideas into high-quality custom garments through
              expert craftsmanship, innovative designs and personalized
              manufacturing solutions.
            </p>
          </div>
        </div>

        {/* Horizontal Divider Below Upper Content */}
        <div className="ach-divider my-8 md:my-10 h-px w-full bg-[#B8C9BB]" />

        {/* Four Achievements Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => {
            const borderClasses =
              index === 0
                ? "pr-5 pb-6 lg:pb-0 lg:pr-8"
                : index === 1
                ? "border-l border-[#B8C9BB] pl-5 pb-6 lg:pb-0 lg:px-8"
                : index === 2
                ? "border-t border-[#B8C9BB] pt-6 pr-5 lg:border-t-0 lg:pt-0 lg:border-l lg:border-[#B8C9BB] lg:px-8"
                : "border-t border-l border-[#B8C9BB] pt-6 pl-5 lg:border-t-0 lg:pt-0 lg:pl-8";

            return (
              <div key={stat.label} className={`ach-stat ${borderClasses}`}>
                <p className="font-heading font-extrabold text-[36px] sm:text-[42px] lg:text-[48px] leading-none tracking-[-0.03em] text-[#243B60] tabular-nums">
                  <span
                    ref={(el) => {
                      statNumRefs.current[index] = el;
                    }}
                  >
                    {stat.decimals > 0
                      ? stat.value.toFixed(stat.decimals)
                      : stat.value}
                  </span>
                  <span className="text-[#38834B]">{stat.suffix}</span>
                </p>

                <p className="mt-2.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] uppercase text-[#4B5550]">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Divider & Tagline */}
        <div className="ach-divider mt-8 md:mt-10 h-px w-full bg-[#B8C9BB]" />

        <div className="pt-5">
          <p className="ach-tagline text-[11px] md:text-xs font-semibold tracking-[0.28em] uppercase text-[#243B60]/75">
            CRAFTING EXCELLENCE SINCE 2003
          </p>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
