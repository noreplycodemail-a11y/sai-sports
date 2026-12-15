import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { CONTACT_BANNER_DATA } from "../../data/contactData";

gsap.registerPlugin(useGSAP);

const ContactBanner = () => {
  const bannerRef = useRef(null);
  const bgImageRef = useRef(null);
  const breadcrumbRef = useRef(null);
  const titleRef = useRef(null);

  useGSAP(
    () => {
      if (!bannerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.05 });

        if (bgImageRef.current) {
          tl.fromTo(
            bgImageRef.current,
            { scale: 1.06 },
            {
              scale: 1,
              duration: 1.0,
              ease: "power3.out",
              clearProps: "transform",
            },
            0
          );
        }

        if (breadcrumbRef.current) {
          tl.from(
            breadcrumbRef.current,
            {
              y: 12,
              opacity: 0,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.05
          );
        }

        if (titleRef.current) {
          tl.from(
            titleRef.current,
            {
              yPercent: 108,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.12
          );
        }
      });

      return () => mm.revert();
    },
    { scope: bannerRef }
  );

  return (
    <section
      ref={bannerRef}
      aria-label="Contact Us Banner"
      className="relative isolate flex h-[470px] w-full items-end overflow-hidden bg-[#0A1624] pt-[85px] sm:h-[500px] lg:h-[520px]"
    >
      {/* Premium Navy & Green Sportswear Fabric Texture Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <img
          ref={bgImageRef}
          src={CONTACT_BANNER_DATA.image}
          alt={CONTACT_BANNER_DATA.imageAlt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center will-change-transform"
        />
      </div>

      {/* Subtle Dark Overlay for Text Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-[#08131E]/88 via-[#08131E]/50 to-[#08131E]/42"
      />

      {/* Bottom-Left Breadcrumb & Heading */}
      <div className="site-container relative z-10 pb-10 sm:pb-12 lg:pb-14">
        <nav
          ref={breadcrumbRef}
          aria-label="Breadcrumb"
          className="mb-3"
        >
          <ol className="flex items-center gap-2 text-[12.5px] leading-none">
            {CONTACT_BANNER_DATA.breadcrumbs.map((crumb, idx) => {
              const isLast = idx === CONTACT_BANNER_DATA.breadcrumbs.length - 1;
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
            <span ref={titleRef} className="block will-change-transform">
              {CONTACT_BANNER_DATA.title}
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
};

export default ContactBanner;
