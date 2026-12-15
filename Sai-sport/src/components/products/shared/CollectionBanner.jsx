import { useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { scrollToElementById } from "../../../hooks/useLenis";
import { selectInScope, useGsapContext } from "../../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const CollectionBanner = ({
  eyebrow,
  title,
  subtitle,
  ctaLabel = "Explore the Range",
  ctaTargetId,
  image,
  fallbackImage = "/images/products/polo-tshirt.jpg",
  imageAlt = "",
  imageFitClass = "object-cover object-center",
  imageFrameClass = "bg-white",
  imageHeightClass = "h-[220px] sm:h-[250px] lg:h-[248px]",
  backgroundColor = "#DFEAE1",
}) => {
  const bannerRef = useRef(null);
  const [failedPrimarySrc, setFailedPrimarySrc] = useState(null);
  const imgSrc = failedPrimarySrc === image ? fallbackImage : image;

  useGsapContext(
    bannerRef,
    (rootEl) => {
      const eyebrowEl = selectInScope(rootEl, ".collection-banner-eyebrow");
      const titleLines = selectInScope(rootEl, ".collection-banner-line");
      const subtitleEl = selectInScope(rootEl, ".collection-banner-subtitle");
      const ctaEl = selectInScope(rootEl, ".collection-banner-cta");
      const imageCurtain = selectInScope(rootEl, ".collection-banner-curtain");
      const imageInner = selectInScope(rootEl, ".collection-banner-img");

      if (imageCurtain.length) {
        gsap.set(imageCurtain, { scaleY: 1 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootEl,
          start: "top 88%",
          once: true,
        },
      });

      if (eyebrowEl.length) {
        tl.from(
          eyebrowEl,
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform,opacity",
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
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.08
        );
      }

      if (subtitleEl.length) {
        tl.from(
          subtitleEl,
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.2
        );
      }

      if (ctaEl.length) {
        tl.from(
          ctaEl,
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.28
        );
      }

      if (imageCurtain.length) {
        tl.to(
          imageCurtain,
          {
            scaleY: 0,
            duration: 0.85,
            ease: "power3.inOut",
            clearProps: "transform",
          },
          0.12
        );
      }

      if (imageInner.length) {
        tl.from(
          imageInner,
          {
            scale: 1.06,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.12
        );
      }
    },
    {
      onReducedMotion: (rootEl) => {
        const targets = selectInScope(
          rootEl,
          ".collection-banner-eyebrow, .collection-banner-line, .collection-banner-subtitle, .collection-banner-cta, .collection-banner-curtain, .collection-banner-img"
        );
        if (targets.length) gsap.set(targets, { clearProps: "all" });
      },
    }
  );

  const words = title.split(" ");
  const hasMultipleWords = words.length > 1;
  const lastWord = hasMultipleWords ? words.pop() : "";
  const leadingWords = hasMultipleWords ? words.join(" ") : title;

  return (
    <div
      ref={bannerRef}
      className="w-full overflow-x-clip border-y border-[#243B60]/10"
      style={{ backgroundColor }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-6 py-8 sm:py-9 lg:min-h-[296px] lg:grid-cols-[50fr_50fr] lg:gap-10 lg:py-8">
          {/* Left Content */}
          <div className="flex flex-col items-start">
            <div className="collection-banner-eyebrow inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 shrink-0 rounded-full bg-[#38834B]"
              />
              <span className="font-heading text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#38834B] sm:text-[12px]">
                {eyebrow}
              </span>
            </div>

            <h2 className="mt-2.5 font-heading text-[32px] font-black leading-[1.05] tracking-[-0.025em] text-[#243B60] sm:text-[40px] lg:text-[48px]">
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span className="collection-banner-line block will-change-transform">
                  {leadingWords}
                  {hasMultipleWords && (
                    <>
                      {" "}
                      <span className="text-[#38834B]">{lastWord}</span>
                    </>
                  )}
                </span>
              </span>
            </h2>

            <p className="collection-banner-subtitle mt-2.5 max-w-[460px] text-[15px] leading-[1.6] text-[#526071] sm:text-[16px]">
              {subtitle}
            </p>

            {ctaTargetId && (
              <div className="collection-banner-cta mt-5">
                <button
                  type="button"
                  onClick={() => scrollToElementById(ctaTargetId)}
                  className="group relative inline-flex h-[46px] cursor-pointer items-center gap-2.5 overflow-hidden rounded-[8px] bg-[#38834B] px-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B60] focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-[#243B60] transition-transform duration-300 ease-out group-hover:translate-x-0"
                  />
                  <span className="pointer-events-none relative z-10">
                    {ctaLabel}
                  </span>
                  <ArrowDown
                    size={16}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="pointer-events-none relative z-10 transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </button>
              </div>
            )}
          </div>

          {/* Right Apparel Image */}
          <div
            className={`relative w-full overflow-hidden rounded-[12px] border border-[#243B60]/10 ${imageHeightClass} ${imageFrameClass}`}
          >
            <div className="collection-banner-img h-full w-full will-change-transform">
              <img
                src={imgSrc}
                alt={imageAlt}
                loading="eager"
                decoding="async"
                onError={() => {
                  if (image && failedPrimarySrc !== image) {
                    setFailedPrimarySrc(image);
                  }
                }}
                className={`h-full w-full ${imageFitClass}`}
              />
            </div>
            <div
              aria-hidden="true"
              className="collection-banner-curtain pointer-events-none absolute inset-0 origin-top scale-y-0 will-change-transform"
              style={{ backgroundColor }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionBanner;
