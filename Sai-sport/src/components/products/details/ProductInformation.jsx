import { useMemo, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

import { useQuoteButtonHover } from "../../../hooks/useProductDetailsAnimation";

/**
 * Compact editorial product summary panel with two-column specifications, size chips, and Request a Quote CTA.
 */
const ProductInformation = ({ product, onOpenQuoteModal }) => {
  const quoteButtonRef = useRef(null);
  const { handleMouseEnter, handleMouseLeave } =
    useQuoteButtonHover(quoteButtonRef);

  const overviewRows = useMemo(() => {
    const specs = product?.specifications ?? {};
    const candidates = [
      { label: "Fabric Type", value: specs.fabricType || product?.fabric },
      { label: "Fabric Weight", value: specs.fabricWeight },
      { label: "Fit Type", value: specs.fitType || product?.style },
      { label: "Color / Pattern", value: specs.colorPattern },
      { label: "Season Suitability", value: specs.seasonSuitability },
    ];

    return candidates.filter(
      (row) => typeof row.value === "string" && row.value.trim().length > 0
    );
  }, [product]);

  const titleLines = useMemo(() => {
    const name = product.name?.trim();
    if (!name) return [];
    const words = name.split(/\s+/);
    if (words.length <= 2) return [name];
    const splitIndex = Math.ceil(words.length / 2);
    return [
      words.slice(0, splitIndex).join(" "),
      words.slice(splitIndex).join(" "),
    ];
  }, [product.name]);

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Category Label */}
        {product.categoryLabel && (
          <p className="pd-info-stagger text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38834B]">
            {product.categoryLabel}
          </p>
        )}

        {/* Masked Line-by-Line Navy Product Heading */}
        <h1
          aria-label={product.name}
          className="mt-1.5 font-subheading text-[26px] sm:text-[30px] lg:text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-[#243B60]"
        >
          {titleLines.map((line, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
            >
              <span className="pd-title-line block will-change-transform">
                {line}
              </span>
            </span>
          ))}
        </h1>

        {/* Optional Green Editorial Subtitle */}
        {product.subtitle && (
          <p className="pd-info-stagger mt-1.5 font-accent italic text-[17px] sm:text-[18px] font-medium leading-[1.4] text-[#38834B]">
            {product.subtitle}
          </p>
        )}

        {/* Product Description */}
        {product.description && (
          <p className="pd-info-stagger mt-2.5 text-[14px] sm:text-[15px] leading-[1.6] text-[#60656B]">
            {product.description}
          </p>
        )}

        {/* Minimal Two-Column Specification Grid */}
        {overviewRows.length > 0 && (
          <dl className="pd-info-stagger mt-3.5 border-y border-[#102638]/[0.1] py-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            {overviewRows.map((row) => (
              <div key={row.label} className="min-w-0">
                <dt className="text-[12px] leading-snug text-[#60656B]">
                  {row.label}
                </dt>
                <dd className="mt-0.5 text-[14px] sm:text-[14.5px] font-medium leading-snug text-[#243B60]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Available Sizes */}
        {Array.isArray(product.sizes) && product.sizes.length > 0 && (
          <div className="pd-info-stagger mt-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243B60]">
              Available Sizes
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  className="inline-flex h-[34px] min-w-[42px] items-center justify-center border border-[#102638]/20 bg-white px-2.5 text-[12px] font-semibold text-[#243B60]"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full-Width Brand Green Request a Quote CTA */}
      <div className="pd-info-stagger mt-4">
        <button
          ref={quoteButtonRef}
          type="button"
          onClick={(event) => onOpenQuoteModal?.(event.currentTarget)}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="flex h-[45px] w-full items-center justify-between bg-[#38834B] px-5 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-[#2F6F3F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B60] focus-visible:ring-offset-2 motion-reduce:transition-none"
        >
          <span className="pd-quote-label inline-block">Request a Quote</span>
          <ArrowUpRight
            size={17}
            strokeWidth={1.85}
            aria-hidden="true"
            className="pd-quote-arrow shrink-0"
          />
        </button>
      </div>
    </div>
  );
};

export default ProductInformation;
