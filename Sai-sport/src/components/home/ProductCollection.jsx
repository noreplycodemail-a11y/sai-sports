import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const products = [
  {
    id: 1,
    title: "Sportswear",
    image: "/images/image-1.webp",
    alt: "Athlete wearing a navy and green Sai Sports jersey and shorts",
    category: "sportswear",
    side: "left",
    position: "lg:top-[44px] lg:left-[15%] xl:left-[16%]",
    parallaxY: -30,
  },
  {
    id: 2,
    title: "School Uniforms",
    image: "/images/image-2.webp",
    alt: "Model wearing a formal navy school blazer with green trim and striped tie",
    category: "school",
    side: "right",
    position: "lg:top-[64px] lg:right-[15%] xl:right-[16%]",
    parallaxY: 30,
  },
  {
    id: 3,
    title: "Medical Uniforms",
    image: "/images/image-4.webp",
    alt: "Healthcare professional wearing teal medical scrubs with stethoscope",
    category: "healthcare",
    side: "left",
    position: "lg:top-[338px] xl:top-[356px] lg:left-[2%] xl:left-[2.5%]",
    parallaxY: -26,
  },
  {
    id: 4,
    title: "Corporate Uniforms",
    image: "/images/image-3.webp",
    alt: "Model wearing a navy polo shirt and formal khaki trousers",
    category: "corporate",
    side: "right",
    position: "lg:top-[360px] xl:top-[378px] lg:right-[2%] xl:right-[2.5%]",
    parallaxY: 26,
  },
  {
    id: 5,
    title: "Labour Safety Uniforms",
    image: "/images/image-5.webp",
    alt: "Model wearing high-visibility industrial safety jacket and trousers",
    category: "industrial",
    side: "left",
    position: "lg:top-[642px] xl:top-[672px] lg:left-[3.5%] xl:left-[4.5%]",
    parallaxY: -32,
  },
  {
    id: 6,
    title: "Public Service Uniforms",
    image: "/images/image-8.webp",
    alt: "Model wearing a khaki public service uniform and cap",
    category: "public-service",
    side: "right",
    position: "lg:top-[664px] xl:top-[694px] lg:right-[3.5%] xl:right-[4.5%]",
    parallaxY: 32,
  },
  {
    id: 7,
    title: "Track Suits",
    image: "/images/image-6.webp",
    alt: "Model wearing a navy and green athletic tracksuit",
    category: "track-suits",
    side: "left",
    position: "lg:bottom-[36px] lg:left-[17%] xl:left-[18%]",
    parallaxY: -28,
  },
  {
    id: 8,
    title: "Hospitality Uniforms",
    image: "/images/image-7.webp",
    alt: "Chef wearing a black double-breasted hospitality uniform with green piping",
    category: "hospitality",
    side: "right",
    position: "lg:bottom-[52px] lg:right-[17%] xl:right-[18%]",
    parallaxY: 28,
  },
];

const ProductCollection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia(section);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray(
          ".collection-product",
          section
        );
        const eyebrow = section.querySelector(".collection-eyebrow");
        const headingLines = gsap.utils.toArray(
          ".collection-heading-line",
          section
        );
        const fadeItems = gsap.utils.toArray(
          ".collection-fade-up",
          section
        );

        const contentTl = gsap.timeline({
          scrollTrigger: {
            trigger: section.querySelector(".collection-content"),
            start: "top 85%",
            once: true,
          },
        });

        if (eyebrow) {
          contentTl.from(
            eyebrow,
            {
              y: 18,
              opacity: 0,
              duration: 0.6,
              ease: "power3.out",
            },
            0
          );
        }

        if (headingLines.length) {
          contentTl.from(
            headingLines,
            {
              yPercent: 100,
              duration: 0.85,
              stagger: 0.14,
              ease: "power3.out",
            },
            0.12
          );
        }

        if (fadeItems.length) {
          contentTl.from(
            fadeItems,
            {
              y: 26,
              opacity: 0,
              duration: 0.75,
              stagger: 0.14,
              ease: "power3.out",
            },
            0.44
          );
        }

        items.forEach((item) => {
          gsap.fromTo(
            item,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 90%",
                once: true,
              },
            }
          );
        });
      });

      // Desktop-only scroll parallax (disabled on mobile/tablet & reduced motion)
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const parallaxNodes = gsap.utils.toArray(
            ".collection-parallax",
            section
          );

          parallaxNodes.forEach((node, index) => {
            const shift = products[index]?.parallaxY ?? 0;
            const halfShift = shift / 2;

            gsap.fromTo(
              node,
              { y: -halfShift },
              {
                y: halfShift,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.5,
                },
              }
            );
          });

          gsap.fromTo(
            ".collection-shape-up",
            { y: 24 },
            {
              y: -36,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            }
          );

          gsap.fromTo(
            ".collection-shape-down",
            { y: -24 },
            {
              y: 36,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our Product Collection"
      className="relative isolate overflow-hidden bg-[#F5F7F6] py-16 lg:py-0"
    >
      {/* Background geometric shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="collection-shape-up absolute -left-[180px] top-[100px]
          h-[340px] w-[340px] rotate-45 bg-[#38834B]/10"
        />

        <div
          className="collection-shape-down absolute -right-[200px] top-[450px]
          h-[380px] w-[380px] rotate-45 bg-[#243B60]/8"
        />

        <div
          className="collection-shape-up absolute -left-[200px] bottom-[50px]
          h-[350px] w-[350px] rotate-45 bg-[#38834B]/10"
        />

        <div
          className="collection-shape-down absolute left-[35%] top-[16%]
          h-10 w-10 rotate-45 border border-[#38834B]/20"
        />

        <div
          className="collection-shape-up absolute right-[32%] bottom-[18%]
          h-14 w-14 rotate-45 border border-[#243B60]/15"
        />
      </div>

      <div
        className="site-container relative lg:h-[1240px] xl:h-[1300px]"
      >
        {/* Top section label */}
        <div className="mb-8 flex items-center justify-center gap-3 whitespace-nowrap lg:mb-0 lg:absolute lg:top-8 lg:left-1/2 lg:-translate-x-1/2">
          <span className="w-10 h-[2px] bg-[#38834B]" aria-hidden="true" />
          <span className="text-[#38834B] text-xs font-semibold uppercase tracking-[3px]">
            Our Product Collection
          </span>
        </div>

        {/* Center content */}
        <div
          className="collection-content relative z-20 mx-auto
          mb-12 max-w-[520px] text-center
          lg:absolute lg:left-1/2 lg:top-1/2
          lg:mb-0 lg:w-[35%] xl:w-[37%]
          lg:-translate-x-1/2 lg:-translate-y-1/2"
        >
          <div
            className="collection-eyebrow mb-5 flex
            items-center justify-center gap-3"
          >
            <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />

            <span
              className="text-[10px] font-semibold uppercase
              tracking-[0.22em] text-[#38834B] sm:text-xs"
            >
              MADE FOR EVERY PURPOSE
            </span>

            <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />
          </div>

          <h2
            className="font-heading
            text-[32px] font-extrabold leading-[1.1]
            tracking-[-0.025em] text-[#243B60]
            sm:text-[40px] lg:text-[44px] xl:text-[50px]"
          >
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span className="collection-heading-line block will-change-transform">
                Designed for You.
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em] text-[#38834B]">
              <span className="collection-heading-line block will-change-transform">
                Built to Perform.
              </span>
            </span>
          </h2>

          <p
            className="collection-fade-up mx-auto mt-5
            max-w-[420px] text-sm leading-relaxed
            text-[#60656B] md:text-base"
          >
            From the playing field to the workplace, discover custom apparel
            crafted for comfort, performance and individuality.
          </p>

          <div className="collection-fade-up mt-7">
            <Link
              to="/products"
              className="group inline-flex items-center gap-4
              bg-[#243B60] px-6 py-3.5 text-sm font-medium
              text-white transition-colors duration-300
              hover:bg-[#38834B]"
            >
              Explore Products

              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Product models */}
        <div
          className="grid grid-cols-2 gap-x-4 gap-y-10
          md:gap-x-10 md:gap-y-12 lg:block"
        >
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/products?category=${product.category}`}
              className={`collection-product group relative
              flex flex-col items-center text-center
              lg:absolute lg:w-[195px] xl:w-[230px]
              ${product.position}`}
            >
              {/* Parallax wrapper */}
              <div className="collection-parallax w-full will-change-transform">
                {/* Hover animation wrapper */}
                <div
                  className="flex h-[215px] items-center
                  justify-center transition-transform
                  duration-400 ease-out group-hover:-translate-y-2
                  group-hover:scale-105 motion-reduce:transition-none
                  motion-reduce:group-hover:translate-y-0
                  motion-reduce:group-hover:scale-100
                  sm:h-[260px] md:h-[275px] lg:h-[235px] xl:h-[260px]"
                >
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {/* Product name */}
              <div className="relative z-10 mt-3">
                <h3
                  className="font-subheading text-[16px]
                  font-semibold leading-tight tracking-[-0.01em] text-[#243B60]
                  transition-colors duration-400
                  group-hover:text-[#38834B]
                  sm:text-[18px] md:text-[19px] lg:text-[18px] xl:text-[20px]"
                >
                  {product.title}
                </h3>

                <div
                  className="mx-auto mt-2.5 h-[2px] w-7
                  bg-[#38834B] transition-all
                  duration-400 ease-out group-hover:w-16
                  motion-reduce:transition-none"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCollection;