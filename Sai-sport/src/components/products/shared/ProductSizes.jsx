const ProductSizes = ({ sizes = [] }) => {
  if (!sizes.length) return null;

  return (
    <div className="flex flex-col gap-2">
      <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#687787]">
        Available Sizes
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        {sizes.map((size) => (
          <span
            key={size}
            className="inline-flex h-8 min-w-[38px] items-center justify-center rounded-[6px] border border-[#243B60]/14 bg-[#F8FAF9] px-2.5 font-heading text-[12px] font-semibold text-[#243B60]"
          >
            {size}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProductSizes;
