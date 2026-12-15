import { useRef } from "react";
import { BadgeCheck, Cog, Handshake, Truck, Users } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const FEATURE_CARDS = [
  {
    id: "quality",
    title: "Quality Comes First",
    description: "Quality is our utmost priority on every order.",
    secondaryTitle: "Best Price Guaranteed",
    secondaryDescription:
      "Best price guaranteed according to the quality of fabric.",
    image: "/images/quality-pr0duct.jpg",
    alt: "Dark green high-performance sportswear fabric drape",
    imagePosition: "object-center",
    icon: BadgeCheck,
  },
  {
    id: "delivery",
    title: "Reliable Delivery",
    description: "We work purely to the client's delivery date requirement.",
    secondaryTitle: "Door-to-Door Delivery",
    secondaryDescription: "Delivered door-to-door all over India.",
    image: "/images/door-service.jpg",
    alt: "Folded collared polo shirts packed in dispatch boxes for delivery",
    imagePosition: "object-center",
    icon: Truck,
  },
];

const SUPPORT_CARDS = [
  {
    id: "equipment",
    title: "State-of-the-art Equipment",
    description:
      "Modern machinery for precise cutting, stitching and finishing on every garment.",
    background: "#E9EEF6",
    iconColor: "#243B60",
    icon: Cog,
  },
  {
    id: "team",
    title: "Expert Team",
    description:
      "A skilled team with years of experience in premium, durable fabrics and garments.",
    background: "#FAEFE5",
    iconColor: "#C96A22",
    icon: Users,
  },
  {
    id: "satisfaction",
    title: "Client Satisfaction",
    description:
      "Trusted for reliability, quality, service and timely delivery on every order.",
    background: "#EAF2E2",
    iconColor: "#38834B",
    icon: Handshake,
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);

  useGsapContext(
    sectionRef,
    () => {
      // 1. Section heading smooth bottom-to-top masked reveal
      const headerEl = headerRef.current;
      if (headerEl) {
        const eyebrow = selectInScope(headerEl, ".why-eyebrow");
        const headingLines = selectInScope(headerEl, ".why-heading-line");
        const headerDesc = selectInScope(headerEl, ".why-header-desc");

        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: headerEl,
            start: "top 88%",
            once: true,
          },
        });

        if (eyebrow.length) {
          headerTl.from(
            eyebrow,
            {
              y: 12,
              opacity: 0,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0
          );
        }

        if (headingLines.length) {
          headerTl.from(
            headingLines,
            {
              yPercent: 108,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.08
          );
        }

        if (headerDesc.length) {
          headerTl.from(
            headerDesc,
            {
              y: 16,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.22
          );
        }
      }

      // 2. Coordinated Bento Grid card choreography
      const gridEl = gridRef.current;
      const cards = cardRefs.current.filter(Boolean);
      if (gridEl && cards.length) {
        const gridTl = gsap.timeline({
          scrollTrigger: {
            trigger: gridEl,
            start: "top 85%",
            once: true,
          },
        });

        cards.forEach((cardEl, index) => {
          const baseTime = index * 0.15;
          const iconEl = selectInScope(cardEl, ".why-card-icon");
          const headingEl = selectInScope(cardEl, ".why-card-heading");
          const supportEls = selectInScope(cardEl, ".why-card-support");

          // Bottom-to-top card clip-path reveal
          gridTl.fromTo(
            cardEl,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath",
            },
            baseTime
          );

          // Icon drop-in with subtle back.out(1.4) settle
          if (iconEl.length) {
            gridTl.from(
              iconEl,
              {
                y: -45,
                opacity: 0,
                duration: 0.65,
                ease: "back.out(1.4)",
                clearProps: "transform,opacity",
              },
              baseTime + 0.22
            );
          }

          // Card heading masked bottom-to-top reveal after icon starts settling
          if (headingEl.length) {
            gridTl.from(
              headingEl,
              {
                yPercent: 108,
                opacity: 0,
                duration: 0.6,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              baseTime + 0.36
            );
          }

          // Descriptions & supporting content sequentially after heading
          if (supportEls.length) {
            gridTl.from(
              supportEls,
              {
                y: 14,
                opacity: 0,
                duration: 0.55,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              baseTime + 0.48
            );
          }
        });
      }
    },
    {
      onReducedMotion: (scopeEl) => {
        const targets = selectInScope(
          scopeEl,
          ".why-eyebrow, .why-heading-line, .why-header-desc, .why-bento-card, .why-card-icon, .why-card-heading, .why-card-support"
        );
        if (targets.length) {
          gsap.set(targets, { clearProps: "all" });
        }
      },
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Why Sai Sports India"
      className="w-full overflow-x-clip bg-white py-14 md:py-16 lg:py-20"
    >
      <div className="site-container">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="mb-9 flex flex-col gap-4 lg:mb-11 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
        >
          <div>
            <div className="why-eyebrow mb-3 flex items-center gap-3 will-change-transform">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#38834B]" />
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#38834B]">
                WHY SAI SPORTS INDIA
              </span>
            </div>

            <h2 className="font-heading text-[30px] font-extrabold uppercase leading-[1.06] tracking-[-0.025em] sm:text-[38px] md:text-[42px] lg:text-[46px]">
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span className="why-heading-line block text-[#243B60] will-change-transform">
                  AFFORDABLE STYLE.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span className="why-heading-line block text-[#38834B] will-change-transform">
                  QUALITY CRAFTSMANSHIP.
                </span>
              </span>
            </h2>
          </div>

          <p className="why-header-desc max-w-[390px] text-[15px] leading-[1.65] text-[#60656B] md:text-[15.5px] lg:pb-0.5">
            Consistent quality, guaranteed fair pricing, and reliable
            door-to-door delivery built around your schedule.
          </p>
        </div>

        {/* Bento Grid: Row 1 (2 Image Cards) + Row 2 (3 Pastel Cards) */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-[18px] md:grid-cols-6"
        >
          {/* Row 1 — Two Equal-Width Large Image Cards */}
          {FEATURE_CARDS.map((card, idx) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="why-bento-card group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[16px] bg-[#142438] p-6 text-white sm:min-h-[300px] md:col-span-3 lg:p-7"
              >
                {/* Full-Cover Background Image */}
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover ${card.imagePosition} transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                />

                {/* Subtle Dark Gradient Overlay for Crisp Readability */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#08131E]/92 via-[#08131E]/62 to-[#08131E]/28"
                />

                {/* Top-Left Icon Badge */}
                <div className="why-card-icon relative z-10 will-change-transform">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur-sm transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100">
                    <Icon size={21} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>

                {/* Bottom Card Text & Supporting Guarantee */}
                <div className="relative z-10 mt-6">
                  <div className="overflow-hidden pb-[0.08em] -mb-[0.08em]">
                    <h3 className="why-card-heading font-subheading text-[22px] font-bold leading-[1.2] tracking-[-0.015em] text-white lg:text-[25px]">
                      {card.title}
                    </h3>
                  </div>

                  <p className="why-card-support mt-1.5 max-w-[46ch] text-[13.5px] leading-[1.55] text-white/85 sm:text-[14px]">
                    {card.description}
                  </p>

                  <div className="why-card-support mt-3.5 border-t border-white/20 pt-3">
                    <h4 className="font-subheading text-[15px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#9CE2AE] sm:text-[16px]">
                      {card.secondaryTitle}
                    </h4>
                    <p className="mt-1 max-w-[46ch] text-[13px] leading-[1.5] text-white/80 sm:text-[13.5px]">
                      {card.secondaryDescription}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Row 2 — Three Equal-Width Minimal Pastel Cards */}
          {SUPPORT_CARDS.map((card, offsetIdx) => {
            const cardIdx = FEATURE_CARDS.length + offsetIdx;
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                ref={(el) => {
                  cardRefs.current[cardIdx] = el;
                }}
                style={{ backgroundColor: card.background }}
                className="why-bento-card group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[16px] p-6 sm:min-h-[220px] md:col-span-2 lg:p-7"
              >
                {/* Top-Left Large Colored Icon */}
                <div
                  style={{ color: card.iconColor }}
                  className="why-card-icon will-change-transform"
                >
                  <div className="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100">
                    <Icon size={40} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                </div>

                {/* Bottom Card Title & Description */}
                <div className="mt-6">
                  <div className="overflow-hidden pb-[0.08em] -mb-[0.08em]">
                    <h3 className="why-card-heading font-subheading text-[19px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#243B60] lg:text-[21px]">
                      {card.title}
                    </h3>
                  </div>

                  <p className="why-card-support mt-2 text-[13.5px] leading-[1.55] text-[#4E5964] sm:text-[14px]">
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
