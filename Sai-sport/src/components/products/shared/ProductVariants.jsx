import ProductVariantCard from "./ProductVariantCard";

const ProductVariants = ({
  variants = [],
  collection,
  categoryId,
}) => {
  if (!variants.length) return null;

  const gridColsClass =
    variants.length === 1
      ? "grid-cols-1 sm:grid-cols-2"
      : variants.length === 2
      ? "grid-cols-2"
      : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4";

  return (
    <div className={`grid gap-4 sm:gap-5 ${gridColsClass}`}>
      {variants.map((variant) => (
        <ProductVariantCard
          key={variant.id || variant.code}
          variant={variant}
          collection={collection}
          categoryId={categoryId}
        />
      ))}
    </div>
  );
};

export default ProductVariants;
