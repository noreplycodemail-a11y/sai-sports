import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope } from "./useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia(REDUCED_MOTION_QUERY).matches;

/**
 * Orchestrates initial gallery mask reveal, line-by-line title reveal, and staggered product info reveal.
 * Automatically reverts and reinitializes whenever `productId` changes.
 */
export const useProductHeroDetailsAnimation = (containerRef, productId) => {
  useLayoutEffect(() => {
    const scopeEl = containerRef?.current;
    if (!scopeEl) return;

    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    let ctx = null;

    const clearAll = () => {
      const targets = selectInScope(
        scopeEl,
        ".pd-gallery-mask, .pd-gallery-img, .pd-title-line, .pd-info-stagger"
      );
      if (targets.length) {
        gsap.set(targets, { clearProps: "all" });
      }
    };

    const setup = () => {
      if (ctx) {
        ctx.revert();
        ctx = null;
      }

      ctx = gsap.context(() => {
        if (motionQuery.matches) {
          clearAll();
          return;
        }

        const galleryMask = selectInScope(scopeEl, ".pd-gallery-mask");
        const galleryImg = selectInScope(scopeEl, ".pd-gallery-img");
        const titleLines = selectInScope(scopeEl, ".pd-title-line");
        const infoItems = selectInScope(scopeEl, ".pd-info-stagger");

        const tl = gsap.timeline({ delay: 0.04 });

        if (galleryMask.length) {
          tl.fromTo(
            galleryMask,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath",
            },
            0
          );
        }

        if (galleryImg.length) {
          tl.from(
            galleryImg,
            {
              scale: 1.05,
              duration: 0.95,
              ease: "power3.out",
              clearProps: "transform",
            },
            0
          );
        }

        if (titleLines.length) {
          tl.from(
            titleLines,
            {
              yPercent: 108,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.08
          );
        }

        if (infoItems.length) {
          tl.from(
            infoItems,
            {
              y: 18,
              opacity: 0,
              duration: 0.72,
              stagger: 0.07,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.14
          );
        }
      }, scopeEl);
    };

    setup();
    motionQuery.addEventListener("change", setup);

    return () => {
      motionQuery.removeEventListener("change", setup);
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
    };
  }, [containerRef, productId]);
};

/**
 * Smoothly crossfades and subtly scales the active gallery image when switching thumbnails/slides.
 */
export const useGallerySwitchAnimation = (
  imageRef,
  activeIndex,
  productId,
  animateProductChange = false
) => {
  const prevStateRef = useRef({ productId, activeIndex });

  useLayoutEffect(() => {
    const imgEl = imageRef?.current;
    const prev = prevStateRef.current;
    prevStateRef.current = { productId, activeIndex };
    const productChanged = prev.productId !== productId;

    if (
      !imgEl ||
      (productChanged && !animateProductChange) ||
      (!productChanged && prev.activeIndex === activeIndex)
    ) {
      return;
    }

    if (prefersReducedMotion()) {
      gsap.set(imgEl, { clearProps: "transform,opacity" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgEl,
        { opacity: 0.35, scale: 1.03 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.45,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, imgEl);

    return () => ctx.revert();
  }, [imageRef, activeIndex, animateProductChange, productId]);
};

/**
 * Provides GSAP hover timeline controls for the Request a Quote CTA button with full cleanup.
 */
export const useQuoteButtonHover = (buttonRef) => {
  const hoverTlRef = useRef(null);

  useEffect(() => {
    const btnEl = buttonRef?.current;
    if (!btnEl) return;

    const ctx = gsap.context(() => {
      const labelEl = btnEl.querySelector(".pd-quote-label");
      const arrowEl = btnEl.querySelector(".pd-quote-arrow");

      const tl = gsap.timeline({ paused: true });

      if (labelEl) {
        tl.to(
          labelEl,
          { x: 4, duration: 0.32, ease: "power3.out" },
          0
        );
      }

      if (arrowEl) {
        tl.to(
          arrowEl,
          { x: 3, y: -3, duration: 0.32, ease: "power3.out" },
          0
        );
      }

      hoverTlRef.current = tl;
    }, btnEl);

    return () => {
      hoverTlRef.current?.kill();
      hoverTlRef.current = null;
      ctx.revert();
    };
  }, [buttonRef]);

  const handleMouseEnter = useCallback(() => {
    if (prefersReducedMotion()) return;
    hoverTlRef.current?.play();
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (prefersReducedMotion()) {
      hoverTlRef.current?.progress(0).pause();
      return;
    }
    hoverTlRef.current?.reverse();
  }, []);

  return { handleMouseEnter, handleMouseLeave };
};

/**
 * Animates accordion panel height and opacity smoothly using GSAP.
 */
export const useAccordionAnimation = (contentRef, isOpen) => {
  const isFirstRenderRef = useRef(true);

  useLayoutEffect(() => {
    const el = contentRef?.current;
    if (!el) return;

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      gsap.set(el, {
        height: isOpen ? "auto" : 0,
        opacity: isOpen ? 1 : 0,
        overflow: "hidden",
      });
      return;
    }

    if (prefersReducedMotion()) {
      gsap.set(el, {
        height: isOpen ? "auto" : 0,
        opacity: isOpen ? 1 : 0,
        overflow: "hidden",
      });
      return;
    }

    const ctx = gsap.context(() => {
      if (isOpen) {
        const targetHeight = el.scrollHeight;
        gsap.fromTo(
          el,
          { height: 0, opacity: 0, overflow: "hidden" },
          {
            height: targetHeight,
            opacity: 1,
            duration: 0.38,
            ease: "power3.out",
            onComplete: () => {
              gsap.set(el, { height: "auto" });
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { height: el.offsetHeight, opacity: 1, overflow: "hidden" },
          {
            height: 0,
            opacity: 0,
            duration: 0.32,
            ease: "power3.out",
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [contentRef, isOpen]);
};

/**
 * Scoped ScrollTrigger staggered reveal for ProductSpecifications and RelatedProducts sections.
 */
export const useSectionStaggerAnimation = (sectionRef, selector, productId) => {
  useLayoutEffect(() => {
    const scopeEl = sectionRef?.current;
    if (!scopeEl) return;

    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    let ctx = null;

    const clearTargets = () => {
      const items = selectInScope(scopeEl, selector);
      if (items.length) {
        gsap.set(items, { clearProps: "all" });
      }
    };

    const setup = () => {
      if (ctx) {
        ctx.revert();
        ctx = null;
      }

      ctx = gsap.context(() => {
        if (motionQuery.matches) {
          clearTargets();
          return;
        }

        const items = selectInScope(scopeEl, selector);
        if (!items.length) return;

        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: scopeEl,
            start: "top 90%",
            once: true,
          },
        });
      }, scopeEl);
    };

    setup();
    motionQuery.addEventListener("change", setup);

    return () => {
      motionQuery.removeEventListener("change", setup);
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
    };
  }, [sectionRef, selector, productId]);
};

/**
 * Animates QuoteModal entrance on mount and exposes a clean exit transition before unmount.
 */
export const useModalAnimation = (backdropRef, panelRef) => {
  const exitTweenRef = useRef(null);

  useLayoutEffect(() => {
    const backdropEl = backdropRef?.current;
    const panelEl = panelRef?.current;
    if (!backdropEl || !panelEl) return;

    if (prefersReducedMotion()) {
      gsap.set([backdropEl, panelEl], { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(backdropEl, {
        opacity: 0,
        duration: 0.25,
        ease: "power3.out",
        clearProps: "opacity",
      });

      gsap.from(panelEl, {
        y: 22,
        opacity: 0,
        duration: 0.38,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    });

    return () => {
      exitTweenRef.current?.kill();
      exitTweenRef.current = null;
      ctx.revert();
    };
  }, [backdropRef, panelRef]);

  const animateClose = useCallback(
    (onDone) => {
      const backdropEl = backdropRef?.current;
      const panelEl = panelRef?.current;

      if (prefersReducedMotion() || !backdropEl || !panelEl) {
        onDone?.();
        return;
      }

      exitTweenRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          exitTweenRef.current = null;
          onDone?.();
        },
      });

      tl.to(
        panelEl,
        { y: 14, opacity: 0, duration: 0.24, ease: "power3.out" },
        0
      ).to(
        backdropEl,
        { opacity: 0, duration: 0.22, ease: "power3.out" },
        0.03
      );

      exitTweenRef.current = tl;
    },
    [backdropRef, panelRef]
  );

  return { animateClose };
};
