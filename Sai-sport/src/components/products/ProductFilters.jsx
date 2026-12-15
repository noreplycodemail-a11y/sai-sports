import { useEffect, useId, useState } from "react";
import { Check, ChevronDown, SlidersHorizontal, X } from "lucide-react";

const FilterAccordionSection = ({
  title,
  isOpen,
  onToggle,
  children,
}) => {
  const panelId = useId();

  return (
    <div className="border-b border-[#102638]/[0.08] py-3 first:pt-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center justify-between py-0.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
      >
        <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#243B60]">
          {title}
        </span>
        <ChevronDown
          size={14}
          strokeWidth={1.75}
          aria-hidden="true"
          className={`text-[#60656B] transition-transform duration-200 ease-out motion-reduce:transition-none ${
            isOpen ? "rotate-180 text-[#38834B]" : ""
          }`}
        />
      </button>

      <div
        id={panelId}
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr] opacity-100 pt-2.5" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
};

const CheckboxOptionList = ({ options, selectedValues, onToggle }) => {
  if (!options.length) {
    return (
      <p className="text-[12px] text-[#60656B]">
        No options in this collection.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {options.map((option) => {
        const checked = selectedValues.includes(option.value);
        return (
          <li key={option.value}>
            <label className="group flex cursor-pointer items-center justify-between gap-2.5 text-[13.5px] leading-snug">
              <span className="flex items-center gap-2.5 min-w-0">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(option.value)}
                  className="sr-only peer"
                />
                <span
                  aria-hidden="true"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-[#38834B] peer-focus-visible:ring-offset-1 ${
                    checked
                      ? "border-[#38834B] bg-[#38834B] text-white"
                      : "border-[#102638]/25 bg-white text-transparent group-hover:border-[#38834B]"
                  }`}
                >
                  <Check size={11} strokeWidth={2.5} />
                </span>
                <span
                  className={`truncate transition-colors duration-150 ${
                    checked
                      ? "font-semibold text-[#243B60]"
                      : "text-[#60656B] group-hover:text-[#243B60]"
                  }`}
                >
                  {option.value}
                </span>
              </span>

              <span className="shrink-0 text-[11.5px] text-[#60656B]/75 tabular-nums">
                {option.count}
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
};

const SizeOptionGrid = ({ options, selectedValues, onToggle }) => {
  if (!options.length) {
    return (
      <p className="text-[12.5px] text-[#60656B]">
        No sizes in this collection.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((option) => {
        const active = selectedValues.includes(option.value);
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(option.value)}
            className={`min-w-[38px] px-2 py-1 text-[11.5px] font-semibold border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] ${
              active
                ? "border-[#38834B] bg-[#38834B] text-white"
                : "border-[#102638]/15 bg-white text-[#243B60] hover:border-[#38834B] hover:text-[#38834B]"
            }`}
          >
            {option.value}
          </button>
        );
      })}
    </div>
  );
};

/**
 * Sticky desktop filter sidebar and responsive mobile filter drawer (Fabric, Style, Size).
 */
const ProductFilters = ({
  filterOptions,
  selectedFabrics,
  selectedStyles,
  selectedSizes,
  onToggleFabric,
  onToggleStyle,
  onToggleSize,
  onClearAll,
  activeFilterCount,
  mobileOpen,
  onCloseMobile,
  resultCount,
}) => {
  const [openSections, setOpenSections] = useState({
    fabric: true,
    style: true,
    size: true,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseMobile?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, onCloseMobile]);

  const filterBody = (
    <div>
      <FilterAccordionSection
        title="Fabric"
        isOpen={openSections.fabric}
        onToggle={() => toggleSection("fabric")}
      >
        <CheckboxOptionList
          options={filterOptions.fabrics}
          selectedValues={selectedFabrics}
          onToggle={onToggleFabric}
        />
      </FilterAccordionSection>

      <FilterAccordionSection
        title="Style"
        isOpen={openSections.style}
        onToggle={() => toggleSection("style")}
      >
        <CheckboxOptionList
          options={filterOptions.styles}
          selectedValues={selectedStyles}
          onToggle={onToggleStyle}
        />
      </FilterAccordionSection>

      <FilterAccordionSection
        title="Size"
        isOpen={openSections.size}
        onToggle={() => toggleSection("size")}
      >
        <SizeOptionGrid
          options={filterOptions.sizes}
          selectedValues={selectedSizes}
          onToggle={onToggleSize}
        />
      </FilterAccordionSection>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label="Product filters"
        className="hidden lg:block lg:sticky lg:top-[105px]"
      >
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#102638]/[0.12]">
          <div className="flex items-center gap-2">
            <SlidersHorizontal
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="text-[#38834B]"
            />
            <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#243B60]">
              Filters
            </span>
          </div>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-[12px] font-medium text-[#38834B] hover:text-[#243B60] underline underline-offset-4 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
            >
              Clear all
            </button>
          )}
        </div>

        {filterBody}
      </aside>

      {/* Mobile / Tablet Slide-Over Filter Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters"
        >
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#102638]/40 transition-opacity"
          />

          <div className="fixed inset-y-0 left-0 flex w-full max-w-[330px] flex-col bg-white shadow-[0_20px_50px_rgba(16,38,56,0.2)]">
            <div className="flex items-center justify-between border-b border-[#102638]/[0.08] px-5 py-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-[#38834B]"
                />
                <span className="font-subheading text-[15px] font-bold uppercase tracking-[0.12em] text-[#243B60]">
                  Filters
                </span>
                {activeFilterCount > 0 && (
                  <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#38834B] px-1.5 text-[11px] font-semibold text-white tabular-nums">
                    {activeFilterCount}
                  </span>
                )}
              </div>

              <button
                type="button"
                aria-label="Close filters"
                onClick={onCloseMobile}
                className="p-1.5 text-[#243B60] hover:text-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
              >
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">{filterBody}</div>

            <div className="flex items-center gap-3 border-t border-[#102638]/[0.08] px-5 py-4 bg-white">
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="px-4 py-2.5 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#243B60] border border-[#102638]/20 hover:border-[#38834B] hover:text-[#38834B] transition-colors duration-150"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onCloseMobile}
                className="flex-1 bg-[#243B60] px-4 py-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#38834B] transition-colors duration-200"
              >
                View {resultCount} {resultCount === 1 ? "Product" : "Products"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductFilters;
