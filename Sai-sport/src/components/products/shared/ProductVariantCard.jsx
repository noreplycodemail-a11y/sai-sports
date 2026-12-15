import { useState } from "react";
import { ArrowUpRight, Shirt } from "lucide-react";
import { Link } from "react-router-dom";

const ProductVariantCard = ({ variant, collection, categoryId }) => {
  const [failedSrc, setFailedSrc] = useState(null);
  const [imageBackground, setImageBackground] = useState("#ECECEC");
  const hasError = !variant?.image || failedSrc === variant.image;

  const syncImageBackground = (event) => {
    const image = event.currentTarget;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    canvas.width = 1;
    canvas.height = 1;

    const cornerPoints = [
      [0, 0],
      [image.naturalWidth - 1, 0],
      [0, image.naturalHeight - 1],
      [image.naturalWidth - 1, image.naturalHeight - 1],
    ];
    const color = [0, 0, 0];

    cornerPoints.forEach(([x, y]) => {
      context.drawImage(image, x, y, 1, 1, 0, 0, 1, 1);
      const pixel = context.getImageData(0, 0, 1, 1).data;
      color[0] += pixel[0];
      color[1] += pixel[1];
      color[2] += pixel[2];
    });

    setImageBackground(
      `rgb(${color.map((channel) => Math.round(channel / cornerPoints.length)).join(" ")})`
    );
  };

  const detailsHref = `/products/${collection}/${encodeURIComponent(
    variant.id
  )}?category=${encodeURIComponent(categoryId)}`;

  return (
    <Link
      to={detailsHref}
      aria-label={`View details for ${variant.name} ${variant.code}`}
      className="product-variant-card group flex flex-col overflow-hidden rounded-[10px] border border-[#243B60]/10 bg-white transition-colors duration-300 hover:border-[#38834B]/55 focus:outline-none focus-visible:border-[#38834B] focus-visible:ring-2 focus-visible:ring-[#38834B]/35"
    >
      {/* Neutral Product Image Stage */}
      <div
        className="relative flex h-[230px] w-full items-center justify-center overflow-hidden p-3 sm:h-[280px] lg:h-[320px]"
        style={{ backgroundColor: imageBackground }}
      >
        {!hasError ? (
          <img
            src={variant.image}
            alt={variant.alt || variant.name}
            loading="eager"
            decoding="async"
            onLoad={syncImageBackground}
            onError={() => setFailedSrc(variant.image)}
            className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 text-[#243B60]/45">
            <Shirt className="h-9 w-9 stroke-[1.5]" aria-hidden="true" />
            <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.14em]">
              {variant?.code || "SAI SPORTS"}
            </span>
          </div>
        )}
        <span className="pointer-events-none absolute inset-x-3 bottom-3 z-10 inline-flex translate-y-1 items-center justify-center gap-1.5 bg-white/95 px-3 py-2 font-heading text-[10px] font-semibold uppercase tracking-[0.1em] text-[#243B60] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:text-[11px]">
          View Product Details
          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>

      {/* Variant Code & Label */}
      <div className="flex items-center justify-between gap-2 border-t border-[#243B60]/8 bg-white px-3.5 py-2.5">
        <div className="min-w-0">
          {variant?.code && (
            <span className="block font-heading text-[12px] font-bold uppercase tracking-[0.1em] text-[#38834B]">
              {variant.code}
            </span>
          )}
          <p className="mt-0.5 truncate text-[14px] font-medium text-[#243B60]">
            {variant?.name}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ProductVariantCard;
