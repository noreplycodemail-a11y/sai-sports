import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

let activeLenis = null;

export const getLenis = () => activeLenis;

/**
 * Smoothly scrolls to a DOM element ID via active Lenis or native window scroll,
 * respecting prefers-reduced-motion.
 */
export const scrollToElementById = (targetId, offset = -85) => {
  const target = document.getElementById(targetId);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset,
      immediate: prefersReducedMotion,
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
};

/**
 * Initializes a single Lenis smooth-scroll instance synchronized with GSAP ScrollTrigger.
 * Native touch scrolling is preserved on mobile devices (`syncTouch: false`).
 */
export const useLenis = () => {
  useEffect(() => {
    let isDestroyed = false;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      prevent: () => document.body.style.overflow === "hidden",
    });

    activeLenis = lenis;

    const handleScroll = () => {
      if (!isDestroyed) {
        ScrollTrigger.update();
      }
    };

    const handleTick = (time) => {
      if (!isDestroyed) {
        lenis.raf(time * 1000);
      }
    };

    lenis.on("scroll", handleScroll);
    gsap.ticker.add(handleTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      isDestroyed = true;
      gsap.ticker.remove(handleTick);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);
};
