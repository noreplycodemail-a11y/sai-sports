import { useMemo, useRef } from "react";

import ProductCard from "../ProductCard";
import { getRelatedProducts } from "../../../data/productsData";
import { useSectionStaggerAnimation } from "../../../hooks/useProductDetailsAnimation";

/**
 * Displays up to 4 related products from the same category, excluding the active item.
 */
const RelatedProducts = ({ currentProduct }) => {
  const sectionRef = useRef(null);

  const related = useMemo(
    () => getRelatedProducts(currentProduct, 4),
    [currentProduct]
  );

  useSectionStaggerAnimation(
    sectionRef,
    ".pd-related-reveal, .product-card-reveal",
    currentProduct?.id
  );

  if (related.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      aria-label="Explore More from Our Collection"
      className="w-full bg-white py-6 sm:py-8 lg:py-10 border-t border-[#102638]/[0.08]"
    >
      <div className="site-container">
        <div className="mb-7 sm:mb-8">
          <p className="pd-related-reveal text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#38834B]">
            {currentProduct.categoryLabel}
          </p>
          <h2 className="pd-related-reveal mt-1.5 font-heading text-[24px] sm:text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#243B60]">
            Explore More from Our Collection.
          </h2>
        </div>

        <div className="grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 sm:gap-x-6">
          {related.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;
