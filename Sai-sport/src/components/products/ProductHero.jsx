import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import gsap from "gsap";

import { HERO_RACK_PRODUCTS } from "../../data/heroRackProducts";
import { getLenis } from "../../hooks/useLenis";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

const AUTOPLAY_INTERVAL_MS = 4500;

const getRelativeOffset = (index, active, total) => {
  let diff = index - active;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
};

const getSlotMetrics = (rel, stageWidth) => {
  const isCompact = stageWidth < 480;
  const sideOffset = isCompact
    ? Math.round(stageWidth * 0.36)
    : stageWidth < 680
      ? Math.round(stageWidth * 0.31)
      : Math.round(stageWidth * 0.305);
  const offstageOffset = Math.round(stageWidth * 0.62);

  if (rel === 0) {
    return { x: 0, scale: 1, opacity: 1, zIndex: 30 };
  }
  if (rel === -1) {
    return { x: -sideOffset, scale: 0.7, opacity: 0.62, zIndex: 20 };
  }
  if (rel === 1) {
    return { x: sideOffset, scale: 0.7, opacity: 0.62, zIndex: 20 };
  }
  const sign = rel < 0 ? -1 : 1;
  return {
    x: sign * offstageOffset,
    scale: 0.52,
    opacity: 0,
    zIndex: 5,
  };
};

const smoothScrollToElementId = (targetId) => {
  const target = document.getElementById(targetId);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, {
      offset: -85,
      immediate: prefersReducedMotion,
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY - 85;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
};

/**
 * Products page hero combining editorial typography on the left with a GSAP-driven
 * interactive hanging clothing rack carousel on the right.
 */
const ProductHero = ({
  headingLineOne = "DESIGNED TO",
  headingLineTwo = "PERFORM.",
  description = "From the field to the workplace. Apparel crafted for every purpose.",
  ctaLabel = "Explore Collection",
  categoriesTargetId = "product-categories",
  collectionTargetId = "product-collection",
  rackProducts = HERO_RACK_PRODUCTS,
  onSelectCategory,
}) => {
  const total = rackProducts.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const heroRef = useRef(null);
  const rackStageRef = useRef(null);
  const slotRefs = useRef([]);
  const prevIndexRef = useRef(0);
  const directionRef = useRef(1);
  const hasMountedSlotsRef = useRef(false);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const autoplayResetKeyRef = useRef(0);
  const [autoplayResetCount, setAutoplayResetCount] = useState(0);

  const activeProduct = rackProducts[activeIndex] || rackProducts[0];

  const triggerSlide = useCallback(
    (nextIndex, direction) => {
      if (total <= 1) return;
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === activeIndex) return;
      directionRef.current = direction;
      autoplayResetKeyRef.current += 1;
      setAutoplayResetCount(autoplayResetKeyRef.current);
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const handleNext = useCallback(() => {
    triggerSlide(activeIndex + 1, 1);
  }, [activeIndex, triggerSlide]);

  const handlePrev = useCallback(() => {
    triggerSlide(activeIndex - 1, -1);
  }, [activeIndex, triggerSlide]);

  const handleSelectIndex = useCallback(
    (targetIdx) => {
      if (targetIdx === activeIndex) return;
      const rel = getRelativeOffset(targetIdx, activeIndex, total);
      const dir = rel >= 0 ? 1 : -1;
      triggerSlide(targetIdx, dir);
    },
    [activeIndex, total, triggerSlide]
  );

  // Initial hero entrance reveal (scoped safely via useGsapContext)
  useGsapContext(heroRef, (scopeEl) => {
    const headingLines = selectInScope(scopeEl, ".product-hero-line");
    const staggeredItems = selectInScope(scopeEl, ".product-hero-fade-up");
    const rodEl = selectInScope(scopeEl, ".product-rack-rod");
    const rackControls = selectInScope(scopeEl, ".product-rack-controls");

    const tl = gsap.timeline({ delay: 0.05 });

    if (headingLines.length) {
      tl.from(
        headingLines,
        {
          yPercent: 108,
          duration: 0.8,
          stagger: 0.12,
          ease: "power4.out",
          clearProps: "transform",
        },
        0.04
      );
    }

    if (staggeredItems.length) {
      tl.from(
        staggeredItems,
        {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.24
      );
    }

    if (rodEl.length) {
      tl.from(
        rodEl,
        {
          scaleX: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.1
      );
    }

    if (rackControls.length) {
      tl.from(
        rackControls,
        {
          y: 14,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.36
      );
    }
  }, {
    onReducedMotion: (scopeEl) => {
      const animatedTargets = selectInScope(
        scopeEl,
        ".product-hero-line, .product-hero-fade-up, .product-rack-rod, .product-rack-controls"
      );
      if (animatedTargets.length) {
        gsap.set(animatedTargets, { clearProps: "all" });
      }
    },
  });

  // Synchronize hanging product slots on mount, resize, and active slide transitions
  useLayoutEffect(() => {
    const stageEl = rackStageRef.current;
    if (!stageEl || total === 0) return;

    const stageWidth = stageEl.clientWidth || 680;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!hasMountedSlotsRef.current || prefersReducedMotion) {
      hasMountedSlotsRef.current = true;
      prevIndexRef.current = activeIndex;

      rackProducts.forEach((_, idx) => {
        const slotEl = slotRefs.current[idx];
        if (!slotEl) return;
        const rel = getRelativeOffset(idx, activeIndex, total);
        const metrics = getSlotMetrics(rel, stageWidth);
        gsap.killTweensOf(slotEl);
        gsap.set(slotEl, {
          ...metrics,
          rotation: 0,
          transformOrigin: "50% 6px",
        });
      });
      return;
    }

    const oldActive = prevIndexRef.current;
    prevIndexRef.current = activeIndex;
    const dir = directionRef.current;

    const ctx = gsap.context(() => {
      rackProducts.forEach((_, idx) => {
        const slotEl = slotRefs.current[idx];
        if (!slotEl) return;

        const oldRel = getRelativeOffset(idx, oldActive, total);
        const newRel = getRelativeOffset(idx, activeIndex, total);
        const target = getSlotMetrics(newRel, stageWidth);

        // Snap invisible far-back wrapped garments directly before tweening
        if (Math.abs(newRel - oldRel) > 2) {
          gsap.killTweensOf(slotEl);
          gsap.set(slotEl, {
            ...target,
            rotation: 0,
            transformOrigin: "50% 6px",
          });
          return;
        }

        gsap.killTweensOf(slotEl);
        gsap.to(slotEl, {
          x: target.x,
          scale: target.scale,
          opacity: target.opacity,
          zIndex: target.zIndex,
          duration: 0.9,
          ease: "power3.out",
        });

        // Subtle pendulum inertia swing on visible hanging items around hook pivot
        if (Math.abs(newRel) <= 1) {
          const swingPeak = newRel === 0 ? dir * 2.6 : dir * 1.9;
          const swingTl = gsap.timeline();
          swingTl
            .to(slotEl, {
              rotation: swingPeak,
              duration: 0.24,
              ease: "power2.out",
              transformOrigin: "50% 6px",
            })
            .to(slotEl, {
              rotation: -swingPeak * 0.38,
              duration: 0.3,
              ease: "sine.inOut",
            })
            .to(slotEl, {
              rotation: 0,
              duration: 0.36,
              ease: "power2.out",
            });
        } else {
          gsap.set(slotEl, { rotation: 0 });
        }
      });
    }, stageEl);

    return () => ctx.revert();
  }, [activeIndex, rackProducts, total]);

  // Keep slot offsets aligned across responsive resizes without shifting active item
  useEffect(() => {
    const stageEl = rackStageRef.current;
    if (!stageEl || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      const stageWidth = stageEl.clientWidth || 680;
      rackProducts.forEach((_, idx) => {
        const slotEl = slotRefs.current[idx];
        if (!slotEl) return;
        const rel = getRelativeOffset(idx, prevIndexRef.current, total);
        const metrics = getSlotMetrics(rel, stageWidth);
        gsap.set(slotEl, {
          ...metrics,
          rotation: 0,
          transformOrigin: "50% 6px",
        });
      });
    });

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, [rackProducts, total]);

  // Autoplay transition every 4.5 seconds unless paused or reduced-motion active
  useEffect(() => {
    if (isPaused || total <= 1) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const timer = window.setInterval(() => {
      directionRef.current = 1;
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, total, autoplayResetCount]);

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setIsPaused(true);
  };

  const handleTouchEnd = (event) => {
    const touch = event.changedTouches[0];
    setIsPaused(false);
    if (!touch) return;

    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleViewActiveCollection = () => {
    if (activeProduct?.categoryId) {
      onSelectCategory?.(activeProduct.categoryId);
    }
    smoothScrollToElementId(collectionTargetId);
  };

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <div ref={heroRef} className="mt-[85px] w-full">
      <section
        aria-label="Products Hero"
        className="w-full overflow-x-clip border-b border-[#102638]/[0.08]"
        style={{
          background:
            "linear-gradient(110deg, #F0F5F1 0%, #F5F8F5 55%, #E4EDE6 100%)",
        }}
      >
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-8 py-8 sm:py-10 lg:min-h-[540px] lg:grid-cols-[40fr_60fr] lg:gap-8 lg:py-10 xl:min-h-[580px] xl:gap-12 xl:py-12">
            {/* Left Side Content (40%) */}
            <div className="flex flex-col items-start text-left lg:pt-[15px]">
              <h1 className="font-heading text-[length:clamp(2.5rem,9vw,4.125rem)] font-black uppercase leading-[1.05] tracking-[-0.03em] lg:text-[length:clamp(3.25rem,calc(6.2vw_-_9px),5.5rem)]">
                <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                  <span className="product-hero-line block whitespace-nowrap text-[#243B60] will-change-transform">
                    {headingLineOne}
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                  <span className="product-hero-line block whitespace-nowrap text-[#38834B] will-change-transform">
                    {headingLineTwo}
                  </span>
                </span>
              </h1>

              <p className="product-hero-fade-up mt-5 max-w-[440px] text-[16px] leading-[1.6] text-[#60656B] sm:text-[18px] lg:mt-[22px] lg:text-[length:clamp(1.125rem,1.32vw,1.25rem)]">
                {description}
              </p>

              <div className="product-hero-fade-up mt-7 lg:mt-[30px]">
                <button
                  type="button"
                  onClick={() => smoothScrollToElementId(categoriesTargetId)}
                  className="group relative inline-flex h-[48px] items-center gap-2.5 overflow-hidden rounded-[8px] bg-[#38834B] px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B60] focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-[#243B60] transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
                  />
                  <span className="relative z-10">{ctaLabel}</span>
                  <ArrowDownRight
                    size={17}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none"
                  />
                </button>
              </div>
            </div>

            {/* Right Side — Animated Clothing Rack Carousel (60%) */}
            <div
              className="flex flex-col items-center"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsPaused(false);
                }
              }}
            >
              {/* Rack Stage */}
              <div
                ref={rackStageRef}
                role="region"
                aria-roledescription="carousel"
                aria-label="Product showcase rack"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative h-[285px] w-full overflow-hidden select-none sm:h-[340px] lg:h-[375px] xl:h-[410px]"
              >
                {/* Stationary Horizontal Brushed Metallic Hanging Rod */}
                <div
                  aria-hidden="true"
                  className="product-rack-rod pointer-events-none absolute inset-x-2 top-[22px] z-10 origin-center sm:inset-x-4"
                >
                  <div className="relative flex items-center">
                    <span className="h-3.5 w-2 rounded-full border border-[#6E7780]/40 bg-linear-to-r from-[#8C949D] to-[#D4DAE0]" />
                    <div className="h-[5px] flex-1 bg-linear-to-b from-[#EAECEF] via-[#B4BCC4] to-[#7D858E] shadow-[0_3px_8px_rgba(16,38,56,0.14)]" />
                    <span className="h-3.5 w-2 rounded-full border border-[#6E7780]/40 bg-linear-to-l from-[#8C949D] to-[#D4DAE0]" />
                  </div>
                </div>

                {/* Hanging Garments Track */}
                {rackProducts.map((product, idx) => {
                  const isActive = idx === activeIndex;
                  const rel = getRelativeOffset(idx, activeIndex, total);
                  const isSideVisible = rel === -1 || rel === 1;

                  return (
                    <div
                      key={product.id}
                      ref={(el) => {
                        slotRefs.current[idx] = el;
                      }}
                      aria-hidden={!isActive && !isSideVisible}
                      className="absolute left-1/2 top-[13px] -ml-[102px] h-[255px] w-[204px] will-change-transform sm:-ml-[120px] sm:h-[305px] sm:w-[240px] lg:-ml-[128px] lg:h-[335px] lg:w-[256px] xl:-ml-[142px] xl:h-[365px] xl:w-[284px]"
                    >
                      {isSideVisible ? (
                        <button
                          type="button"
                          onClick={() => handleSelectIndex(idx)}
                          aria-label={`View ${product.categoryName}`}
                          className="group/side flex h-full w-full cursor-pointer items-start justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
                        >
                          <img
                            src={product.image}
                            alt={product.alt}
                            width={product.width}
                            height={product.height}
                            loading="eager"
                            decoding="async"
                            draggable="false"
                            className="h-full w-full object-contain object-top drop-shadow-[0_10px_18px_rgba(16,38,56,0.10)] transition-[filter] duration-300 group-hover/side:drop-shadow-[0_16px_26px_rgba(16,38,56,0.18)]"
                          />
                        </button>
                      ) : (
                        <div className="flex h-full w-full items-start justify-center">
                          <img
                            src={product.image}
                            alt={product.alt}
                            width={product.width}
                            height={product.height}
                            loading="eager"
                            decoding="async"
                            draggable="false"
                            className={`h-full w-full object-contain object-top transition-[filter] duration-300 ${
                              isActive
                                ? "drop-shadow-[0_16px_26px_rgba(16,38,56,0.14)] hover:drop-shadow-[0_22px_34px_rgba(16,38,56,0.22)]"
                                : "pointer-events-none drop-shadow-[0_8px_14px_rgba(16,38,56,0.08)]"
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Carousel Info & Navigation Controls Below Active Product */}
              <div className="product-rack-controls mt-2 flex w-full max-w-[540px] flex-col items-center gap-3 pt-1">
                {/* Slide Number, Active Category Name & View Collection Link */}
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#38834B] tabular-nums">
                    {formattedCurrent} / {formattedTotal}
                  </span>

                  <span
                    aria-hidden="true"
                    className="h-3.5 w-px bg-[#243B60]/20"
                  />

                  <h2 className="font-subheading text-[19px] font-bold leading-none tracking-[-0.015em] text-[#243B60] sm:text-[21px]">
                    {activeProduct.categoryName}
                  </h2>

                  <span
                    aria-hidden="true"
                    className="hidden h-3.5 w-px bg-[#243B60]/20 sm:block"
                  />

                  <button
                    type="button"
                    onClick={handleViewActiveCollection}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#38834B] transition-colors duration-200 hover:text-[#243B60] focus:outline-none focus-visible:underline"
                  >
                    <span>View Collection</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </button>
                </div>

                {/* Prev Arrow, Horizontal Slide Indicators & Next Arrow */}
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous product"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#243B60]/18 text-[#243B60] transition-colors duration-250 hover:border-[#38834B] hover:bg-[#38834B] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
                  >
                    <ChevronLeft size={17} strokeWidth={1.85} aria-hidden="true" />
                  </button>

                  <div
                    role="tablist"
                    aria-label="Select hanging garment"
                    className="flex items-center gap-2"
                  >
                    {rackProducts.map((product, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={product.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`Show ${product.categoryName}`}
                          onClick={() => handleSelectIndex(idx)}
                          className={`h-[3px] rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2 ${
                            active
                              ? "w-7 bg-[#38834B]"
                              : "w-3 bg-[#243B60]/20 hover:bg-[#38834B]/65"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next product"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#243B60]/18 text-[#243B60] transition-colors duration-250 hover:border-[#38834B] hover:bg-[#38834B] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
                  >
                    <ChevronRight size={17} strokeWidth={1.85} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductHero;
