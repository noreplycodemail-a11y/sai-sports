import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const GALLERY_ITEMS = [
  {
    id: "01",
    number: "01",
    title: "United by Passion.",
    image: "/images/mission-vision/performance-01.webp",
    alt: "Student athletes and coaches wearing Sai Sports custom tracksuits grouped together",
    objectPosition: "object-[center_52%]",
    fromClip: "inset(0% 100% 0% 0%)",
  },
  {
    id: "02",
    number: "02",
    title: "Driven by Performance.",
    image: "/images/mission-vision/performance-02.webp",
    alt: "Team wearing tailored Sai Sports performance polo shirts",
    objectPosition: "object-[center_10%]",
    fromClip: "inset(0% 0% 0% 100%)",
  },
  {
    id: "03",
    number: "03",
    title: "Together in Excellence.",
    image: "/images/mission-vision/performance-03.webp",
    alt: "Championship sports squad celebrating with trophies and medals in Sai Sports team uniforms",
    objectPosition: "object-[center_72%]",
    fromClip: "inset(100% 0% 0% 0%)",
  },
];

const PerformanceInAction = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const galleryRef = useRef(null);
  const imageWrapRefs = useRef([]);
  const imageElRefs = useRef([]);
  const closingRef = useRef(null);
  const loadedCountRef = useRef(0);

  const handleImageLoad = () => {
    loadedCountRef.current += 1;
    if (loadedCountRef.current >= GALLERY_ITEMS.length) {
      ScrollTrigger.refresh();
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Line-by-line heading reveal
        if (headerRef.current) {
          const headerSelect = gsap.utils.selector(headerRef);
          const headerTl = gsap.timeline({
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              once: true,
            },
          });

          headerTl
            .from(headerSelect(".impact-eyebrow"), {
              y: 12,
              opacity: 0,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform,opacity",
            })
            .from(
              headerSelect(".impact-heading-primary"),
              {
                yPercent: 108,
                duration: 0.75,
                ease: "power3.out",
                clearProps: "transform",
              },
              0.08
            )
            .from(
              headerSelect(".impact-heading-accent"),
              {
                yPercent: 108,
                duration: 0.8,
                ease: "power3.out",
                clearProps: "transform",
              },
              0.18
            )
            .from(
              headerSelect(".impact-desc"),
              {
                y: 12,
                opacity: 0,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              0.24
            );
        }

        // 2. Asymmetric directional clip-path reveals inside each wrapper
        if (galleryRef.current) {
          const gallerySelect = gsap.utils.selector(galleryRef);
          const galleryTl = gsap.timeline({
            scrollTrigger: {
              trigger: galleryRef.current,
              start: "top 84%",
              once: true,
            },
          });

          GALLERY_ITEMS.forEach((item, idx) => {
            const wrapEl = imageWrapRefs.current[idx];
            const imgEl = imageElRefs.current[idx];
            const offset = idx * 0.15;

            if (wrapEl) {
              galleryTl.fromTo(
                wrapEl,
                { clipPath: item.fromClip },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 0.9,
                  ease: "power3.inOut",
                  clearProps: "clipPath",
                },
                offset
              );
            }

            if (imgEl) {
              galleryTl.fromTo(
                imgEl,
                { scale: 1.06 },
                {
                  scale: 1,
                  duration: 1.05,
                  ease: "power3.out",
                  clearProps: "transform",
                },
                offset
              );
            }
          });

          galleryTl.from(
            gallerySelect(".impact-caption"),
            {
              y: 10,
              opacity: 0,
              duration: 0.55,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.34
          );
        }

        // 3. Minimal closing statement reveal
        if (closingRef.current) {
          gsap.from(closingRef.current, {
            y: 10,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: closingRef.current,
              start: "top 92%",
              once: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const primaryItem = GALLERY_ITEMS[0];
  const secondaryItems = GALLERY_ITEMS.slice(1);

  return (
    <section
      ref={sectionRef}
      aria-label="Our Impact - Performance in Action"
      className="w-full bg-[#F5F7F4] py-10"
    >
      <div className="site-container">
        {/* Two-Column Editorial Header */}
        <div
          ref={headerRef}
          className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
        >
          <div>
            <div className="impact-eyebrow mb-2 flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-9 bg-[#38834B]" />
              <span className="text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
                OUR IMPACT
              </span>
            </div>

            <h2>
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="impact-heading-primary font-heading block text-[30px] font-bold leading-[1.08] tracking-[-0.025em] text-[#243B60] sm:text-[36px] md:text-[40px] lg:text-[44px]">
                  Performance in
                </span>
              </span>
              <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="impact-heading-accent font-heading block text-[30px] font-bold leading-[1.08] tracking-[-0.025em] text-[#38834B] sm:text-[36px] md:text-[40px] lg:text-[44px]">
                  Action.
                </span>
              </span>
            </h2>
          </div>

          <p className="impact-desc max-w-[42ch] text-[15.5px] font-normal leading-[1.65] text-[#60656B] lg:pb-1 lg:text-[16.5px]">
            Celebrating passion, teamwork, and sporting excellence beyond every
            stitch.
          </p>
        </div>

        {/* Asymmetric 60:40 CSS Grid Gallery */}
        <div
          ref={galleryRef}
          className="mt-6 grid grid-cols-1 gap-3 md:h-[340px] md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:grid-rows-[minmax(0,1fr)] lg:h-[380px]"
        >
          {/* Left 60% Featured Figure */}
          <figure className="grid min-h-0 min-w-0 grid-rows-[auto_auto] md:h-full md:grid-rows-[minmax(0,1fr)_auto]">
            <div
              ref={(el) => {
                imageWrapRefs.current[0] = el;
              }}
              className="group relative h-[230px] w-full min-h-0 min-w-0 overflow-hidden sm:h-[245px] md:h-full"
            >
              <img
                ref={(el) => {
                  imageElRefs.current[0] = el;
                }}
                src={primaryItem.image}
                alt={primaryItem.alt}
                loading="lazy"
                decoding="async"
                onLoad={handleImageLoad}
                className={`block h-full w-full rounded-none object-cover ${primaryItem.objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
              />
            </div>
            <figcaption className="impact-caption min-w-0 pt-2 font-subheading text-[14px] font-semibold leading-tight tracking-[-0.01em] text-[#243B60] sm:text-[15px]">
              <span className="mr-2 font-body text-xs font-semibold tracking-[0.12em] text-[#38834B] tabular-nums">
                {primaryItem.number}
              </span>
              <span className="text-[#243B60]/40">—</span>{" "}
              <span>{primaryItem.title}</span>
            </figcaption>
          </figure>

          {/* Right 40% Stacked Equal-Height Figures */}
          <div className="grid min-h-0 min-w-0 grid-cols-1 gap-3 md:h-full md:grid-rows-[minmax(0,1fr)_minmax(0,1fr)]">
            {secondaryItems.map((item, offsetIdx) => {
              const idx = offsetIdx + 1;
              return (
                <figure
                  key={item.id}
                  className="grid min-h-0 min-w-0 grid-rows-[auto_auto] md:h-full md:grid-rows-[minmax(0,1fr)_auto]"
                >
                  <div
                    ref={(el) => {
                      imageWrapRefs.current[idx] = el;
                    }}
                    className="group relative h-[225px] w-full min-h-0 min-w-0 overflow-hidden sm:h-[240px] md:h-full"
                  >
                    <img
                      ref={(el) => {
                        imageElRefs.current[idx] = el;
                      }}
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      onLoad={handleImageLoad}
                      className={`block h-full w-full rounded-none object-cover ${item.objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                    />
                  </div>
                  <figcaption className="impact-caption min-w-0 pt-2 font-subheading text-[14px] font-semibold leading-tight tracking-[-0.01em] text-[#243B60] sm:text-[15px]">
                    <span className="mr-2 font-body text-xs font-semibold tracking-[0.12em] text-[#38834B] tabular-nums">
                      {item.number}
                    </span>
                    <span className="text-[#243B60]/40">—</span>{" "}
                    <span>{item.title}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {/* Minimal Closing Detail */}
        <div
          ref={closingRef}
          className="mt-6 border-t border-[#243B60]/12 pt-5 text-center"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[3px] text-[#243B60]">
            PASSION. PERFORMANCE. PURPOSE.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PerformanceInAction;
