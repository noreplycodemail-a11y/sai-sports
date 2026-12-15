import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const SEASONAL_COLLECTIONS = [
  {
    id: "summer-collection",
    path: "/products/summer",
    eyebrow: "01 — WARM WEATHER ESSENTIALS",
    title: "Summer Collection",
    image: "/images/products/summer.jpg",
    imageAlt:
      "Summer Collection — Breathable dark green polo T-shirt and athletic shorts",
    imageFitClass: "object-cover object-center",
    imageFrameBgClass: "bg-[#143329]",
    bgClass: "bg-[#1C4437]",
    eyebrowColorClass: "text-[#8EE0A2]",
    slideClass: "collection-card-left",
  },
  {
    id: "winter-collection",
    path: "/products/winter",
    eyebrow: "02 — COLD WEATHER ESSENTIALS",
    title: "Winter Collection",
    image: "/images/products/winter.jpg",
    imageAlt:
      "Winter Collection — Insulated navy jacket and winter cap Outerwear",
    imageFitClass: "object-contain object-center",
    imageFrameBgClass:
      "bg-[linear-gradient(180deg,#CFCFCC_0%,#D9D9D7_50%,#D1D1CF_100%)]",
    bgClass: "bg-[#172337]",
    eyebrowColorClass: "text-[#9AB7E4]",
    slideClass: "collection-card-right",
  },
];

const CollectionNavigation = ({ id = "product-categories" }) => {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (rootEl) => {
      const eyebrow = selectInScope(rootEl, ".collection-nav-eyebrow");
      const title = selectInScope(rootEl, ".collection-nav-title");
      const leftCard = selectInScope(rootEl, ".collection-card-left");
      const rightCard = selectInScope(rootEl, ".collection-card-right");
      const imageCurtains = selectInScope(rootEl, ".collection-image-curtain");
      const imageZoomTargets = selectInScope(rootEl, ".collection-image-zoom");
      const pricingLink = selectInScope(rootEl, ".collection-pricing-link");
      const pricingArrow = selectInScope(rootEl, ".collection-pricing-arrow");

      const arrowNudge = pricingArrow.length
        ? gsap.to(pricingArrow, {
          y: 3.5,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          paused: true,
        })
        : null;

      if (imageCurtains.length) {
        gsap.set(imageCurtains, { scaleY: 1 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootEl,
          start: "top 90%",
          once: true,
        },
        onComplete: () => {
          arrowNudge?.play();
        },
      });

      if (eyebrow.length) {
        tl.from(
          eyebrow,
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0
        );
      }

      if (title.length) {
        tl.from(
          title,
          {
            yPercent: 108,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.08
        );
      }

      if (leftCard.length) {
        tl.from(
          leftCard,
          {
            x: -44,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.18
        );
      }

      if (rightCard.length) {
        tl.from(
          rightCard,
          {
            x: 44,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.18
        );
      }

      if (imageCurtains.length) {
        tl.to(
          imageCurtains,
          {
            scaleY: 0,
            duration: 0.82,
            stagger: 0.1,
            ease: "power3.inOut",
            clearProps: "transform",
          },
          0.22
        );
      }

      if (imageZoomTargets.length) {
        tl.from(
          imageZoomTargets,
          {
            scale: 1.07,
            duration: 0.92,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.22
        );
      }

      if (pricingLink.length) {
        tl.from(
          pricingLink,
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.5
        );
      }
    },
    {
      onReducedMotion: (rootEl) => {
        const targets = selectInScope(
          rootEl,
          ".collection-nav-eyebrow, .collection-nav-title, .collection-card-left, .collection-card-right, .collection-image-curtain, .collection-image-zoom, .collection-pricing-link, .collection-pricing-arrow"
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
      id={id}
      aria-label="Seasonal Collection Navigation"
      className="w-full scroll-mt-28 overflow-x-clip bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="site-container">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-[640px] text-center">
          <p className="collection-nav-eyebrow font-heading text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#38834B] sm:text-[12px]">
            DISCOVER OUR RANGE
          </p>

          <h2 className="mt-2 font-heading text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[36px] lg:text-[42px]">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="collection-nav-title block will-change-transform">
                Explore Our{" "}
                <span className="text-[#38834B]">Collections.</span>
              </span>
            </span>
          </h2>
        </div>

        {/* Two Equal-Width Side-by-Side Collection Cards */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 sm:mt-9 md:grid-cols-2 lg:gap-8">
          {SEASONAL_COLLECTIONS.map((card) => (
            <Link
              key={card.id}
              to={card.path}
              aria-label={`View ${card.title}`}
              className={`${card.slideClass} ${card.bgClass} group flex h-full flex-col rounded-[12px] p-3.5 transition-shadow duration-300 hover:shadow-[0_16px_32px_-14px_rgba(16,38,56,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2 sm:p-4`}
            >
              {/* Separate Padded 16:9 Image Container */}
              <div
                className={`relative aspect-video w-full shrink-0 overflow-hidden rounded-[9px] ${card.imageFrameBgClass}`}
              >
                <div className="collection-image-zoom h-full w-full will-change-transform">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="eager"
                    decoding="async"
                    className={`h-full w-full ${card.imageFitClass} transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none`}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className={`collection-image-curtain ${card.bgClass} pointer-events-none absolute inset-0 origin-top scale-y-0 will-change-transform`}
                />
              </div>

              {/* Separate Solid-Background Content Container */}
              <div className="pointer-events-none flex flex-1 flex-col justify-end px-1.5 pt-4 pb-1 sm:px-2 sm:pt-[18px] sm:pb-1.5">
                <p
                  className={`font-heading text-[10px] font-semibold uppercase tracking-[0.12em] sm:text-[10.5px] sm:tracking-[0.14em] lg:text-[11px] lg:tracking-[0.18em] ${card.eyebrowColorClass}`}
                >
                  {card.eyebrow}
                </p>

                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <h3 className="font-heading text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-white md:text-[21px] lg:text-[26px] xl:text-[28px]">
                    {card.title}
                  </h3>

                  <ArrowUpRight
                    size={22}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="pointer-events-none shrink-0 text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Centered Green Pricing & MOQ Anchor Link */}
        <div className="mt-7 flex justify-center sm:mt-8">
          <a
            href="#pricing-moq"
            className="collection-pricing-link group inline-flex items-center gap-2 font-heading text-[14.5px] font-semibold tracking-[0.01em] text-[#38834B] transition-colors duration-250 hover:text-[#243B60] focus:outline-none focus-visible:rounded-[4px] focus-visible:ring-2 focus-visible:ring-[#38834B] sm:text-[15px]"
          >
            <span className="pointer-events-none relative pb-0.5">
              View Pricing &amp; MOQ
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[#243B60] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </span>
            <ArrowDown
              size={16}
              strokeWidth={2.2}
              aria-hidden="true"
              className="collection-pricing-arrow pointer-events-none transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CollectionNavigation;
