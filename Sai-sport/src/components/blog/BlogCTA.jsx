import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { BLOG_CTA_DATA } from "../../data/blogData";
import { useBlogCtaReveal } from "../../hooks/useBlogAnimations";

/**
 * Reusable inset soft sage-green CTA banner shared by Blog and BlogDetails pages,
 * featuring an animated Explore Products button and a clickable circular Contact Us link.
 */
const BlogCTA = () => {
  const ctaRef = useRef(null);
  useBlogCtaReveal(ctaRef);

  return (
    <section
      ref={ctaRef}
      aria-label="Start Your Apparel Project"
      className="w-full bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="site-container">
        <div className="blog-details-cta flex flex-col justify-between gap-7 rounded-[12px] border border-[#38834B]/18 bg-[#EDF4EF] px-6 py-7 sm:flex-row sm:items-center sm:px-10 sm:py-8 lg:min-h-[228px] lg:gap-10 lg:px-14 lg:py-7">
          {/* Left Content */}
          <div className="max-w-[820px]">
            <p className="blog-details-cta-eyebrow text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#38834B]">
              BUILT FOR YOUR REQUIREMENTS
            </p>

            <h2 className="font-heading mt-2 text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B60] sm:text-[32px] lg:text-[36px]">
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span className="blog-details-cta-heading block will-change-transform">
                  {BLOG_CTA_DATA.headingLead}{" "}
                  <span className="text-[#38834B]">
                    {BLOG_CTA_DATA.headingAccent}
                  </span>
                </span>
              </span>
            </h2>

            <p className="blog-details-cta-desc mt-2 max-w-[660px] text-[15px] leading-[1.6] text-[#4E5A65] sm:text-[15.5px]">
              {BLOG_CTA_DATA.description}
            </p>

            <div className="blog-details-cta-btn mt-5">
              <Link
                to={BLOG_CTA_DATA.secondaryAction.to}
                className="group/btn relative inline-flex h-[46px] items-center justify-center gap-2.5 overflow-hidden rounded-[8px] bg-[#38834B] px-6 text-[13.5px] font-semibold text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B60] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EDF4EF] motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-[#243B60] transition-transform duration-350 ease-out group-hover/btn:translate-x-0 group-focus-visible/btn:translate-x-0 motion-reduce:transition-none"
                />
                <span className="pointer-events-none relative z-10">
                  {BLOG_CTA_DATA.secondaryAction.label}
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>

          {/* Right Clickable Circular Arrow Button with Tooltip */}
          <div className="blog-details-cta-arrow flex shrink-0 items-center sm:justify-center">
            <Link
              to={BLOG_CTA_DATA.primaryAction.to}
              aria-label="Get In Touch"
              className="group/arrow relative flex h-[108px] w-[108px] cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EDF4EF] sm:h-[124px] sm:w-[124px] lg:h-[148px] lg:w-[148px]"
            >
              {/* Subtle Hover / Focus Tooltip */}
              <span
                role="tooltip"
                className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-[#243B60] px-3 py-1 text-[11px] font-medium tracking-[0.03em] text-white opacity-0 shadow-xs transition-all duration-300 ease-out group-hover/arrow:translate-y-0 group-hover/arrow:opacity-100 group-focus-visible/arrow:translate-y-0 group-focus-visible/arrow:opacity-100 motion-reduce:transition-none"
              >
                Get In Touch
              </span>

              {/* Expanding Outer Circular Border */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-[#38834B]/24 transition-all duration-350 ease-out group-hover/arrow:scale-[1.08] group-hover/arrow:border-[#38834B]/55 group-focus-visible/arrow:scale-[1.08] group-focus-visible/arrow:border-[#38834B]/55 motion-reduce:transform-none motion-reduce:transition-none"
              />

              {/* Inner Circle + Arrow */}
              <span
                aria-hidden="true"
                className="relative flex h-[78px] w-[78px] items-center justify-center rounded-full border border-[#243B60]/14 bg-white/65 transition-all duration-350 ease-out group-hover/arrow:border-[#38834B] group-hover/arrow:bg-[#38834B] group-focus-visible/arrow:border-[#38834B] group-focus-visible/arrow:bg-[#38834B] motion-reduce:transition-none sm:h-[90px] sm:w-[90px] lg:h-[108px] lg:w-[108px]"
              >
                <ArrowUpRight
                  size={40}
                  strokeWidth={1.35}
                  className="text-[#38834B] transition-all duration-350 ease-out group-hover/arrow:translate-x-1 group-hover/arrow:-translate-y-1 group-hover/arrow:text-white group-focus-visible/arrow:translate-x-1 group-focus-visible/arrow:-translate-y-1 group-focus-visible/arrow:text-white motion-reduce:transform-none motion-reduce:transition-none lg:h-[44px] lg:w-[44px]"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogCTA;
