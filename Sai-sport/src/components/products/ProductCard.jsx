import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

/**
 * Editorial portrait product card for the Sai Sports India collection grid.
 */
const ProductCard = ({ product }) => {
  const detailPath = `/products/${product.id}`;

  return (
    <Link
      to={detailPath}
      state={{ product }}
      className="product-card-reveal group flex h-full flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-4"
    >
      {/* Portrait 3:4 Image Frame */}
      <div className="group/image relative aspect-[3/4] w-full overflow-hidden bg-[#F3F5F4]">
        <img
          src={product.image}
          alt={product.alt || product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/image:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none"
        />

        {/* Dark Navy Hover Reveal Overlay (triggers strictly on image hover) */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center justify-between absolute inset-x-0 bottom-0 bg-[#102638] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white translate-y-full opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/image:translate-y-0 group-hover/image:opacity-100 motion-reduce:transition-none"
        >
          <span>Explore Product</span>
          <ArrowUpRight size={14} strokeWidth={1.75} />
        </div>
      </div>

      {/* Borderless Editorial Product Information */}
      <div className="pt-3.5 flex flex-col flex-1">
        <p className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38834B]">
          {product.categoryLabel}
        </p>

        <h3 className="mt-1.5 font-subheading text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#243B60] transition-colors duration-200 group-hover:text-[#38834B]">
          {product.name}
        </h3>

        <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#60656B]">
          {product.fabric} &middot; {product.style}
        </p>

        <p className="mt-1 text-[11.5px] leading-[1.4] tracking-[0.03em] text-[#60656B]/85">
          Sizes: {product.sizes.join(", ")}
        </p>

        <div className="mt-auto pt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#243B60] transition-colors duration-200 group-hover:text-[#38834B]">
          <span>Explore Product</span>
          <ArrowUpRight
            size={14}
            strokeWidth={1.85}
            aria-hidden="true"
            className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
          />
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
