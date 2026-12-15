import { useRef } from "react";
import { Link } from "react-router-dom";

import { BLOG_HERO_DATA } from "../../data/blogData";
import { useBlogHeroReveal } from "../../hooks/useBlogAnimations";

const BlogHero = () => {
  const heroRef = useRef(null);
  useBlogHeroReveal(heroRef);

  return (
    <section
      ref={heroRef}
      aria-label="Blog Banner"
      className="relative isolate flex h-[470px] w-full items-end overflow-hidden bg-[#0A1624] pt-[85px] sm:h-[500px] lg:h-[520px]"
    >
      {/* Background Sportswear Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <img
          src={BLOG_HERO_DATA.image}
          alt={BLOG_HERO_DATA.imageAlt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Dark Navy Overlay for Clear Text Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#091525]/92 via-[#0C1D33]/74 to-[#091525]/52"
      />

      {/* Left-Aligned Breadcrumb & Heading */}
      <div className="site-container relative z-10 pb-10 sm:pb-12 lg:pb-14">
        <nav
          aria-label="Breadcrumb"
          className="blog-hero-breadcrumb mb-3"
        >
          <ol className="flex items-center gap-2 text-[12.5px] leading-none">
            {BLOG_HERO_DATA.breadcrumbs.map((crumb, idx) => {
              const isLast = idx === BLOG_HERO_DATA.breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="select-none text-white/45"
                    >
                      /
                    </span>
                  )}
                  {crumb.path && !isLast ? (
                    <Link
                      to={crumb.path}
                      className="font-medium text-white/75 transition-colors duration-200 hover:text-[#70B88A] focus:outline-none focus-visible:underline"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className="font-semibold text-white"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <h1 className="font-heading text-[42px] font-black uppercase leading-[1.02] tracking-[-0.03em] text-white sm:text-[54px] md:text-[64px] lg:text-[74px]">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="blog-hero-title block will-change-transform">
              {BLOG_HERO_DATA.title}
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
};

export default BlogHero;
