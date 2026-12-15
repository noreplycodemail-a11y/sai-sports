import { Minus, Plus } from "lucide-react";

import BlogCardContent from "./BlogCardContent";

/**
 * Interactive editorial blog card displaying a bright cover image with bottom gradient scrim,
 * rotating plus/minus toggle icon, white date and title overlay, and concise expandable preview.
 */
const BlogCard = ({
  post,
  isActive,
  isExpanded,
  onToggle,
  cardRef,
  mediaBoxRef,
}) => {
  const panelId = `blog-panel-${post.id}`;

  return (
    <article
      ref={cardRef}
      className="blog-card min-w-0 w-full bg-white"
    >
      <div className="blog-card-mask will-change-[clip-path,opacity]">
        <div
          ref={mediaBoxRef}
          className="relative h-[270px] w-full overflow-hidden rounded-[8px] sm:h-[290px] md:h-[250px] lg:h-[320px]"
        >
          <button
            type="button"
            onClick={() => onToggle(post.id)}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className="group/card relative block h-full w-full cursor-pointer overflow-hidden rounded-[8px] bg-[#102338] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2"
          >
            {/* Clear, Bright Blog Cover Image */}
            <img
              src={post.image}
              alt={post.alt || post.title}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: post.objectPosition || "50% 40%" }}
              className="h-full w-full object-cover brightness-[1.04] contrast-[1.02] transition-transform duration-700 ease-out group-hover/card:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none"
            />

            {/* Bottom-Focused Transparent-to-Dark Gradient Scrim (Upper Image Remains Bright) */}
            <span
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(to top, rgba(7, 17, 28, 0.86) 0%, rgba(7, 17, 28, 0.44) 32%, rgba(7, 17, 28, 0.08) 54%, rgba(7, 17, 28, 0) 76%)",
              }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover/card:opacity-0"
            />
            <span
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(to top, rgba(6, 15, 25, 0.92) 0%, rgba(6, 15, 25, 0.52) 36%, rgba(6, 15, 25, 0.12) 58%, rgba(6, 15, 25, 0) 80%)",
              }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
            />

            {/* Top-Right Translucent Circular Plus / Minus Toggle Icon with Rotation */}
            <span
              aria-hidden="true"
              className={`absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border text-white backdrop-blur-md transition-colors duration-300 sm:top-5 sm:right-5 sm:h-10 sm:w-10 ${
                isExpanded
                  ? "border-[#38834B] bg-[#38834B]"
                  : "border-white/55 bg-white/15 group-hover/card:border-[#38834B] group-hover/card:bg-[#38834B]"
              }`}
            >
              <span className="relative flex h-[17px] w-[17px] items-center justify-center">
                <Plus
                  size={17}
                  strokeWidth={2.2}
                  className={`absolute transition-all duration-300 ease-out motion-reduce:transition-none ${
                    isExpanded
                      ? "rotate-90 scale-75 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                  }`}
                />
                <Minus
                  size={17}
                  strokeWidth={2.2}
                  className={`absolute transition-all duration-300 ease-out motion-reduce:transition-none ${
                    isExpanded
                      ? "rotate-0 scale-100 opacity-100"
                      : "-rotate-90 scale-75 opacity-0"
                  }`}
                />
              </span>
            </span>

            {/* Bottom Overlay Content: Publication Date & Title */}
            <span className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-5 sm:p-6">
              <time
                dateTime="2025-02-05"
                className="mb-1.5 block text-[12px] font-medium tracking-[0.04em] text-white/90 sm:text-[12.5px]"
              >
                {post.date}
              </time>

              <h3
                className={`font-heading font-bold leading-[1.24] tracking-[-0.02em] text-white transition-[font-size] duration-600 ease-out ${
                  isActive
                    ? "text-[21px] sm:text-[23px] md:text-[20px] lg:text-[26px] xl:text-[27px]"
                    : "text-[20px] sm:text-[22px] md:text-[16.5px] lg:text-[20px] xl:text-[21px]"
                }`}
              >
                {post.title}
              </h3>
            </span>
          </button>
        </div>
      </div>

      {/* Expandable 3-4 Line Description Preview Below Image */}
      <BlogCardContent
        id={panelId}
        slug={post.slug}
        description={post.description}
        isExpanded={isExpanded}
      />
    </article>
  );
};

export default BlogCard;
