import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Minimal pagination controls for the product catalogue grid.
 */
const ProductPagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav
      aria-label="Product pagination"
      className="mt-12 pt-8 border-t border-[#102638]/[0.08] flex items-center justify-between gap-4"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Previous page"
        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#243B60] hover:text-[#38834B] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:text-[#243B60] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
      >
        <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>Prev</span>
      </button>

      <div className="flex items-center gap-1.5">
        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-label={`Page ${page}`}
              aria-current={isCurrent ? "page" : undefined}
              className={`h-9 min-w-9 px-2.5 text-[13px] font-semibold tabular-nums transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] ${
                isCurrent
                  ? "bg-[#243B60] text-white"
                  : "text-[#60656B] hover:bg-[#F3F5F4] hover:text-[#243B60]"
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#243B60] hover:text-[#38834B] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:text-[#243B60] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
      >
        <span>Next</span>
        <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </nav>
  );
};

export default ProductPagination;
