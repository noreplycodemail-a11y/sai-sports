import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Replace CTA_IMAGE_SRC if swapping for a dedicated custom studio photograph
const CTA_IMAGE_SRC = "/images/design-yourown.jpg";
const CTA_IMAGE_ALT =
  "Precision emerald green thread embroidery on deep navy athletic apparel fabric";

const ProjectCTA = () => {
  const sectionRef = useRef(null);
  const imageFrameRef = useRef(null);
  const imageParallaxRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(sectionRef);
        const eyebrow = select(".cta-eyebrow");
        const headingLines = select(".cta-heading-line");
        const fadeItems = select(".cta-fade-up");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        tl.from(eyebrow, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
        })
          .from(
            headingLines,
            {
              yPercent: 108,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
            },
            0.08
          )
          .from(
            fadeItems,
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.24
          );

        // Right-to-left masked image reveal
        if (imageFrameRef.current) {
          tl.fromTo(
            imageFrameRef.current,
            { clipPath: "inset(0% 0% 0% 100%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.95,
              ease: "power3.inOut",
            },
            0.14
          );
        }

        // Subtle scroll-based image parallax without overflow
        if (imageParallaxRef.current) {
          gsap.fromTo(
            imageParallaxRef.current,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Start a Custom Apparel Project"
      className="w-full overflow-hidden bg-[#F8F9F7] py-9 md:py-10 lg:py-9"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[45fr_55fr] lg:gap-12 xl:gap-16">
          {/* Left Content Column (45%) */}
          <div className="max-w-[490px]">
            <div className="cta-eyebrow mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-9 bg-[#38834B]" />
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#38834B]">
                YOUR IDEAS. OUR CRAFT.
              </span>
            </div>

            <h2 className="font-heading text-[30px] font-bold leading-[1.1] tracking-[-0.025em] sm:text-[36px] md:text-[40px] lg:text-[44px]">
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="cta-heading-line block text-[#243B60] will-change-transform">
                  Your Vision.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="cta-heading-line block text-[#38834B] will-change-transform">
                  Our Expertise.
                </span>
              </span>
            </h2>

            <p className="cta-fade-up mt-3.5 max-w-[44ch] text-[15px] leading-[1.65] text-[#60656B] md:text-[15.5px]">
              From concept to creation, we bring your identity to life through
              custom-crafted sportswear and uniforms.
            </p>

            <div className="cta-fade-up mt-5">
              <Link
                to="/contact"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden bg-[#243B60] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F9F7]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-[#38834B] transition-transform duration-400 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                />
                <span className="relative z-10">Start Your Project</span>
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.85}
                  aria-hidden="true"
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                />
              </Link>
            </div>

            <div className="cta-fade-up mt-5 max-w-[300px] border-t border-[#243B60]/12 pt-2.5">
              <p className="font-accent italic text-[14px] font-normal text-[#60656B]">
                Designed for you. Crafted with precision.
              </p>
            </div>
          </div>

          {/* Right Editorial Image Column (55%) */}
          <div
            ref={imageFrameRef}
            className="relative h-[240px] w-full overflow-hidden bg-[#243B60]/5 sm:h-[290px] md:h-[320px] lg:h-[336px]"
          >
            <div
              ref={imageParallaxRef}
              className="absolute inset-x-0 -inset-y-[10%] will-change-transform"
            >
              <img
                src={CTA_IMAGE_SRC}
                alt={CTA_IMAGE_ALT}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCTA;
