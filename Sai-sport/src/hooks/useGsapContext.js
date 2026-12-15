import { useLayoutEffect } from "react";
import gsap from "gsap";

/**
 * Safely initializes a scoped GSAP context inside useLayoutEffect once `scopeRef.current`
 * is mounted, respects prefers-reduced-motion, and reverts only this component's
 * animations and ScrollTrigger instances on unmount.
 */
export const useGsapContext = (
  scopeRef,
  callback,
  { onReducedMotion, deps = [] } = {}
) => {
  useLayoutEffect(() => {
    const scopeEl = scopeRef?.current;
    if (!scopeEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ctx = null;

    const setup = () => {
      if (ctx) {
        ctx.revert();
        ctx = null;
      }

      ctx = gsap.context(() => {
        if (motionQuery.matches) {
          onReducedMotion?.(scopeEl);
        } else {
          callback(scopeEl);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};

/**
 * Queries descendant elements inside a verified root container element without
 * falling back to document-wide selection when a ref is detached.
 */
export const selectInScope = (rootEl, selector) => {
  if (!rootEl) return [];
  return gsap.utils.toArray(selector, rootEl);
};
