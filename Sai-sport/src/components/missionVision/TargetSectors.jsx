import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const SECTOR_ROWS = [
  {
    id: "government",
    label: "01 — Government Sector",
    description:
      "Supporting government organizations and sports institutions with quality sportswear solutions.",
  },
  {
    id: "private",
    label: "02 — Private Sector",
    description:
      "Delivering versatile and customized products to meet diverse industry requirements.",
  },
];

const PROMINENT_CLIENTS = [
  {
    id: "sai",
    name: "Sports Authority of India (SAI)",
    logo: "/images/clients/client-12.webp",
    alt: "Sports Authority of India logo",
  },
  {
    id: "railways",
    name: "Indian Railways",
    logo: "/images/clients/client-13.webp",
    alt: "Indian Railways logo",
  },
  {
    id: "up-directorate",
    name: "U.P. Sports Directorate",
    logo: "/images/clients/client-14.webp",
    alt: "Government of Uttar Pradesh and U.P. Sports Directorate emblem",
  },
];

const TargetSectors = () => {
  const sectionRef = useRef(null);
  const topGridRef = useRef(null);
  const imageRevealRef = useRef(null);
  const clientsRef = useRef(null);

  useGsapContext(sectionRef, () => {
    // 1. Main two-column split animation
    const topGridEl = topGridRef.current;
    if (topGridEl) {
      const eyebrow = selectInScope(topGridEl, ".sectors-eyebrow");
      const headingPrimary = selectInScope(topGridEl, ".sectors-heading-primary");
      const headingAccent = selectInScope(topGridEl, ".sectors-heading-accent");
      const intro = selectInScope(topGridEl, ".sectors-intro");
      const rows = selectInScope(topGridEl, ".sectors-row");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: topGridEl,
          start: "top 82%",
          once: true,
        },
      });

      if (eyebrow.length) {
        tl.from(eyebrow, {
          y: 12,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
      if (headingPrimary.length) {
        tl.from(
          headingPrimary,
          {
            yPercent: 108,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.1
        );
      }
      if (headingAccent.length) {
        tl.from(
          headingAccent,
          {
            yPercent: 108,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.2
        );
      }
      if (intro.length) {
        tl.from(
          intro,
          {
            y: 16,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.3
        );
      }
      if (rows.length) {
        tl.from(
          rows,
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.42
        );
      }

      if (imageRevealRef.current) {
        tl.fromTo(
          imageRevealRef.current,
          { clipPath: "inset(0% 0% 0% 100%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.0,
            ease: "power3.inOut",
            clearProps: "clipPath",
          },
          0.08
        );
      }
    }

    // 2. Prominent clients area staggered reveal
    const clientsEl = clientsRef.current;
    if (clientsEl) {
      const headers = selectInScope(clientsEl, ".sectors-clients-header");
      const items = selectInScope(clientsEl, ".sectors-client-item");

      const clientsTl = gsap.timeline({
        scrollTrigger: {
          trigger: clientsEl,
          start: "top 88%",
          once: true,
        },
      });

      if (headers.length) {
        clientsTl.from(headers, {
          y: 14,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
      if (items.length) {
        clientsTl.from(
          items,
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.2
        );
      }
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Target Sectors and Key Clients"
      className="w-full overflow-hidden bg-white py-12 md:py-[60px]"
    >
      <div className="site-container">
        {/* Top Two-Column Editorial Split: 48% Left Content / 52% Right Image */}
        <div
          ref={topGridRef}
          className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12 xl:gap-14"
        >
          {/* Left 48% Content Column */}
          <div className="w-full lg:w-[48%]">
            <div className="sectors-eyebrow mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-9 bg-[#38834B]" />
              <span className="text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
                WHO WE SERVE
              </span>
            </div>

            <h2>
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="sectors-heading-primary font-heading block text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[42px] md:text-[46px] lg:text-[50px] will-change-transform">
                  Serving Diverse
                </span>
              </span>
              <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="sectors-heading-accent font-heading block text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#38834B] sm:text-[42px] md:text-[46px] lg:text-[50px] will-change-transform">
                  Sectors.
                </span>
              </span>
            </h2>

            <p className="sectors-intro mt-3 text-[15.5px] font-normal leading-[1.8] text-[#60656B] sm:text-[16px]">
              Our company operates within both the government and private
              sectors. We work closely with several governmental organizations,
              while also catering to the private market, ensuring that we offer
              versatile products that meet various industry standards.
            </p>

            {/* Minimal Numbered Sector Rows */}
            <div className="mt-7 divide-y divide-[#243B60]/12 border-y border-[#243B60]/12">
              {SECTOR_ROWS.map((sector) => (
                <div key={sector.id} className="sectors-row py-4 sm:py-5">
                  <h3 className="font-subheading text-[16px] font-semibold tracking-[-0.01em] text-[#243B60] sm:text-[17px]">
                    {sector.label}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] font-normal leading-[1.7] text-[#60656B] sm:text-[15px]">
                    {sector.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 52% Image Column */}
          <div className="w-full lg:w-[52%]">
            <div
              ref={imageRevealRef}
              className="group h-[260px] w-full overflow-hidden sm:h-[340px] md:h-[400px] lg:h-[440px]"
            >
              <img
                src="/images/mission-vision/target-sectors.webp"
                alt="Sai Sports India athletic team players and officials in custom sportswear jerseys on the sports field"
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-none object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 will-change-transform"
              />
            </div>
          </div>
        </div>

        {/* Prominent Clients Area */}
        <div
          ref={clientsRef}
          className="mt-10 border-t border-[#243B60]/12 pt-8 md:mt-12 md:pt-10"
        >
          <div className="text-center">
            <p className="sectors-clients-header text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
              TRUSTED BY PROMINENT ORGANIZATIONS
            </p>
            <p className="sectors-clients-header mx-auto mt-2.5 max-w-[600px] text-[15px] font-normal leading-[1.7] text-[#60656B] sm:text-[16px]">
              We take pride in our long-standing relationships with key clients,
              including:
            </p>
          </div>

          <div className="mx-auto mt-7 flex max-w-[960px] flex-col items-center justify-center gap-7 sm:flex-row sm:items-stretch sm:justify-between sm:gap-4 md:mt-8">
            {PROMINENT_CLIENTS.map((client, idx) => (
              <div
                key={client.id}
                className={`sectors-client-item flex flex-1 flex-col items-center justify-center text-center sm:px-6 ${
                  idx > 0 ? "sm:border-l sm:border-[#243B60]/12" : ""
                }`}
              >
                <div className="flex h-16 items-center justify-center sm:h-[72px]">
                  <img
                    src={client.logo}
                    alt={client.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full w-auto max-w-[140px] object-contain mix-blend-multiply"
                  />
                </div>
                <p className="mt-2.5 text-[13.5px] font-medium text-[#243B60] sm:text-[14px]">
                  {client.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetSectors;
