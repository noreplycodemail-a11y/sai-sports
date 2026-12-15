import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";

/**
 * Top-to-bottom masked expandable preview panel below a blog card image with a subtle green
 * accent rule, 3-to-4-line description preview, and Read Full Article link.
 */
const BlogCardContent = ({ id, slug, description, isExpanded }) => {
  const panelRef = useRef(null);
  const accentRef = useRef(null);
  const textRef = useRef(null);
  const linkRef = useRef(null);
  const hasMountedRef = useRef(false);

  useLayoutEffect(() => {
    const panelEl = panelRef.current;
    const accentEl = accentRef.current;
    const textEl = textRef.current;
    const linkEl = linkRef.current;
    if (!panelEl || !accentEl || !textEl || !linkEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.killTweensOf([panelEl, accentEl, textEl, linkEl]);

    if (!hasMountedRef.current || prefersReducedMotion) {
      hasMountedRef.current = true;
      if (isExpanded) {
        gsap.set(panelEl, {
          height: "auto",
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
        });
        gsap.set(accentEl, { scaleX: 1, opacity: 1 });
        gsap.set([textEl, linkEl], { opacity: 1, y: 0 });
      } else {
        gsap.set(panelEl, {
          height: 0,
          opacity: 0,
          clipPath: "inset(0% 0% 100% 0%)",
        });
        gsap.set(accentEl, { scaleX: 0, opacity: 0 });
        gsap.set(textEl, { opacity: 0, y: -8 });
        gsap.set(linkEl, { opacity: 0, y: -6 });
      }
      return;
    }

    if (isExpanded) {
      const currentHeight = panelEl.offsetHeight;
      gsap.set(panelEl, { height: "auto", opacity: 1 });
      const targetHeight = panelEl.scrollHeight;
      gsap.set(panelEl, {
        height: currentHeight,
        clipPath: "inset(0% 0% 100% 0%)",
      });

      const tl = gsap.timeline();
      tl.to(panelEl, {
        height: targetHeight,
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.56,
        ease: "power3.out",
        onComplete: () => gsap.set(panelEl, { height: "auto", clearProps: "clipPath" }),
      })
        .fromTo(
          accentEl,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.36,
            ease: "power3.out",
          },
          0.1
        )
        .fromTo(
          textEl,
          { opacity: 0, y: -8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: "power3.out",
          },
          0.16
        )
        .fromTo(
          linkEl,
          { opacity: 0, y: -6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            ease: "power3.out",
          },
          0.28
        );
    } else {
      const tl = gsap.timeline();
      tl.to([linkEl, textEl, accentEl], {
        opacity: 0,
        y: -5,
        duration: 0.2,
        ease: "power2.in",
      }).to(
        panelEl,
        {
          height: 0,
          opacity: 0,
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.38,
          ease: "power3.inOut",
        },
        0.06
      );
    }
  }, [isExpanded]);

  return (
    <div
      id={id}
      ref={panelRef}
      aria-hidden={!isExpanded}
      className="w-full overflow-hidden bg-white opacity-0"
      style={{ height: 0 }}
    >
      <div className="pt-4">
        <span
          ref={accentRef}
          aria-hidden="true"
          className="mb-2.5 block h-[2px] w-9 origin-left rounded-full bg-[#38834B]"
        />

        <p
          ref={textRef}
          className="line-clamp-3 text-[14.5px] leading-[1.68] text-[#535B63] sm:line-clamp-4 sm:text-[15px]"
        >
          {description}
        </p>

        <div ref={linkRef} className="mt-3">
          <Link
            to={`/blog/${slug}`}
            tabIndex={isExpanded ? 0 : -1}
            className="group/link inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#243B60] transition-colors duration-250 hover:text-[#38834B] focus:outline-none focus-visible:text-[#38834B]"
          >
            <span className="relative pb-[1px]">
              <span>Read Full Article</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#38834B] transition-transform duration-300 ease-out group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100 motion-reduce:transition-none"
              />
            </span>
            <ArrowRight
              size={15}
              strokeWidth={2}
              aria-hidden="true"
              className="text-[#38834B] transition-transform duration-300 group-hover/link:translate-x-1.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCardContent;
