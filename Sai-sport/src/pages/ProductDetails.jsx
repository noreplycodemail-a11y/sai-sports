import { useCallback, useRef, useState } from "react";
import {
  Link,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import ProductBreadcrumb from "../components/products/details/ProductBreadcrumb";
import ProductGallery from "../components/products/details/ProductGallery";
import ProductInformation from "../components/products/details/ProductInformation";
import ProductSpecifications from "../components/products/details/ProductSpecifications";
import RelatedProducts from "../components/products/details/RelatedProducts";
import QuoteModal from "../components/products/details/QuoteModal";
import { getProductById } from "../data/productsData";
import {
  COLLAR_CATEGORY_META,
  COTTON_SHORTS_CATEGORY_META,
  ROUND_NECK_CATEGORY_META,
  SPORTS_CATEGORY_META,
} from "../data/summerProducts";
import {
  HOODIES_CATEGORY_META,
  JACKETS_CATEGORY_META,
  TRACKSUITS_CATEGORY_META,
} from "../data/winterProducts";
import {
  useProductHeroDetailsAnimation,
  useQuoteButtonHover,
} from "../hooks/useProductDetailsAnimation";

const COLLECTIONS = {
  summer: {
    name: "Summer Collection",
    categories: [
      COLLAR_CATEGORY_META,
      ROUND_NECK_CATEGORY_META,
      SPORTS_CATEGORY_META,
      COTTON_SHORTS_CATEGORY_META,
    ],
  },
  winter: {
    name: "Winter Collection",
    categories: [
      TRACKSUITS_CATEGORY_META,
      HOODIES_CATEGORY_META,
      JACKETS_CATEGORY_META,
    ],
  },
};

const getCollectionProduct = (collection, productCode) => {
  const collectionId = collection?.toLowerCase();
  const collectionData = COLLECTIONS[collectionId];
  if (!collectionData || !productCode) return null;

  const products = collectionData.categories.flatMap((category) =>
    category.families.flatMap((family) =>
      family.variants.map((variant) => ({
        collection: collectionId,
        collectionName: collectionData.name,
        categoryId: category.id,
        categoryName: category.heading,
        family,
        variant,
      }))
    )
  );
  const normalizedCode = productCode.toLowerCase();
  const byId = products.find(
    (product) => product.variant.id.toLowerCase() === normalizedCode
  );
  if (byId) return byId;

  const byCode = products.filter(
    (product) => product.variant.code.toLowerCase() === normalizedCode
  );
  return byCode.length === 1 ? byCode[0] : null;
};

const getCollectionHref = (collection, categoryId) =>
  categoryId
    ? `/products/${collection}?category=${encodeURIComponent(categoryId)}`
    : `/products/${collection}`;

const CollectionProductBreadcrumb = ({
  collection,
  collectionData,
  categoryId,
  productName,
}) => {
  const collectionHref = getCollectionHref(collection, categoryId);

  return (
    <div className="mt-[85px] w-full border-b border-[#102638]/[0.08] bg-white">
      <nav
        aria-label="Breadcrumb"
        className="site-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3"
      >
        <ol className="flex flex-wrap items-center gap-2 text-[12px] leading-snug text-[#60656B] sm:text-[12.5px]">
          <li>
            <Link to="/" className="transition-colors hover:text-[#38834B]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              to="/products"
              className="transition-colors hover:text-[#38834B]"
            >
              Products
            </Link>
          </li>
          {collectionData && (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  to={collectionHref}
                  className="transition-colors hover:text-[#38834B]"
                >
                  {collectionData.name}
                </Link>
              </li>
            </>
          )}
          {productName && (
            <>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#243B60]">
                {productName}
              </li>
            </>
          )}
        </ol>
        <Link
          to={collectionData ? collectionHref : "/products#product-categories"}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#38834B] transition-colors hover:text-[#243B60] focus:outline-none focus-visible:underline sm:text-[13px]"
        >
          <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
          Back to Collection
        </Link>
      </nav>
    </div>
  );
};

const ProductDetailsContent = ({ product }) => {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const detailsMainRef = useRef(null);
  const quoteTriggerRef = useRef(null);

  useProductHeroDetailsAnimation(detailsMainRef, product.id);

  const handleOpenQuoteModal = useCallback((triggerEl) => {
    quoteTriggerRef.current = triggerEl ?? null;
    setQuoteModalOpen(true);
  }, []);

  const handleCloseQuoteModal = useCallback(() => {
    setQuoteModalOpen(false);
    requestAnimationFrame(() => {
      quoteTriggerRef.current?.focus();
    });
  }, []);

  return (
    <main className="w-full overflow-x-clip bg-white">
      <ProductBreadcrumb productName={product.name} />

      {/* Main Two-Column Editorial Product Section (50% / 50%) */}
      <section
        ref={detailsMainRef}
        aria-label={product.name}
        className="w-full bg-white py-5 sm:py-6 lg:py-7"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-9 xl:gap-10 items-stretch">
            <ProductGallery
              key={product.id}
              images={product.images}
              fallbackImage={product.image}
              productName={product.name}
              productId={product.id}
            />

            <ProductInformation
              product={product}
              onOpenQuoteModal={handleOpenQuoteModal}
            />
          </div>
        </div>
      </section>

      <ProductSpecifications product={product} />

      <RelatedProducts currentProduct={product} />

      {quoteModalOpen && (
        <QuoteModal
          isOpen={quoteModalOpen}
          productName={product.name}
          onClose={handleCloseQuoteModal}
        />
      )}
    </main>
  );
};

const CatalogueProductDetails = ({ product }) => {
  const { collection, collectionName, categoryId, categoryName, family, variant } =
    product;
  const [selectedVariantId, setSelectedVariantId] = useState(variant.id);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedBranding, setSelectedBranding] = useState([]);
  const [quantity, setQuantity] = useState("1");
  const [selectionErrors, setSelectionErrors] = useState({});
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const detailsMainRef = useRef(null);
  const quoteTriggerRef = useRef(null);
  const { handleMouseEnter, handleMouseLeave } =
    useQuoteButtonHover(quoteTriggerRef);

  const selectedVariant =
    family.variants.find((item) => item.id === selectedVariantId) || variant;
  const quantityIsValid =
    /^\d+$/.test(quantity) &&
    Number.isSafeInteger(Number(quantity)) &&
    Number(quantity) > 0;

  useProductHeroDetailsAnimation(
    detailsMainRef,
    `${collection}-${family.id}`
  );

  const handleOpenQuote = useCallback(() => {
    const errors = {
      size: family.sizes.length > 0 && !selectedSize,
      quantity: !quantityIsValid,
    };
    setSelectionErrors(errors);
    if (errors.size || errors.quantity) return;
    setQuoteModalOpen(true);
  }, [family.sizes.length, quantityIsValid, selectedSize]);

  const handleCloseQuote = useCallback(() => {
    setQuoteModalOpen(false);
    requestAnimationFrame(() => quoteTriggerRef.current?.focus());
  }, []);

  const toggleBrandingOption = (option) => {
    setSelectedBranding((current) =>
      current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option]
    );
  };

  const handleQuantityChange = (event) => {
    setQuantity(event.target.value);
    setSelectionErrors((current) => ({ ...current, quantity: false }));
  };

  const enquiryProductDetails = {
    collection: collectionName,
    category: categoryName,
    productCode: selectedVariant.code,
    colour: selectedVariant.name,
    size: selectedSize,
    brandingPreference: selectedBranding,
    brandingNote: family.brandingNote || "",
    quantity: Number(quantity),
  };

  return (
    <main className="w-full overflow-x-clip bg-white">
      <CollectionProductBreadcrumb
        collection={collection}
        collectionData={COLLECTIONS[collection]}
        categoryId={categoryId}
        productName={family.name}
      />

      <section
        ref={detailsMainRef}
        aria-label={`${family.name} product details`}
        className="w-full bg-white py-5 sm:py-6 lg:py-7"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-9 xl:gap-10">
            <ProductGallery
              images={[
                {
                  src: selectedVariant.image,
                  alt: selectedVariant.alt || family.name,
                },
              ]}
              fallbackImage={selectedVariant.image}
              productName={family.name}
              productId={selectedVariant.id}
              allowZoom
            />

            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="pd-info-stagger text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38834B]">
                  {collectionName} / {categoryName}
                </p>
                <h1 className="mt-1.5 font-subheading text-[26px] font-bold leading-[1.18] tracking-[-0.02em] text-[#243B60] sm:text-[30px] lg:text-[32px]">
                  <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                    <span className="pd-title-line block">
                      {family.name}
                    </span>
                  </span>
                </h1>
                <dl className="pd-info-stagger mt-3 grid grid-cols-2 gap-x-5 gap-y-3 border-y border-[#102638]/[0.1] py-3">
                  <div>
                    <dt className="text-[12px] leading-snug text-[#60656B]">
                      Product Code
                    </dt>
                    <dd className="mt-0.5 text-[14px] font-semibold text-[#243B60]">
                      {selectedVariant.code}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] leading-snug text-[#60656B]">
                      Colour
                    </dt>
                    <dd className="mt-0.5 text-[14px] font-semibold text-[#243B60]">
                      {selectedVariant.name}
                    </dd>
                  </div>
                  {family.fabric && (
                    <div className="col-span-2">
                      <dt className="text-[12px] leading-snug text-[#60656B]">
                        Fabric
                      </dt>
                      <dd className="mt-0.5 text-[14px] font-semibold text-[#243B60]">
                        {family.fabric}
                      </dd>
                    </div>
                  )}
                </dl>

                {family.description && (
                  <p className="pd-info-stagger mt-3 text-[14px] leading-[1.6] text-[#60656B] sm:text-[15px]">
                    {family.description}
                  </p>
                )}

                {family.variants.length > 0 && (
                  <fieldset className="pd-info-stagger mt-4">
                    <legend className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243B60]">
                      Available Colours
                    </legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {family.variants.map((item) => {
                        const active = selectedVariant.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={active}
                            aria-label={`${item.name}, product code ${item.code}`}
                            onClick={() => setSelectedVariantId(item.id)}
                            className={`inline-flex min-h-9 items-center gap-2 border px-3 py-1.5 text-left text-[12px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] ${
                              active
                                ? "border-[#243B60] bg-[#243B60] text-white"
                                : "border-[#243B60]/15 bg-white text-[#243B60] hover:border-[#38834B] hover:bg-[#EDF3EF]"
                            }`}
                          >
                            <span>{item.name}</span>
                            <span className={active ? "text-white/75" : "text-[#687787]"}>
                              {item.code}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {family.sizes?.length > 0 && (
                  <fieldset className="pd-info-stagger mt-4">
                    <legend className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243B60]">
                      Available Sizes
                    </legend>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {family.sizes.map((size) => {
                        const active = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setSelectedSize(size);
                              setSelectionErrors((current) => ({
                                ...current,
                                size: false,
                              }));
                            }}
                            className={`inline-flex h-[34px] min-w-[42px] items-center justify-center border px-2.5 text-[12px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] ${
                              active
                                ? "border-[#243B60] bg-[#243B60] text-white"
                                : "border-[#243B60]/20 bg-white text-[#243B60] hover:border-[#38834B]"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                    {selectionErrors.size && (
                      <p className="mt-1.5 text-[12px] text-red-700" role="alert">
                        Select an available size to request a quote.
                      </p>
                    )}
                  </fieldset>
                )}

                {(family.brandingOptions?.length > 0 || family.brandingNote) && (
                  <fieldset className="pd-info-stagger mt-4">
                    <legend className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243B60]">
                      Branding &amp; Customisation
                    </legend>
                    {family.brandingOptions?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {family.brandingOptions.map((option) => {
                          const checked = selectedBranding.includes(option);
                          return (
                            <label
                              key={option}
                              className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-[12px] transition-colors ${
                                checked
                                  ? "border-[#38834B] bg-[#EDF3EF] text-[#243B60]"
                                  : "border-[#243B60]/15 bg-white text-[#243B60] hover:border-[#38834B]"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleBrandingOption(option)}
                                className="h-4 w-4 shrink-0 accent-[#38834B] focus-visible:outline-2 focus-visible:outline-[#243B60]"
                              />
                              {option}
                            </label>
                          );
                        })}
                      </div>
                    )}
                    {family.brandingNote && (
                      <p className="mt-2 max-w-[540px] text-[12px] leading-[1.5] text-[#60656B]">
                        {family.brandingNote}
                      </p>
                    )}
                  </fieldset>
                )}

                <div className="pd-info-stagger mt-4">
                  <label
                    htmlFor="catalogue-product-quantity"
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243B60]"
                  >
                    Required Quantity
                  </label>
                  <input
                    id="catalogue-product-quantity"
                    type="number"
                    min="1"
                    step="1"
                    inputMode="numeric"
                    value={quantity}
                    onChange={handleQuantityChange}
                    aria-invalid={Boolean(selectionErrors.quantity)}
                    aria-describedby={
                      selectionErrors.quantity
                        ? "catalogue-product-quantity-error"
                        : undefined
                    }
                    className="mt-1.5 block h-10 w-full max-w-[180px] border border-[#243B60]/20 bg-white px-3 text-[14px] text-[#243B60] focus:border-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]/25"
                  />
                  {selectionErrors.quantity && (
                    <p
                      id="catalogue-product-quantity-error"
                      className="mt-1.5 text-[12px] text-red-700"
                      role="alert"
                    >
                      Enter a whole number greater than zero.
                    </p>
                  )}
                </div>
              </div>

              <div className="pd-info-stagger mt-5">
                <button
                  ref={quoteTriggerRef}
                  type="button"
                  onClick={handleOpenQuote}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="flex h-[46px] w-full items-center justify-between bg-[#38834B] px-5 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-[#2F6F3F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B60] focus-visible:ring-offset-2 motion-reduce:transition-none"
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
          </div>
        </div>
      </section>

      {quoteModalOpen && (
        <QuoteModal
          isOpen
          productName={family.name}
          productDetails={enquiryProductDetails}
          onClose={handleCloseQuote}
        />
      )}
    </main>
  );
};

const CatalogueProductNotFound = ({ collection, collectionData, categoryId }) => (
  <main className="w-full overflow-x-clip bg-white">
    <CollectionProductBreadcrumb
      collection={collection}
      collectionData={collectionData}
      categoryId={categoryId}
    />
    <section
      aria-label="Product Not Found"
      className="site-container py-14 text-center sm:py-20"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#38834B] sm:text-xs">
        CATALOGUE ITEM UNAVAILABLE
      </p>
      <h1 className="mt-2.5 font-heading text-[34px] font-black leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[42px]">
        Product Not Found
      </h1>
      <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-[1.6] text-[#60656B] sm:text-[16px]">
        The requested item could not be found in this collection.
      </p>
      <Link
        to={collectionData ? getCollectionHref(collection, categoryId) : "/products"}
        className="mt-7 inline-flex items-center gap-2 bg-[#243B60] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#38834B]"
      >
        <ArrowLeft size={16} strokeWidth={1.85} aria-hidden="true" />
        Back to {collectionData ? "Collection" : "Products"}
      </Link>
    </section>
  </main>
);

const ProductDetails = () => {
  const { id, collection, productCode } = useParams();
  const [searchParams] = useSearchParams();

  if (collection && productCode) {
    const collectionId = collection.toLowerCase();
    const collectionData = COLLECTIONS[collectionId];
    const validCategory = collectionData?.categories.find(
      (category) => category.id === searchParams.get("category")
    );
    const catalogueProduct = getCollectionProduct(collectionId, productCode);

    return catalogueProduct ? (
      <CatalogueProductDetails
        key={`${collectionId}-${catalogueProduct.family.id}-${catalogueProduct.variant.id}`}
        product={catalogueProduct}
      />
    ) : (
      <CatalogueProductNotFound
        collection={collectionId}
        collectionData={collectionData}
        categoryId={
          validCategory?.id || collectionData?.categories[0]?.id
        }
      />
    );
  }

  const product = getProductById(id);

  if (!product) {
    return (
      <main className="w-full overflow-x-clip bg-white">
        <ProductBreadcrumb />
        <section
          aria-label="Product Not Found"
          className="site-container py-14 sm:py-20 text-center"
        >
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#38834B]">
            CATALOGUE ITEM UNAVAILABLE
          </p>
          <h1 className="mt-2.5 font-heading text-[34px] sm:text-[42px] font-black leading-[1.1] tracking-[-0.025em] text-[#243B60]">
            Product Not Found
          </h1>
          <p className="mt-3 mx-auto max-w-[460px] text-[15px] sm:text-[16px] leading-[1.6] text-[#60656B]">
            The requested apparel item could not be found or may have moved in
            our collection.
          </p>
          <div className="mt-7">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-[#243B60] px-6 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#38834B]"
            >
              <ArrowLeft size={16} strokeWidth={1.85} aria-hidden="true" />
              <span>Back to Products</span>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return <ProductDetailsContent key={product.id} product={product} />;
};

export default ProductDetails;
