
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  selectInScope,
  useGsapContext,
} from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const ProductCTA = () => {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (rootEl) => {
      const eyebrow = selectInScope(
        rootEl,
        ".product-cta-eyebrow"
      );

      const heading = selectInScope(
        rootEl,
        ".product-cta-heading-line"
      );

      const description = selectInScope(
        rootEl,
        ".product-cta-description-line"
      );

      const imageMask = selectInScope(
        rootEl,
        ".product-cta-image-mask"
      );

      const image = selectInScope(
        rootEl,
        ".product-cta-image"
      );

      const button = selectInScope(
        rootEl,
        ".product-cta-button"
      );

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: rootEl,
          start: "top 82%",
          once: true,
        },
      });

      // Eyebrow reveal
      if (eyebrow.length) {
        reveal.from(
          eyebrow,
          {
            y: 10,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0
        );
      }

      // Heading masked reveal
      if (heading.length) {
        reveal.from(
          heading,
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.72,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.08
        );
      }

      // Description reveal
      if (description.length) {
        reveal.from(
          description,
          {
            y: 12,
            opacity: 0,
            duration: 0.52,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.36
        );
      }

      // Right-to-left image masked reveal
      if (imageMask.length) {
        reveal.fromTo(
          imageMask,
          {
            clipPath: "inset(0 0 0 100%)",
          },
          {
            clipPath: "inset(0 0 0 0%)",
            duration: 1.08,
            ease: "power3.inOut",
            clearProps: "clipPath",
          },
          0.12
        );
      }

      // Image zoom-out reveal
      if (image.length) {
        reveal.fromTo(
          image,
          {
            scale: 1.08,
          },
          {
            scale: 1,
            duration: 1.35,
            ease: "power2.out",
            clearProps: "transform",
          },
          0.12
        );
      }

      // Button reveal
      if (button.length) {
        reveal.from(
          button,
          {
            y: 10,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.64
        );
      }
    },
    {
      onReducedMotion: (rootEl) => {
        const targets = selectInScope(
          rootEl,
          `
            .product-cta-eyebrow,
            .product-cta-heading-line,
            .product-cta-description-line,
            .product-cta-image-mask,
            .product-cta-image,
            .product-cta-button
          `
        );

        if (targets.length) {
          gsap.set(targets, {
            clearProps: "all",
          });
        }
      },
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="product-cta-title"
      className="
        relative w-full
        bg-white
        pt-8 pb-10
        md:pt-10 md:pb-12
      "
    >
      <div className="site-container">

        {/* Main CTA Banner */}
        <div
          className="
            grid grid-cols-1
            overflow-hidden
            rounded-[16px]
            bg-[#15283C]
            md:grid-cols-2
            lg:min-h-[310px]
          "
        >

          {/* Left Content Panel */}
          <div
            className="
              relative flex flex-col
              items-start justify-center
              px-6 py-8
              sm:px-9
              md:px-10 md:py-8
              lg:px-12
              xl:px-14
            "
          >

            {/* Eyebrow */}
            <div
              className="
                product-cta-eyebrow
                mb-4 flex items-center gap-3
              "
            >
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#8CC49E]"
              />

              <span
                className="
                  font-heading
                  text-[11px]
                  font-semibold uppercase
                  tracking-[0.2em]
                  text-[#8CC49E]
                "
              >
                BUILT AROUND YOUR TEAM
              </span>
            </div>

            {/* Heading */}
            <h2
              id="product-cta-title"
              className="
                font-heading font-bold
                text-[30px]
                leading-[1.12]
                tracking-[-0.025em]
                sm:text-[36px]
                md:text-[34px]
                lg:text-[40px]
                xl:text-[44px]
              "
            >
              <span
                className="
                  block overflow-hidden
                  pb-[0.08em] -mb-[0.08em]
                "
              >
                <span
                  className="
                    product-cta-heading-line
                    block text-white
                  "
                >
                  Your Team. Your Identity.
                </span>
              </span>

              <span
                className="
                  block overflow-hidden
                  pb-[0.08em] -mb-[0.08em]
                "
              >
                <span
                  className="
                    product-cta-heading-line
                    block text-[#8CC49E]
                  "
                >
                  Our Expertise.
                </span>
              </span>
            </h2>

            {/* Description */}
            <p
              className="
                product-cta-description-line
                mt-4 max-w-[420px]
                text-[15px]
                leading-[1.7]
                text-[#CBD5DF]
                lg:text-[16px]
              "
            >
              Custom sportswear crafted to represent
              your team, your brand and your vision.
            </p>

            {/* CTA Button */}
            <div className="product-cta-button mt-6">
              <Link
                to="/contact"
                className="
                  group relative
                  inline-flex items-center
                  justify-center gap-3
                  overflow-hidden
                  rounded-full
                  bg-[#38834B]
                  px-7 py-3.5
                  font-heading
                  text-sm font-semibold
                  text-white
                  transition-colors duration-300
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#8CC49E]
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-[#15283C]
                "
              >

                {/* Button Hover Effect */}
                <span
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    origin-left scale-x-0
                    bg-[#28683A]
                    transition-transform
                    duration-300 ease-out
                    group-hover:scale-x-100
                    group-focus-visible:scale-x-100
                    motion-reduce:transition-none
                  "
                />

                <span className="relative z-10">
                  Let&apos;s Get Started
                </span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="
                    relative z-10
                    transition-transform duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                  "
                />
              </Link>
            </div>
          </div>

          {/* Right Image Panel */}
          <div
            className="
              group relative
              h-[230px] w-full
              overflow-hidden
              bg-[#15283C]
              sm:h-[270px]
              md:h-auto
              md:min-h-[300px]
              lg:min-h-[310px]
            "
          >

            {/* Image Reveal Mask */}
            <div
              className="
                product-cta-image-mask
                absolute inset-0
                overflow-hidden
              "
            >
              <div
                className="
                  h-full w-full
                  transition-transform
                  duration-700 ease-out
                  group-hover:scale-[1.04]
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                "
              >
                <img
                  src="/images/door-service.jpg"
                  alt="Neatly arranged premium polo shirts"
                  loading="lazy"
                  decoding="async"
                  className="
                    product-cta-image
                    h-full w-full
                    object-cover object-center
                  "
                />
              </div>
            </div>

            {/* Very Subtle Image Overlay */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0
                bg-[#15283C]/5
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCTA;
