import { Link } from "react-router-dom";

import WinterCollection from "../components/products/winter/WinterCollection";

const WinterCollectionPage = () => {
  return (
    <main className="bg-white">
      <div className="site-container pt-[96px] pb-4 sm:pt-[100px]">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#687787] sm:text-[13px]">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-[#38834B] focus:outline-none focus-visible:text-[#38834B]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  to="/products"
                  className="transition-colors hover:text-[#38834B] focus:outline-none focus-visible:text-[#38834B]"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#243B60]">
                Winter Collection
              </li>
            </ol>
          </nav>

          <Link
            to="/products#product-categories"
            className="text-[12px] font-semibold text-[#38834B] transition-colors hover:text-[#243B60] focus:outline-none focus-visible:underline sm:text-[13px]"
          >
            Back to Collections
          </Link>
        </div>
      </div>

      <WinterCollection />
    </main>
  );
};

export default WinterCollectionPage;
