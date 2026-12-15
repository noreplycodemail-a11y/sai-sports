import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "swiper/css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PRODUCT_CATEGORIES = [
  {
    id: "01",
    title: "Medical Uniforms",
    category: "healthcare",
    description:
      "Breathable, durable scrubs for doctors and nurses, customizable via embroidery, printing, and sublimation.",
    image: "/images/medical.jpg",
    alt: "Healthcare professional wearing teal Sai Sports medical scrubs",
    imagePosition: "object-[center_14%]",
  },
  {
    id: "02",
    title: "School Uniforms",
    category: "school",
    description:
      "Soft cotton-performance school uniform apparel built for daily comfort and custom school branding.",
    image: "/images/schl-uniform.jpg",
    alt: "Students wearing tailored navy school blazers and ties",
    imagePosition: "object-[center_14%]",
  },
  {
    id: "03",
    title: "Nagar Nigam Uniforms",
    category: "nagar-nigam",
    description:
      "Smart, breathable municipal uniforms and warm micro-peach track suits tailored for civic staff.",
    image: "/images/products/nagar-nigam-uniforms.webp",
    alt: "Municipal staff supervisor wearing navy and green piped uniform jacket",
    imagePosition: "object-[center_16%]",
  },
  {
    id: "04",
    title: "Corporate & Govt Uniforms",
    category: "corporate",
    description:
      "Insulated fleece jackets and corporate apparel finished with custom embroidery and organizational patches.",
    image: "/images/corporate.jpg",
    alt: "Corporate executive wearing a tailored navy uniform blazer",
    imagePosition: "object-[center_14%]",
  },
  {
    id: "05",
    title: "Railway Uniforms",
    category: "railway",
    description:
      "Moisture-wicking, breathable railway uniform gear engineered for flexibility and daily shift comfort.",
    image: "/images/products/railway-uniforms.webp",
    alt: "Railway operations staff wearing crisp light-blue uniform shirt and trousers",
    imagePosition: "object-[center_16%]",
  },
  {
    id: "06",
    title: "Athletes Uniforms",
    category: "sportswear",
    description:
      "Peak-performance jerseys, moisture-wicking training shorts, and compression wear built for intense athletic recovery.",
    image: "/images/hero/uniforms-campaign.webp",
    alt: "Athletes wearing navy and green Sai Sports team kits under stadium lights",
    imagePosition: "object-[70%_18%]",
  },
  {
    id: "07",
    title: "Swachhta Abhiyaan Uniforms",
    category: "swachhta-abhiyaan",
    description:
      "Breathable, moisture-wicking community service uniforms designed for comfort during cleanliness and civic drives.",
    image: "/images/products/swachhta-abhiyaan-uniforms.webp",
    alt: "Community service volunteers wearing green and white breathable uniforms",
    imagePosition: "object-[center_20%]",
  },
  {
    id: "08",
    title: "Police Uniforms",
    category: "public-service",
    description:
      "Durable moisture-wicking patrol uniforms with reinforced stitching, utility pockets, badges, and reflective strips.",
    image: "/images/products/police-uniforms.webp",
    alt: "Police officer wearing tailored khaki uniform with reflective trim",
    imagePosition: "object-[center_15%]",
  },
  {
    id: "09",
    title: "Labour Safety Uniforms",
    category: "industrial",
    description:
      "Flame-resistant high-visibility jackets and industrial workwear with reflective stripes for hazardous work zones.",
    image: "/images/industrial.jpg",
    alt: "Industrial worker wearing high-visibility orange and navy safety jacket",
    imagePosition: "object-[center_14%]",
  },
  {
    id: "10",
    title: "Hospitality Uniforms",
    category: "hospitality",
    description:
      "Tailored waistcoats, jackets, chef aprons, and formal shirts crafted for hotels and catering teams.",
    image: "/images/hospitality-wear.jpg",
    alt: "Hospitality staff wearing tailored navy hotel uniform with gold trim",
    imagePosition: "object-[center_14%]",
  },
  {
    id: "11",
    title: "Trousers",
    category: "trousers",
    description:
      "Precision-tailored formal, casual, and athletic trousers crafted from sustainable fabrics for lasting comfort.",
    image: "/images/products/trousers.webp",
    alt: "Tailored charcoal-navy formal trousers styled in architectural daylight",
    imagePosition: "object-center",
  },
  {
    id: "12",
    title: "Sweaters",
    category: "sweaters",
    description:
      "Warm organic cotton and merino wool sweaters knitted with refined craftsmanship for seasonal durability.",
    image: "/images/products/sweaters.webp",
    alt: "Model wearing fine-knit navy institutional sweater with green collar trim",
    imagePosition: "object-[center_16%]",
  },
  {
    id: "13",
    title: "T-Shirts",
    category: "t-shirts",
    description:
      "Breathable, durable T-shirts in versatile fits, customized with embroidery, screen printing, and sublimation.",
    image: "/images/products/t-shirts.webp",
    alt: "Young professional wearing forest-green breathable performance polo T-shirt",
    imagePosition: "object-[center_16%]",
  },
  {
    id: "14",
    title: "Shirts",
    category: "shirts",
    description:
      "Smooth, tailored formal and casual shirts customized via embroidery, screen printing, and heat transfer.",
    image: "/images/products/shirts.webp",
    alt: "Business professional wearing tailored pinstripe formal shirt in office",
    imagePosition: "object-[center_16%]",
  },
  {
    id: "15",
    title: "Track Suits",
    category: "track-suits",
    description:
      "Vibrant sublimation and soft micro-peach track suits offering breathable warmth and fade-resistant prints.",
    image: "/images/hero/sportswear-campaign.webp",
    alt: "Athlete running in navy and green Sai Sports athletic track suit",
    imagePosition: "object-[72%_20%]",
  },
  {
    id: "16",
    title: "Jackets",
    category: "jackets",
    description:
      "Classic, fusion, and zip-off sleeve fleece jackets delivering warmth and custom embroidered team branding.",
    image: "/images/hero1-img.jpg",
    alt: "Runner wearing forest-green and navy performance training jacket",
    imagePosition: "object-[center_18%]",
  },
  {
    id: "17",
    title: "Sport Shorts",
    category: "sport-shorts",
    description:
      "Lightweight moisture-wicking athletic shorts engineered for sweat control and unrestricted training mobility.",
    image: "/images/hro4-img.jpg",
    alt: "Track runner wearing green athletic performance shorts on running track",
    imagePosition: "object-[32%_24%]",
  },
  {
    id: "18",
    title: "Professional Blazers",
    category: "blazers",
    description:
      "Meticulously tailored breathable blazers crafted for executive presence with custom embroidered corporate identity.",
    image: "/images/products/professional-blazers.webp",
    alt: "Executive wearing sharply tailored dark navy corporate blazer",
    imagePosition: "object-[center_15%]",
  },
  {
    id: "19",
    title: "Sport Jersey",
    category: "sport-jersey",
    description:
      "Lightweight round-neck and collar sublimation jerseys with breathable fabric and fade-proof team graphics.",
    image: "/images/products/sport-jersey.webp",
    alt: "Athlete on floodlit pitch wearing navy and emerald-green sublimated jersey",
    imagePosition: "object-[center_16%]",
  },
  {
    id: "20",
    title: "Caps Range",
    category: "caps",
    description:
      "Adjustable, durable sports and promotional caps finished with custom embroidery and printed logos.",
    image: "/images/products/caps-range.webp",
    alt: "Outdoor athlete wearing structured navy and forest-green performance cap",
    imagePosition: "object-[center_18%]",
  },
];

const ProductIntro = () => {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        swiperRef.current?.autoplay?.stop();
      } else {
        swiperRef.current?.autoplay?.start();
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(sectionRef);
        const eyebrow = select(".range-eyebrow");
        const heading = select(".range-heading-reveal");
        const cards = select(".range-card-item");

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
            heading,
            {
              yPercent: 105,
              duration: 0.8,
              ease: "power3.out",
            },
            0.08
          )
          .from(
            cards,
            {
              y: 28,
              opacity: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.22
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our Product Range"
      className="relative w-full overflow-hidden bg-white py-10 md:py-12 lg:py-14"
    >
      {/* Left-Aligned Section Heading */}
      <div className="site-container mb-7 md:mb-8">
        <div className="range-eyebrow mb-2.5 flex items-center gap-3">
          <span aria-hidden="true" className="h-[2px] w-10 bg-[#38834B]" />
          <span className="text-xs font-semibold uppercase tracking-[3px] text-[#38834B]">
            OUR PRODUCT RANGE
          </span>
        </div>

        <h2 className="font-heading text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[36px] md:text-[40px] lg:text-[46px]">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="range-heading-reveal block will-change-transform">
              Crafted for Every{" "}
              <span className="text-[#38834B]">Purpose.</span>
            </span>
          </span>
        </h2>
      </div>

      {/* Full-Bleed-Right Editorial Carousel Aligned Left With Heading */}
      <div className="w-full pl-5 sm:pl-8 lg:pl-16">
        <Swiper
          modules={[Autoplay, Keyboard, A11y]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          loop
          speed={750}
          autoplay={
            prefersReducedMotion
              ? false
              : {
                  delay: 1800,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
          }
          grabCursor
          watchSlidesProgress
          keyboard={{ enabled: true }}
          slidesPerView={1.14}
          spaceBetween={16}
          breakpoints={{
            640: {
              slidesPerView: 1.5,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: "auto",
              spaceBetween: 24,
            },
          }}
        >
          {PRODUCT_CATEGORIES.map((item) => (
            <SwiperSlide
              key={item.id}
              className="range-card-item lg:!w-[460px] xl:!w-[520px] 2xl:!w-[560px]"
            >
              <Link
                to={`/products?category=${item.category}`}
                aria-label={`${item.title} — ${item.description}`}
                className="group relative block h-[440px] w-full overflow-hidden rounded-[24px] bg-[#142438] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2 sm:h-[500px] md:h-[540px] lg:h-[580px] xl:h-[600px]"
              >
                {/* Full-Background Lifestyle Image */}
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover ${item.imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.05] will-change-transform motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                />

                {/* Balanced Subtle Dark Overlay for Natural Imagery & Readable Text */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/72 via-black/22 to-black/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-tr from-black/45 via-transparent to-transparent"
                />

                {/* Oversized Outlined Index Number (Top-Left, Minimal Edge Inset) */}
                <span
                  aria-hidden="true"
                  style={{
                    WebkitTextStroke: "1.25px rgba(255, 255, 255, 0.72)",
                    color: "transparent",
                  }}
                  className="font-heading pointer-events-none absolute left-1.5 top-1 select-none text-[62px] font-bold leading-[0.9] tracking-[-0.03em] sm:left-2 sm:top-1.5 sm:text-[74px] lg:text-[88px]"
                >
                  {item.id}
                </span>

                {/* Bottom-Left Editorial Content */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-7 text-left transition-transform duration-500 ease-out group-hover:-translate-y-1.5 sm:p-8 lg:p-10 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                  <h3 className="font-subheading max-w-[16ch] text-[24px] font-semibold leading-[1.18] tracking-[-0.015em] text-white sm:text-[28px] lg:text-[32px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-[295px] text-[15px] font-normal leading-[1.55] text-white/85 sm:text-[16px]">
                    {item.description}
                  </p>

                  <span
                    aria-hidden="true"
                    className="mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/75 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#243B60] motion-reduce:transition-none"
                  >
                    <ChevronRight
                      size={19}
                      strokeWidth={1.85}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
                  </span>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Minimal Bottom-Right Prev/Next Navigation Controls */}
      <div className="site-container mt-6 flex justify-end">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous product category"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243B60]/25 text-[#243B60] transition-colors duration-250 hover:border-[#38834B] hover:bg-[#38834B] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] motion-reduce:transition-none"
          >
            <ArrowLeft size={18} strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next product category"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243B60]/25 text-[#243B60] transition-colors duration-250 hover:border-[#38834B] hover:bg-[#38834B] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] motion-reduce:transition-none"
          >
            <ArrowRight size={18} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductIntro;
