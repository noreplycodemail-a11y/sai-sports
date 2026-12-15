import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "swiper/css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CLIENT_GALLERY = [
  {
    id: 1,
    number: "01",
    title: "Sports Teams",
    image: "/images/gallery (1).webp",
    alt: "Sports teams lined up on the field wearing custom Sai Sports jerseys",
  },
  {
    id: 2,
    number: "02",
    title: "Educational Institutions",
    image: "/images/gallery (2).webp",
    alt: "Students from educational institutions wearing tailored uniforms",
  },
  {
    id: 3,
    number: "03",
    title: "Athletic Communities",
    image: "/images/gallery (6).webp",
    alt: "Community athletes gathered on the pitch in matching team kits",
  },
];

const ClientsSection = () => {
  const sectionRef = useRef(null);
  const mobileSwiperRef = useRef(null);
  const desktopCardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const select = gsap.utils.selector(sectionRef);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      tl.from(
        select(".clients-eyebrow"),
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        0
      );

      tl.from(
        select(".clients-heading-line"),
        {
          yPercent: 105,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
        },
        0.08
      );

      tl.from(
        select(".clients-desc"),
        {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        0.24
      );

      tl.fromTo(
        select(".clients-card-mask"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.0,
          stagger: 0.14,
          ease: "power3.inOut",
        },
        0.2
      );

      tl.from(
        select(".clients-footer"),
        {
          y: 16,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        0.55
      );
    },
    { scope: sectionRef }
  );

  const handleDesktopKeyDown = (event, index) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = (index + 1) % CLIENT_GALLERY.length;
      setActiveIndex(next);
      desktopCardRefs.current[next]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev =
        (index - 1 + CLIENT_GALLERY.length) % CLIENT_GALLERY.length;
      setActiveIndex(prev);
      desktopCardRefs.current[prev]?.focus();
    }
  };

  const handleIndicatorClick = (index) => {
    setActiveIndex(index);
    mobileSwiperRef.current?.slideTo(index);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Happy Clients"
      className="bg-white py-12 md:py-14 lg:py-[56px] overflow-x-clip"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="mb-8 md:mb-10">
          <div className="clients-eyebrow flex items-center gap-3 mb-4">
            <span className="w-10 h-[2px] bg-[#38834B]" aria-hidden="true" />
            <span className="text-[#38834B] text-xs font-semibold uppercase tracking-[3px]">
              OUR PEOPLE. OUR PRIDE.
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <h2 className="font-heading font-extrabold text-[32px] sm:text-[40px] md:text-[46px] lg:text-[52px] leading-[1.08] tracking-[-0.025em]">
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="clients-heading-line block text-[#243B60]">
                  Trusted by Teams.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="clients-heading-line block text-[#38834B]">
                  Made for Champions.
                </span>
              </span>
            </h2>

            <p className="clients-desc text-[#60656B] text-sm md:text-base leading-relaxed max-w-[44ch]">
              Proudly serving sports teams, institutions and organizations with
              apparel that brings people together.
            </p>
          </div>
        </div>

        {/* Desktop & Tablet Expanding Horizontal Gallery */}
        <div
          className="hidden md:flex gap-4 h-[360px] w-full"
          role="group"
          aria-label="Client categories gallery"
        >
          {CLIENT_GALLERY.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={item.id}
                ref={(el) => {
                  desktopCardRefs.current[index] = el;
                }}
                type="button"
                aria-pressed={isActive}
                aria-label={`${item.number} — ${item.title}`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleDesktopKeyDown(event, index)}
                className={`clients-card-mask group relative h-full overflow-hidden text-left transition-[flex] duration-700 ease-out motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] ${
                  isActive ? "flex-[2]" : "flex-[1]"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "scale-[1.03] group-hover:scale-[1.06]"
                      : "scale-100 group-hover:scale-[1.05]"
                  }`}
                />

                {/* Subtle Bottom Dark Gradient */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/80 via-black/35 to-transparent"
                />

                {/* Bottom Number & Category Title */}
                <div className="absolute inset-x-0 bottom-0 p-6 overflow-hidden">
                  <div
                    className={`transition-transform duration-500 ease-out motion-reduce:transition-none ${
                      isActive
                        ? "translate-y-0"
                        : "translate-y-1 group-hover:translate-y-0"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="text-xs font-bold tracking-[0.2em] text-[#38834B] tabular-nums">
                        {item.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-[2px] bg-[#38834B] transition-all duration-500 motion-reduce:transition-none ${
                          isActive ? "w-7" : "w-4 group-hover:w-6"
                        }`}
                      />
                    </div>

                    <h3
                      className={`font-subheading font-bold text-white leading-tight tracking-[-0.015em] transition-all duration-500 motion-reduce:transition-none ${
                        isActive ? "text-xl lg:text-[24px]" : "text-lg lg:text-xl"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Swipeable Gallery */}
        <div className="md:hidden">
          <Swiper
            spaceBetween={14}
            slidesPerView={1.12}
            onSwiper={(swiper) => {
              mobileSwiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
            }}
            className="w-full"
          >
            {CLIENT_GALLERY.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="clients-card-mask relative h-[320px] sm:h-[360px] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/80 via-black/35 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="text-xs font-bold tracking-[0.2em] text-[#38834B] tabular-nums">
                        {item.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-6 h-[2px] bg-[#38834B]"
                      />
                    </div>
                    <h3 className="font-subheading text-xl font-bold text-white leading-tight tracking-[-0.01em]">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Bottom Progress Indicator & CTA */}
        <div className="clients-footer mt-6 pt-5 border-t border-[#243B60]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Minimal Progress Indicator */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-[#38834B] tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-2">
              {CLIENT_GALLERY.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View ${item.number} — ${item.title}`}
                    onClick={() => handleIndicatorClick(index)}
                    className="py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
                  >
                    <span
                      className={`block h-[2px] transition-all duration-500 motion-reduce:transition-none ${
                        isActive
                          ? "w-12 sm:w-16 bg-[#38834B]"
                          : "w-6 sm:w-8 bg-[#243B60]/20 hover:bg-[#243B60]/45"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-[#60656B] tabular-nums">
              {String(CLIENT_GALLERY.length).padStart(2, "0")}
            </span>
          </div>

          {/* Explore Our Clients Link */}
          <Link
            to="/clients"
            className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#243B60] hover:text-[#38834B] transition-colors duration-200"
          >
            <span className="relative py-0.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#38834B] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-300">
              Explore Our Clients
            </span>
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
