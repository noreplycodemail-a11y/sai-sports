import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Tag } from "lucide-react";

import ProductVariants from "./ProductVariants";
import ProductFeatures from "./ProductFeatures";
import ProductSizes from "./ProductSizes";
import { selectInScope, useGsapContext } from "../../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const ProductFamily = ({ family, collection, categoryId }) => {
  const familyRef = useRef(null);
  const [failedFabricSrc, setFailedFabricSrc] = useState(null);
  const fabricImgFailed = !family?.fabricImage || failedFabricSrc === family.fabricImage;

  useGsapContext(
    familyRef,
    (rootEl) => {
      const headingEl = selectInScope(rootEl, ".product-family-heading");
      const metaEl = selectInScope(rootEl, ".product-family-meta");
      const cards = selectInScope(rootEl, ".product-variant-card");
      const featureItems = selectInScope(rootEl, ".product-feature-item");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootEl,
          start: "top 86%",
          once: true,
        },
      });

      if (headingEl.length) {
        tl.from(
          headingEl,
          {
            yPercent: 108,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
          },
          0
        );
      }

      if (metaEl.length) {
        tl.from(
          metaEl,
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.08
        );
      }

      if (cards.length) {
        tl.from(
          cards,
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.16
        );
      }

      if (featureItems.length) {
        tl.from(
          featureItems,
          {
            y: 12,
            opacity: 0,
            duration: 0.48,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.32
        );
      }
    },
    {
      onReducedMotion: (rootEl) => {
        const targets = selectInScope(
          rootEl,
          ".product-family-heading, .product-family-meta, .product-variant-card, .product-feature-item"
        );
        if (targets.length) gsap.set(targets, { clearProps: "all" });
      },
    }
  );

  if (!family) return null;

  const hasBranding =
    Boolean(family.brandingNote) || Boolean(family.brandingOptions?.length);

  return (
    <article
      ref={familyRef}
      id={family.id}
      className="rounded-[12px] border border-[#243B60]/10 bg-white p-4 sm:p-5 lg:p-6"
    >
      {/* Product Family Header */}
      <div className="flex flex-col gap-5 border-b border-[#243B60]/10 pb-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="product-family-meta flex flex-wrap items-center gap-2.5">
            <span className="font-heading text-[12px] font-bold uppercase tracking-[0.16em] text-[#38834B]">
              {family.code}
            </span>
            {family.categoryLabel && (
              <>
                {family.code && (
                  <span aria-hidden="true" className="text-[#243B60]/25">
                    /
                  </span>
                )}
                <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[#687787]">
                  {family.categoryLabel}
                </span>
              </>
            )}
            {family.badgeText && (
              <span className="rounded-[5px] bg-[#EAF4EC] px-2 py-0.5 font-heading text-[11px] font-semibold text-[#38834B]">
                {family.badgeText}
              </span>
            )}
          </div>

          <h4 className="mt-2 font-heading text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-[#243B60] sm:text-[26px]">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="product-family-heading block will-change-transform">
                {family.name}
              </span>
            </span>
          </h4>

          {family.fabric && (
            <p className="product-family-meta mt-1.5 text-[13px] font-semibold text-[#38834B] sm:text-[13.5px]">
              {family.fabric}
            </p>
          )}

          {family.description && (
            <p className="product-family-meta mt-2 max-w-[700px] text-[14px] leading-[1.62] text-[#526071] sm:text-[14.5px]">
              {family.description}
            </p>
          )}
        </div>

        {/* Optional Fabric Close-up Asset */}
        {family.fabricImage && !fabricImgFailed && (
          <div className="product-family-meta flex shrink-0 items-center gap-3 rounded-[9px] border border-[#243B60]/10 bg-[#F8FAF9] p-2 sm:self-start">
            <div className="h-[68px] w-[96px] overflow-hidden rounded-[6px] bg-[#E8ECE9]">
              <img
                src={family.fabricImage}
                alt={family.fabricImageAlt || `${family.name} fabric closeup`}
                loading="eager"
                decoding="async"
                onError={() => setFailedFabricSrc(family.fabricImage)}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="pr-2">
              <span className="block font-heading text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#38834B]">
                Fabric Swatch
              </span>
              <span className="mt-0.5 block max-w-[120px] text-[12px] font-medium leading-snug text-[#243B60]">
                Close-Up Texture
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Product Variants Grid */}
      <div className="mt-5 sm:mt-6">
        <ProductVariants
          variants={family.variants}
          collection={collection}
          categoryId={categoryId}
        />
      </div>

      {/* Specifications Strip: Features, Sizes & Branding Options */}
      <div className="mt-5 flex flex-col gap-5 border-t border-[#243B60]/10 pt-5 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
        <ProductFeatures features={family.features} />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8 lg:shrink-0">
          <ProductSizes sizes={family.sizes} />

          {hasBranding && (
            <div className="flex flex-col gap-2">
              <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#687787]">
                Branding &amp; Customisation
              </span>
              {family.brandingOptions?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {family.brandingOptions.map((opt) => (
                    <span
                      key={opt}
                      className="inline-flex items-center gap-1 rounded-[6px] border border-[#38834B]/20 bg-[#F2F8F4] px-2.5 py-1 text-[12px] font-medium text-[#243B60]"
                    >
                      <Tag className="h-3 w-3 text-[#38834B]" aria-hidden="true" />
                      <span>{opt}</span>
                    </span>
                  ))}
                </div>
              )}
              {family.brandingNote && (
                <p className="max-w-[260px] text-[12px] leading-[1.45] text-[#526071]">
                  {family.brandingNote}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export const ProductCategorySection = ({
  meta,
  alternateBg = false,
}) => {
  if (!meta) return null;

  return (
    <div
      id={meta.id}
      className={`py-10 sm:py-12 lg:py-14 ${
        alternateBg ? "bg-[#F7F9F8]" : "bg-white"
      }`}
    >
      <div className="site-container">
        {/* Category Intro Header */}
        <div className="mb-7 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-2.5">
              <span className="font-heading text-[13px] font-black tracking-[0.14em] text-[#38834B]">
                {meta.number}
              </span>
              <span aria-hidden="true" className="h-[1.5px] w-6 bg-[#38834B]/50" />
              <span className="font-heading text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#38834B]">
                {meta.label}
              </span>
            </div>

            <h3 className="mt-2 font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-[#243B60] sm:text-[34px] lg:text-[38px]">
              {meta.heading}
            </h3>

            {meta.description && (
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#526071] sm:text-[15.5px]">
                {meta.description}
              </p>
            )}
          </div>

          {meta.highlights?.length > 0 && (
            <div className="flex flex-wrap gap-2 lg:shrink-0">
              {meta.highlights.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-[7px] border border-[#243B60]/12 bg-white px-3 py-1.5 font-heading text-[12px] font-semibold text-[#243B60]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Product Families */}
        <div className="space-y-4 sm:space-y-5">
          {meta.families.map((family) => (
            <ProductFamily
              key={family.id}
              family={family}
              collection={meta.collection}
              categoryId={meta.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductFamily;
