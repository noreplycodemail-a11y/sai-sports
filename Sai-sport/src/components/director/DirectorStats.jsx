import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { DIRECTOR_STATS_DATA } from "../../data/directorData";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const DirectorStats = () => {
  const sectionRef = useRef(null);
  const countRefs = useRef({});

  useGsapContext(
    sectionRef,
    (sectionEl) => {
      const headerItems = selectInScope(sectionEl, ".dir-stats-header");
      const statItems = selectInScope(sectionEl, ".dir-stat-item");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 82%",
          once: true,
        },
      });

      if (headerItems.length) {
        tl.from(headerItems, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
        });
      }
      if (statItems.length) {
        tl.from(
          statItems,
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.18
        );
      }

      DIRECTOR_STATS_DATA.items.forEach((item) => {
        if (item.numericValue === null || !countRefs.current[item.id]) return;

        const counter = { val: 0 };
        tl.to(
          counter,
          {
            val: item.numericValue,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              const targetEl = countRefs.current[item.id];
              if (targetEl) {
                targetEl.textContent = Math.round(counter.val).toLocaleString(
                  "en-US"
                );
              }
            },
          },
          0.18
        );
      });
    },
    {
      onReducedMotion: () => {
        DIRECTOR_STATS_DATA.items.forEach((item) => {
          const targetEl = countRefs.current[item.id];
          if (targetEl) {
            targetEl.textContent = item.displayValue;
          }
        });
      },
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Manufacturing Capacity in Numbers"
      className="w-full overflow-hidden bg-[#142235] py-12 text-white md:py-14"
    >
      <div className="site-container">
        {/* Centered Header */}
        <div className="mb-9 text-center">
          <div className="dir-stats-header flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />
            <span className="text-[12px] font-semibold uppercase tracking-[3px] text-[#70B88A]">
              {DIRECTOR_STATS_DATA.eyebrow}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />
          </div>

          <h2 className="dir-stats-header font-heading mt-2.5 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[34px] lg:text-[38px]">
            {DIRECTOR_STATS_DATA.heading}
          </h2>
        </div>

        {/* Equal Three-Column Statistics */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-0">
          {DIRECTOR_STATS_DATA.items.map((item, idx) => (
            <div
              key={item.id}
              className={`dir-stat-item flex flex-col items-center justify-center text-center ${
                idx > 0
                  ? "border-t border-white/15 pt-6 sm:border-l sm:border-t-0 sm:px-6 sm:pt-0"
                  : "sm:px-6"
              }`}
            >
              <p className="font-heading text-[46px] font-extrabold leading-none tracking-[-0.03em] text-white tabular-nums sm:text-[52px] lg:text-[62px]">
                <span
                  ref={(el) => {
                    countRefs.current[item.id] = el;
                  }}
                >
                  {item.displayValue}
                </span>
              </p>

              <span
                aria-hidden="true"
                className="mt-3 mb-2 block h-[2px] w-8 bg-[#38834B]"
              />

              <p className="text-[14.5px] font-normal text-white/80 sm:text-[15.5px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DirectorStats;
