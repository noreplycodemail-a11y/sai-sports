import { useId, useMemo, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";

import {
  useAccordionAnimation,
  useSectionStaggerAnimation,
} from "../../../hooks/useProductDetailsAnimation";

const SpecificationAccordionItem = ({ group, isOpen, onToggle }) => {
  const contentRef = useRef(null);
  const panelId = useId();

  useAccordionAnimation(contentRef, isOpen);

  return (
    <div className="pd-spec-reveal border-b border-[#102638]/[0.12]">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
      >
        <span className="font-subheading text-[16px] sm:text-[18px] font-semibold tracking-[-0.01em] text-[#243B60]">
          {group.title}
        </span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center text-[#38834B]"
        >
          {isOpen ? (
            <Minus size={17} strokeWidth={1.75} />
          ) : (
            <Plus size={17} strokeWidth={1.75} />
          )}
        </span>
      </button>

      <div id={panelId} ref={contentRef} aria-hidden={!isOpen}>
        <div className="pb-5">
          {group.type === "rows" ? (
            <dl className="divide-y divide-[#102638]/[0.07] border-t border-[#102638]/[0.07]">
              {group.items.map((item) => (
                <div
                  key={item.label}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 text-[14.5px]"
                >
                  <dt className="font-medium text-[#60656B]">{item.label}</dt>
                  <dd className="font-semibold text-[#243B60] sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <ul className="space-y-2 border-t border-[#102638]/[0.07] pt-3.5 text-[14.5px] leading-[1.6] text-[#60656B]">
              {group.items.map((entry, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#38834B]"
                  />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

const toListItems = (value) => {
  if (Array.isArray(value)) {
    return value.filter((item) => typeof item === "string" && item.trim());
  }
  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }
  return [];
};

/**
 * Editorial light-sage specifications section with dynamic GSAP-animated accordion groups.
 */
const ProductSpecifications = ({ product }) => {
  const sectionRef = useRef(null);
  const [openGroups, setOpenGroups] = useState({ complete: true });

  useSectionStaggerAnimation(sectionRef, ".pd-spec-reveal", product?.id);

  const groups = useMemo(() => {
    const specs = product?.specifications ?? {};
    const sizeOptions =
      specs.sizeOptions ||
      (Array.isArray(product?.sizes) && product.sizes.length > 0
        ? product.sizes.join(", ")
        : "");

    const completeRows = [
      { label: "Size Options", value: sizeOptions },
      { label: "Fit Type", value: specs.fitType || product?.style },
      { label: "Color / Pattern", value: specs.colorPattern },
      { label: "Closure Type", value: specs.closureType },
      { label: "Season Suitability", value: specs.seasonSuitability },
    ].filter((row) => typeof row.value === "string" && row.value.trim());

    const fabricRows = [
      { label: "Fabric Type", value: specs.fabricType || product?.fabric },
      { label: "Fabric Weight", value: specs.fabricWeight },
      { label: "Weave Type", value: specs.weaveType },
      { label: "Thread Count", value: specs.threadCount },
      { label: "Stretchability", value: specs.stretchability },
    ].filter((row) => typeof row.value === "string" && row.value.trim());

    const washCareItems = toListItems(specs.washCare);
    const featureItems = toListItems(specs.specialFeatures);

    return [
      {
        id: "complete",
        title: "Complete Product Specifications",
        type: "rows",
        items: completeRows,
      },
      {
        id: "fabric",
        title: "Fabric & Material",
        type: "rows",
        items: fabricRows,
      },
      {
        id: "washCare",
        title: "Wash Care Instructions",
        type: "list",
        items: washCareItems,
      },
      {
        id: "features",
        title: "Special Features",
        type: "list",
        items: featureItems,
      },
    ].filter((group) => group.items.length > 0);
  }, [product]);

  if (groups.length === 0) return null;

  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Product specifications"
      className="w-full bg-[#F5F7F6] py-6 sm:py-8 lg:py-10 border-t border-[#102638]/[0.06]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-[36%_64%] gap-8 lg:gap-12 items-start">
          {/* Section Heading */}
          <div>
            <p className="pd-spec-reveal text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#38834B]">
              CRAFTED WITH PRECISION
            </p>
            <h2 className="pd-spec-reveal mt-2 font-heading text-[26px] sm:text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#243B60]">
              Everything in the Details.
            </h2>
          </div>

          {/* Accordion Groups */}
          <div className="border-t border-[#102638]/[0.12]">
            {groups.map((group) => (
              <SpecificationAccordionItem
                key={group.id}
                group={group}
                isOpen={Boolean(openGroups[group.id])}
                onToggle={() => toggleGroup(group.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSpecifications;
