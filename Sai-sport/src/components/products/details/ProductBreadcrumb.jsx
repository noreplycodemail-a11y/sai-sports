import { Link } from "react-router-dom";

/**
 * Compact editorial breadcrumb bar positioned immediately beneath the fixed navbar.
 */
const ProductBreadcrumb = ({ productName }) => {
  return (
    <div className="mt-[85px] w-full bg-white border-b border-[#102638]/[0.08]">
      <nav aria-label="Breadcrumb" className="site-container py-3">
        <ol className="flex flex-wrap items-center gap-2 text-[12.5px] leading-snug">
          <li>
            <Link
              to="/"
              className="font-medium text-[#60656B] transition-colors duration-200 hover:text-[#38834B] focus:outline-none focus-visible:underline"
            >
              Home
            </Link>
          </li>

          <li aria-hidden="true" className="text-[#60656B]/50 select-none">
            /
          </li>

          <li>
            <Link
              to="/products"
              className="font-medium text-[#60656B] transition-colors duration-200 hover:text-[#38834B] focus:outline-none focus-visible:underline"
            >
              Products
            </Link>
          </li>

          {productName && (
            <>
              <li aria-hidden="true" className="text-[#60656B]/50 select-none">
                /
              </li>
              <li>
                <span
                  aria-current="page"
                  className="font-semibold text-[#38834B]"
                >
                  {productName}
                </span>
              </li>
            </>
          )}
        </ol>
      </nav>
    </div>
  );
};

export default ProductBreadcrumb;
