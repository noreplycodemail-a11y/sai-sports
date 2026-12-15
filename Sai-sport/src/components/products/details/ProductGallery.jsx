import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

import { useGallerySwitchAnimation } from "../../../hooks/useProductDetailsAnimation";

/**
 * Dynamic product image gallery. Hides navigation arrows, counter, and thumbnails for single-image products.
 */
const ProductGallery = ({
  images = [],
  fallbackImage,
  productName,
  productId,
  allowZoom = false,
}) => {
  const galleryImages = useMemo(() => {
    if (Array.isArray(images) && images.length > 0) {
      return images.map((item) =>
        typeof item === "string"
          ? { src: item, alt: productName }
          : { src: item.src, alt: item.alt || productName }
      );
    }
    return fallbackImage ? [{ src: fallbackImage, alt: productName }] : [];
  }, [images, fallbackImage, productName]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const mainImageRef = useRef(null);
  const zoomTriggerRef = useRef(null);
  const closeLightboxRef = useRef(null);

  const safeIndex =
    galleryImages.length > 0 ? Math.min(activeIndex, galleryImages.length - 1) : 0;
  const currentImage = galleryImages[safeIndex] ?? null;
  const hasMultipleImages = galleryImages.length > 1;

  useGallerySwitchAnimation(
    mainImageRef,
    safeIndex,
    productId,
    allowZoom
  );

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const zoomTrigger = zoomTriggerRef.current;
    document.body.style.overflow = "hidden";
    closeLightboxRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsLightboxOpen(false);
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeLightboxRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      zoomTrigger?.focus();
    };
  }, [isLightboxOpen]);

  const handlePrev = () => {
    if (!hasMultipleImages) return;
    setActiveIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  const handleNext = () => {
    if (!hasMultipleImages) return;
    setActiveIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handleKeyDown = (event) => {
    if (!hasMultipleImages) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  if (!currentImage) return null;

  return (
    <div
      tabIndex={hasMultipleImages ? 0 : undefined}
      onKeyDown={handleKeyDown}
      aria-label={`${productName} image gallery`}
      className="flex h-full w-full flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
    >
      {/* Main Neutral Image Frame (matches right column height on desktop without intrinsic image stretch) */}
      <div className="pd-gallery-mask relative h-[300px] sm:h-[360px] lg:h-auto lg:min-h-[430px] lg:flex-1 w-full overflow-hidden bg-[#F3F5F4]">
        <img
          ref={mainImageRef}
          src={currentImage.src}
          alt={currentImage.alt}
          loading="eager"
          decoding="async"
          className="pd-gallery-img absolute inset-0 h-full w-full object-contain object-center will-change-transform"
        />

        {allowZoom && (
          <button
            ref={zoomTriggerRef}
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={`View enlarged ${currentImage.alt || productName} image`}
            className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 border border-[#243B60]/10 bg-white/95 px-3 py-2 text-[11px] font-semibold text-[#243B60] transition-colors hover:border-[#38834B] hover:text-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
          >
            <ZoomIn size={15} strokeWidth={1.8} aria-hidden="true" />
            Enlarge Image
          </button>
        )}

        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center bg-white/90 text-[#243B60] border border-[#102638]/10 transition-colors duration-200 hover:bg-[#38834B] hover:text-white hover:border-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
            >
              <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center bg-white/90 text-[#243B60] border border-[#102638]/10 transition-colors duration-200 hover:bg-[#38834B] hover:text-white hover:border-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
            >
              <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <div
              aria-live="polite"
              className="absolute bottom-3 right-3 bg-white/90 px-2.5 py-1 text-[11.5px] font-semibold tracking-[0.12em] text-[#243B60] tabular-nums"
            >
              {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(galleryImages.length).padStart(2, "0")}
            </div>
          </>
        )}
      </div>

      {/* Clickable Thumbnails (hidden for single-image products) */}
      {hasMultipleImages && (
        <div
          role="group"
          aria-label="Product image thumbnails"
          className="mt-3 flex items-center gap-2.5 overflow-x-auto pb-1"
        >
          {galleryImages.map((img, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1} of ${galleryImages.length}`}
                aria-pressed={isSelected}
                className={`relative h-16 w-14 shrink-0 overflow-hidden bg-[#F3F5F4] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] ${
                  isSelected
                    ? "ring-2 ring-[#38834B]"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={img.src}
                  alt=""
                  className="h-full w-full object-contain object-center"
                />
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#38834B] transition-transform duration-200 origin-left ${
                    isSelected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}

      {allowZoom && isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} product image`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsLightboxOpen(false);
            }
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#142237]/90 p-4 sm:p-8"
        >
          <button
            ref={closeLightboxRef}
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close enlarged product image"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-white text-[#243B60] transition-colors hover:bg-[#EDF3EF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
          >
            <X size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            className="max-h-[88svh] max-w-[92vw] object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
