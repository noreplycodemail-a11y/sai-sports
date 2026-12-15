import { useCallback, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";
import ProductPagination from "./ProductPagination";
import {
  PRODUCTS_DATA,
  PRODUCT_SORT_OPTIONS,
  extractFilterOptions,
  filterAndSortProducts,
} from "../../data/productsData";
import { PRODUCT_CATEGORIES } from "../../data/productCategories";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";
import { getLenis } from "../../hooks/useLenis";

gsap.registerPlugin(ScrollTrigger);

const ITEMS_PER_PAGE = 9;

const toggleArrayItem = (list, value) =>
  list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];

/**
 * Editorial product catalogue section with sticky filters, search, sorting, 3-column grid, and pagination.
 */
const ProductCollection = ({
  id = "product-collection",
  selectedCategory = "all",
  products = PRODUCTS_DATA,
}) => {
  const [selectedFabrics, setSelectedFabrics] = useState([]);
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const hasAnimatedGridRef = useRef(false);

  const categoryProducts = useMemo(
    () =>
      selectedCategory === "all"
        ? products
        : products.filter((product) => product.category === selectedCategory),
    [products, selectedCategory]
  );

  const filterOptions = useMemo(
    () => extractFilterOptions(categoryProducts),
    [categoryProducts]
  );

  const activeFabrics = useMemo(() => {
    const valid = new Set(filterOptions.fabrics.map((f) => f.value));
    return selectedFabrics.filter((item) => valid.has(item));
  }, [filterOptions.fabrics, selectedFabrics]);

  const activeStyles = useMemo(() => {
    const valid = new Set(filterOptions.styles.map((s) => s.value));
    return selectedStyles.filter((item) => valid.has(item));
  }, [filterOptions.styles, selectedStyles]);

  const activeSizes = useMemo(() => {
    const valid = new Set(filterOptions.sizes.map((s) => s.value));
    return selectedSizes.filter((item) => valid.has(item));
  }, [filterOptions.sizes, selectedSizes]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        category: selectedCategory,
        fabrics: activeFabrics,
        styles: activeStyles,
        sizes: activeSizes,
        search: searchQuery,
        sortBy,
      }),
    [
      products,
      selectedCategory,
      activeFabrics,
      activeStyles,
      activeSizes,
      searchQuery,
      sortBy,
    ]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const activeFilterCount =
    activeFabrics.length +
    activeStyles.length +
    activeSizes.length +
    (searchQuery.trim() ? 1 : 0);

  const activeCategoryLabel =
    PRODUCT_CATEGORIES.find((cat) => cat.id === selectedCategory)?.label ??
    "All Products";

  const handleToggleFabric = useCallback((fabric) => {
    setSelectedFabrics((prev) => toggleArrayItem(prev, fabric));
    setCurrentPage(1);
  }, []);

  const handleToggleStyle = useCallback((style) => {
    setSelectedStyles((prev) => toggleArrayItem(prev, style));
    setCurrentPage(1);
  }, []);

  const handleToggleSize = useCallback((size) => {
    setSelectedSizes((prev) => toggleArrayItem(prev, size));
    setCurrentPage(1);
  }, []);

  const handleSearchChange = useCallback((event) => {
    setSearchQuery(event.target.value);
    setCurrentPage(1);
  }, []);

  const handleSortChange = useCallback((event) => {
    setSortBy(event.target.value);
    setCurrentPage(1);
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedFabrics([]);
    setSelectedStyles([]);
    setSelectedSizes([]);
    setSearchQuery("");
    setCurrentPage(1);
  }, []);

  const handlePageChange = useCallback((nextPage) => {
    setCurrentPage(nextPage);

    const target = sectionRef.current;
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, {
        offset: -90,
        immediate: prefersReducedMotion,
      });
      return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, []);

  // Section heading fade-up reveal
  useGsapContext(
    headerRef,
    (scopeEl) => {
      const items = selectInScope(scopeEl, ".collection-heading-reveal");
      if (!items.length) return;

      gsap.from(items, {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: scopeEl,
          start: "top 90%",
          once: true,
        },
      });
    },
    {
      onReducedMotion: (scopeEl) => {
        const items = selectInScope(scopeEl, ".collection-heading-reveal");
        if (items.length) gsap.set(items, { clearProps: "all" });
      },
    }
  );

  // Staggered product card reveal on initial scroll & filter/page updates
  const filterSignature = `${selectedCategory}|${safePage}|${sortBy}|${searchQuery}|${activeFabrics.join(",")}|${activeStyles.join(",")}|${activeSizes.join(",")}`;

  useGsapContext(
    gridRef,
    (scopeEl) => {
      const cards = selectInScope(scopeEl, ".product-card-reveal");
      if (!cards.length) return;

      if (!hasAnimatedGridRef.current) {
        hasAnimatedGridRef.current = true;
        gsap.from(cards, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: scopeEl,
            start: "top 90%",
            once: true,
          },
        });
      } else {
        gsap.from(cards, {
          y: 12,
          opacity: 0,
          duration: 0.42,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      }
    },
    {
      deps: [filterSignature],
      onReducedMotion: (scopeEl) => {
        const cards = selectInScope(scopeEl, ".product-card-reveal");
        if (cards.length) gsap.set(cards, { clearProps: "all" });
      },
    }
  );

  const rangeStart =
    filteredProducts.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const rangeEnd = Math.min(
    safePage * ITEMS_PER_PAGE,
    filteredProducts.length
  );

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="Product Collection"
      className="w-full bg-white py-12 sm:py-14 lg:py-16"
    >
      <div className="site-container">
        {/* Section Heading */}
        <div ref={headerRef} className="max-w-[680px]">
          <p className="collection-heading-reveal text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#38834B]">
            ENGINEERED FOR EXCELLENCE
          </p>
          <h2 className="collection-heading-reveal mt-2 font-heading text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.12] tracking-[-0.025em] text-[#243B60]">
            Performance Meets Purpose.
          </h2>
          <p className="collection-heading-reveal mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#60656B]">
            Discover apparel crafted for comfort, identity and performance.
          </p>
        </div>

        {/* Sticky Filter Sidebar + Catalogue Grid */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[252px_minmax(0,1fr)] gap-8 lg:gap-10 items-start">
          <ProductFilters
            filterOptions={filterOptions}
            selectedFabrics={activeFabrics}
            selectedStyles={activeStyles}
            selectedSizes={activeSizes}
            onToggleFabric={handleToggleFabric}
            onToggleStyle={handleToggleStyle}
            onToggleSize={handleToggleSize}
            onClearAll={handleClearAll}
            activeFilterCount={activeFilterCount}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
            resultCount={filteredProducts.length}
          />

          <div className="min-w-0">
            {/* Catalogue Toolbar: Count, Mobile Filter Button, Search, Sort */}
            <div className="pb-5 mb-7 border-b border-[#102638]/[0.1] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] text-[#60656B]">
                  {filteredProducts.length > 0 ? (
                    <>
                      Showing{" "}
                      <span className="font-semibold text-[#243B60] tabular-nums">
                        {rangeStart}–{rangeEnd}
                      </span>{" "}
                      of{" "}
                      <span className="font-semibold text-[#243B60] tabular-nums">
                        {filteredProducts.length}
                      </span>{" "}
                      in {activeCategoryLabel}
                    </>
                  ) : (
                    <>
                      <span className="font-semibold text-[#243B60]">0</span>{" "}
                      products in {activeCategoryLabel}
                    </>
                  )}
                </p>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 border border-[#102638]/20 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#243B60] hover:border-[#38834B] hover:text-[#38834B] transition-colors duration-150"
                >
                  <SlidersHorizontal
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#38834B] px-1 text-[10px] text-white tabular-nums">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>

              {/* Search & Sort Controls */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-[220px]">
                  <Search
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#60656B]"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Search apparel, fabric..."
                    aria-label="Search products"
                    className="w-full border border-[#102638]/15 bg-white py-2 pl-9 pr-8 text-[13px] text-[#243B60] placeholder:text-[#60656B]/70 focus:border-[#38834B] focus:outline-none transition-colors duration-150"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setCurrentPage(1);
                      }}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#60656B] hover:text-[#243B60]"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div className="relative shrink-0">
                  <select
                    value={sortBy}
                    onChange={handleSortChange}
                    aria-label="Sort products"
                    className="appearance-none border border-[#102638]/15 bg-white py-2 pl-3.5 pr-8 text-[13px] font-medium text-[#243B60] focus:border-[#38834B] focus:outline-none cursor-pointer transition-colors duration-150"
                  >
                    {PRODUCT_SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#60656B]"
                  />
                </div>
              </div>
            </div>

            {/* Product Grid or Empty State */}
            <div ref={gridRef}>
              {paginatedProducts.length > 0 ? (
                <div className="grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8 sm:gap-x-6 sm:gap-y-9 lg:gap-x-7">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="py-16 px-6 text-center bg-[#F3F5F4]/60 border border-[#102638]/[0.06]">
                  <p className="font-subheading text-[18px] font-semibold tracking-[-0.01em] text-[#243B60]">
                    No apparel matches your current selection.
                  </p>
                  <p className="mt-1.5 text-[13.5px] text-[#60656B]">
                    Try adjusting your fabric, style, size, or search terms.
                  </p>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={handleClearAll}
                      className="mt-5 inline-flex items-center justify-center bg-[#243B60] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#38834B] transition-colors duration-200"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Pagination */}
            <ProductPagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCollection;
