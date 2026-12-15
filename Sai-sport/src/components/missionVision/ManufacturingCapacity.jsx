import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const CAPACITY_STATS = [
  {
    id: "tracksuits",
    numericValue: 5000,
    displayValue: "5,000",
    label: "Tracksuits per Month",
  },
  {
    id: "tshirts",
    numericValue: 10000,
    displayValue: "10,000",
    label: "T-shirts per Month",
  },
];

const MANUFACTURING_PARAGRAPHS = [
  "Our manufacturing facility is equipped with cutting-edge machinery and staffed by highly skilled professionals, allowing us to produce up to 5,000 tracksuits and 10,000 t-shirts per month. This manufacturing capacity not only ensures that we can meet large-scale demand but also offers us the flexibility to handle custom orders, ensuring that clients get exactly what they need when they need it.",
  "Our production process is efficient and quality-driven, ensuring that every item that leaves our facility is crafted to meet international standards. We continually invest in the latest technology to enhance our manufacturing processes, improving both speed and quality, while also minimizing waste and ensuring sustainability.",
];

const ManufacturingCapacity = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const imageRevealRef = useRef(null);
  const imageScaleRef = useRef(null);
  const statsRef = useRef(null);
  const countRefs = useRef({});
  const editorialRef = useRef(null);

  useGsapContext(
    sectionRef,
    () => {
      // 1. Centered heading reveal
      const headerEl = headerRef.current;
      if (headerEl) {
        const eyebrow = selectInScope(headerEl, ".mfg-eyebrow");
        const headingPrimary = selectInScope(headerEl, ".mfg-heading-primary");
        const headingAccent = selectInScope(headerEl, ".mfg-heading-accent");
        const subtitle = selectInScope(headerEl, ".mfg-subtitle");

        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: headerEl,
            start: "top 85%",
            once: true,
          },
        });

        if (eyebrow.length) {
          headerTl.from(eyebrow, {
            y: 12,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
        if (headingPrimary.length) {
          headerTl.from(
            headingPrimary,
            {
              yPercent: 108,
              duration: 0.8,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.1
          );
        }
        if (headingAccent.length) {
          headerTl.from(
            headingAccent,
            {
              yPercent: 108,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.2
          );
        }
        if (subtitle.length) {
          headerTl.from(
            subtitle,
            {
              y: 14,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.32
          );
        }
      }

      // 2. Left-to-right masked panoramic image reveal
      const imageRevealEl = imageRevealRef.current;
      if (imageRevealEl) {
        const imgTl = gsap.timeline({
          scrollTrigger: {
            trigger: imageRevealEl,
            start: "top 84%",
            once: true,
          },
        });

        imgTl.fromTo(
          imageRevealEl,
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "power3.inOut",
            clearProps: "clipPath",
          },
          0
        );

        if (imageScaleRef.current) {
          imgTl.fromTo(
            imageScaleRef.current,
            { scale: 1.06 },
            {
              scale: 1,
              duration: 1.15,
              ease: "power3.out",
              clearProps: "transform",
            },
            0
          );
        }
      }

      // 3. Capacity count-up statistics triggered once on scroll
      const statsEl = statsRef.current;
      if (statsEl) {
        const statItems = selectInScope(statsEl, ".mfg-stat-item");
        const statsTl = gsap.timeline({
          scrollTrigger: {
            trigger: statsEl,
            start: "top 86%",
            once: true,
          },
        });

        if (statItems.length) {
          statsTl.from(
            statItems,
            {
              y: 20,
              opacity: 0,
              duration: 0.65,
              stagger: 0.14,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0
          );
        }

        CAPACITY_STATS.forEach((stat) => {
          if (!countRefs.current[stat.id]) return;

          const counter = { val: 0 };
          statsTl.to(
            counter,
            {
              val: stat.numericValue,
              duration: 1.6,
              ease: "power2.out",
              onUpdate: () => {
                const targetEl = countRefs.current[stat.id];
                if (targetEl) {
                  targetEl.textContent = Math.round(counter.val).toLocaleString(
                    "en-US"
                  );
                }
              },
            },
            0.08
          );
        });
      }

      // 4. Two-column paragraphs & closing tagline fade-up
      const editorialEl = editorialRef.current;
      if (editorialEl) {
        const fadeItems = selectInScope(editorialEl, ".mfg-fade-item");
        if (fadeItems.length) {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: editorialEl,
                start: "top 86%",
                once: true,
              },
            })
            .from(fadeItems, {
              y: 18,
              opacity: 0,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",
            });
        }
      }
    },
    {
      onReducedMotion: () => {
        CAPACITY_STATS.forEach((stat) => {
          const targetEl = countRefs.current[stat.id];
          if (targetEl) {
            targetEl.textContent = stat.displayValue;
          }
        });
      },
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our Manufacturing Strength"
      className="w-full overflow-hidden bg-[#142235] py-9 text-white md:py-11"
    >
      <div className="site-container">
        {/* Centered Heading Area */}
        <div ref={headerRef} className="mx-auto max-w-[760px] text-center">
          <div className="mfg-eyebrow mb-2 flex items-center justify-center gap-3.5 sm:gap-4">
            <span aria-hidden="true" className="h-px w-8 bg-[#38834B] sm:w-10" />
            <span className="text-[12px] font-semibold uppercase tracking-[3px] text-[#5AC475]">
              OUR MANUFACTURING STRENGTH
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-[#38834B] sm:w-10" />
          </div>

          <h2 className="text-center">
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span className="mfg-heading-primary font-heading block text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-[36px] md:text-[42px] lg:text-[46px] will-change-transform">
                Built for Scale.
              </span>
            </span>
            <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span className="mfg-heading-accent font-heading block text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-[#5AC475] sm:text-[36px] md:text-[42px] lg:text-[46px] will-change-transform">
                Crafted for Quality.
              </span>
            </span>
          </h2>

          <p className="mfg-subtitle mx-auto mt-1 max-w-[720px] text-[15px] font-normal leading-[1.6] text-white/75 sm:text-[16px]">
            Advanced technology, skilled craftsmanship and a commitment to
            sustainable manufacturing.
          </p>
        </div>

        {/* Panoramic Manufacturing Showcase Image */}
        <div
          ref={imageRevealRef}
          className="mt-6 h-[200px] w-full overflow-hidden sm:h-[240px] md:mt-7 md:h-[280px] lg:h-[310px]"
        >
          <img
            ref={imageScaleRef}
            src="/images/mission-bg.png"
            alt="Sai Sports India sportswear manufacturing facility floor with industrial stitching machines"
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-none object-cover object-center will-change-transform"
          />
        </div>

        {/* Equal-Width Production Capacity Statistics */}
        <div
          ref={statsRef}
          className="mt-6 border-b border-white/12 pb-6 md:mt-7 md:pb-7"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-0">
            {CAPACITY_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`mfg-stat-item flex flex-col items-center justify-center text-center ${
                  idx > 0
                    ? "border-t border-white/15 pt-5 sm:border-l sm:border-t-0 sm:px-8 sm:pt-0"
                    : "sm:px-8"
                }`}
              >
                <p className="font-heading text-[42px] font-extrabold leading-none tracking-[-0.03em] text-white tabular-nums sm:text-[48px] lg:text-[54px]">
                  <span
                    ref={(el) => {
                      countRefs.current[stat.id] = el;
                    }}
                  >
                    {stat.displayValue}
                  </span>
                </p>

                <span
                  aria-hidden="true"
                  className="mt-2.5 mb-2 block h-[2px] w-9 bg-[#38834B]"
                />

                <p className="text-[14.5px] font-normal text-white/75 sm:text-[15px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Two-Column Editorial Narrative & Closing Tagline */}
        <div ref={editorialRef} className="mt-6 md:mt-7">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 lg:gap-12">
            {MANUFACTURING_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className="mfg-fade-item text-[15px] font-normal leading-[1.7] text-white/75 sm:text-[15.5px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mfg-fade-item mt-6 flex flex-col items-center text-center md:mt-7">
            <span aria-hidden="true" className="mb-2.5 h-px w-10 bg-[#38834B]/70" />
            <p className="text-[12px] font-semibold uppercase tracking-[3px] text-[#5AC475]">
              Variety. Quality. Sustainability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingCapacity;
