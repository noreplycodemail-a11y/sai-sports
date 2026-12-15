
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const strengths = [
  {
    id: "01",
    label: "MATERIAL",
    title: "Excellent Material",
    description:
      "Durable materials engineered for strength, comfort and lasting performance.",
    image: "/images/material-img.jpg",
  },
  {
    id: "02",
    label: "QUALITY",
    title: "Quality Product",
    description:
      "Precision-crafted apparel designed for reliability, durability and excellence.",
    image: "/images/quality-img.jpg",
  },
  {
    id: "03",
    label: "TRUST",
    title: "Trusted by Clients",
    description:
      "Building lasting relationships through quality, commitment and exceptional service.",
    image: "/images/trust-img.jpg",
  },
];

const AboutSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const select = gsap.utils.selector(sectionRef);

      // Section heading animation
      gsap.from(".strength-heading", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".strength-header",
          start: "top 85%",
          once: true,
        },
      });

      // Different image reveal directions
      const directions = [
        "inset(0% 100% 0% 0%)",
        "inset(100% 0% 0% 0%)",
        "inset(0% 0% 0% 100%)",
      ];

      select(".strength-image").forEach((image, index) => {
        gsap.fromTo(
          image,
          {
            clipPath: directions[index],
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            delay: index * 0.12,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: image,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Strengths content animation
      select(".strength-content").forEach((content) => {
        gsap.from(content, {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: content,
            start: "top 95%",
            once: true,
          },
        });
      });

      // About main image reveal
      gsap.fromTo(
        ".about-main-image",
        {
          clipPath: "inset(0% 100% 0% 0%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".about-main-image",
            start: "top 85%",
            once: true,
          },
        }
      );

      // Secondary image reveal
      gsap.fromTo(
        ".about-detail-image",
        {
          clipPath: "inset(100% 0% 0% 0%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".about-detail-image",
            start: "top 90%",
            once: true,
          },
        }
      );

      // About text animation
      gsap.from(".about-reveal", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 85%",
          once: true,
        },
      });

      // Establishment year animation
      gsap.from(".about-year", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-year",
          start: "top 95%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef} className="overflow-x-clip">

      {/* ================================= */}
      {/* BRAND STRENGTHS SECTION */}
      {/* ================================= */}

      <section className="bg-white pt-14 pb-10 md:pt-20 md:pb-12 lg:pt-24 lg:pb-14">

        <div className="site-container">

          {/* Section Header */}

          <div className="strength-header mb-12 lg:mb-16">

            <div className="overflow-hidden">

              <div className="strength-heading flex items-center gap-3 mb-5">

                <span className="w-10 h-[2px] bg-primary" />

                <span className="text-primary text-xs font-semibold uppercase tracking-[3px]">
                  The Sai Sports Standard
                </span>

              </div>

            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">

              <div className="overflow-hidden">

                <h2 className="strength-heading font-heading text-secondary text-[34px] md:text-[44px] lg:text-[52px] font-extrabold leading-[1.08] tracking-[-0.025em]">

                  Quality Beyond

                  <span className="block text-primary">
                    Expectations.
                  </span>

                </h2>

              </div>

              <div className="overflow-hidden">

                <p className="strength-heading text-muted text-sm md:text-base leading-relaxed max-w-[350px]">

                  Built on quality. Driven by performance.
                  Trusted for excellence.

                </p>

              </div>

            </div>

          </div>

          {/* Strengths Grid */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">

            {strengths.map((item, index) => (

              <article
                key={item.id}
                className={`group ${
                  index === 1 ? "lg:-translate-y-8" : ""
                }`}
              >

                {/* Image Container */}

                <div className="strength-image relative h-[320px] md:h-[350px] lg:h-[400px] overflow-hidden bg-light">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out motion-safe:group-hover:scale-110"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/15 transition-colors duration-500" />

                  {/* Number */}

                  <span className="absolute top-5 left-5 text-white bg-secondary/80 px-4 py-2 text-sm tracking-widest">

                    {item.id}

                  </span>

                  {/* Animated Bottom Line */}

                  <div className="absolute bottom-0 left-0 w-full h-1 bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />

                </div>

                {/* Card Content */}

                <div className="strength-content pt-6">

                  <div className="flex items-center gap-3 mb-3">

                    <span className="text-primary text-xs font-semibold">
                      {item.id}
                    </span>

                    <span className="w-5 h-px bg-primary" />

                    <span className="text-muted text-[11px] tracking-[2px]">
                      {item.label}
                    </span>

                  </div>

                  <h3 className="font-subheading text-secondary text-[22px] lg:text-[25px] font-bold leading-[1.2] tracking-[-0.015em] group-hover:text-primary transition-colors duration-500">

                    {item.title}

                  </h3>

                  <p className="mt-3 text-muted text-sm leading-[1.8]">

                    {item.description}

                  </p>

                </div>

                {/* Divider */}

                <div className="relative h-px bg-gray-200 mt-6">

                  <div className="absolute inset-0 bg-primary scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-700" />

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ================================= */}
      {/* ABOUT SAI SPORTS SECTION */}
      {/* ================================= */}

      <section
        id="overview"
        className="relative z-[1] bg-light pt-10 pb-14 md:pt-12 md:pb-20 lg:pt-14 lg:pb-20"
      >

        <div className="site-container">

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">

            {/* Left Image Area */}

            <div className="relative pb-24 md:pb-28">

              {/* Main Manufacturing Image */}

              <div className="about-main-image w-[92%] h-[350px] md:h-[480px] lg:h-[520px] overflow-hidden">

                <img
                  src="/images/service-bg.jpg"
                  alt="Sai Sports manufacturing facility"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />

              </div>

              {/* Secondary Overlapping Image */}

              <div className="about-detail-image absolute bottom-0 right-0 w-[42%] h-[180px] md:h-[230px] lg:h-[250px] border-[6px] border-light overflow-hidden">

                <img
                  src="/images/hero2-img.jpg"
                  alt="Sportswear craftsmanship and stitching"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />

              </div>

              {/* Establishment Year */}

              <div className="about-year absolute bottom-0 left-0">

                <p className="font-heading text-primary text-[42px] md:text-[64px] lg:text-[80px] font-extrabold leading-none tracking-[-0.03em]">

                  2003

                </p>

                <span className="text-secondary text-[9px] md:text-xs font-medium uppercase tracking-[2px]">

                  Since Our Beginning

                </span>

              </div>

            </div>

            {/* Right Content Area */}

            <div className="about-content">

              {/* Small Heading */}

              <div className="about-reveal flex items-center gap-3 mb-6">

                <span className="w-10 h-[2px] bg-primary" />

                <span className="text-primary text-xs font-semibold uppercase tracking-[3px]">

                  About Sai Sports

                </span>

              </div>

              {/* Main Heading */}

              <h2 className="about-reveal font-heading text-secondary text-[34px] md:text-[42px] lg:text-[50px] font-extrabold leading-[1.1] tracking-[-0.025em]">

                More Than Apparel.

                <span className="block text-primary">

                  Excellence in Every Stitch.

                </span>

              </h2>

              {/* Subheading */}

              <h3 className="about-reveal font-subheading text-secondary text-xl md:text-2xl font-semibold mt-6 leading-[1.35] tracking-[-0.01em]">

                Crafting Performance.
                Creating Identity.

              </h3>

              {/* Description */}

              <p className="about-reveal text-muted text-sm md:text-base leading-[1.9] mt-5">

                Since 2003, Sai Sports has been manufacturing
                high-quality sportswear and customized uniforms
                for sports teams, schools, corporate businesses
                and industries.

              </p>

              <p className="about-reveal text-muted text-sm md:text-base leading-[1.9] mt-4">

                Combining craftsmanship, advanced manufacturing
                and personalized branding, we create apparel
                designed for comfort, durability and performance.

              </p>

              {/* Divider */}

              <div className="about-reveal w-14 h-[2px] bg-primary mt-8" />

              {/* Discover More Button */}

              <Link
                to="/about/our-story"
                className="about-reveal group inline-flex items-center gap-4 mt-8"
              >

                <span className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center group-hover:bg-primary transition-colors duration-500">

                  <ArrowUpRight
                    size={21}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />

                </span>

                <span className="text-secondary font-semibold text-sm group-hover:text-primary transition-colors duration-300">

                  Discover Our Story

                </span>

              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default AboutSection;
