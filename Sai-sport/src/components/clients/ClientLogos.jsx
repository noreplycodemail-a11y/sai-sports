import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CLIENT_LOGOS } from "../../data/clientLogos";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

/**
 * Computes responsive right-divider classes for a 2 / 3 / 5 column grid
 * so internal vertical hairlines appear only between adjacent columns.
 */
const getGridDividerClasses = (index) => {
  const mobileRight = index % 2 !== 1 ? "border-r" : "border-r-0";
  const tabletRight = index % 3 !== 2 ? "md:border-r" : "md:border-r-0";
  const desktopRight = index % 5 !== 4 ? "lg:border-r" : "lg:border-r-0";
  return `${mobileRight} ${tabletRight} ${desktopRight}`;
};

const ClientLogos = () => {
  const sectionRef = useRef(null);
  const logosRef = useRef(null);

  useGsapContext(
    sectionRef,
    () => {
      const gridEl = logosRef.current;
      if (!gridEl) return;

      const logos = selectInScope(gridEl, ".client-logo");
      if (!logos.length) return;

      gsap.from(logos, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: gridEl,
          start: "top 88%",
          once: true,
        },
      });
    },
    {
      onReducedMotion: (scopeEl) => {
        const logos = selectInScope(scopeEl, ".client-logo");
        if (logos.length) {
          gsap.set(logos, { clearProps: "all" });
        }
      },
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our Esteemed Clients"
      className="relative w-full overflow-hidden bg-white pb-10 sm:pb-12 lg:pb-14"
    >
      <div className="w-full bg-[#EDF3EF] pt-[122px] pb-8 sm:pt-[132px] lg:pt-[132px]">
        <div className="site-container">
          {/* Section Header */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              {/* Eyebrow */}
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#38834B]" />
                <span className="text-xs font-semibold uppercase tracking-[3px] text-[#38834B]">
                  Our Esteemed Clients
                </span>
              </div>

              {/* Heading */}
              <h1 className="font-heading text-[32px] font-black leading-[1.08] tracking-[-0.025em] sm:text-[42px] lg:text-[54px]">
                <span className="block text-[#243B60]">Built on Trust.</span>
                <span className="block text-[#38834B]">
                  Driven by Partnership.
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="max-w-[390px] text-sm leading-relaxed text-[#60656B] lg:text-base">
              Building lasting relationships with leading institutions,
              organizations and businesses across India.
            </p>
          </div>
        </div>
      </div>

      <div className="site-container">
        {/* Corporate Client Logo Wall */}
        <ul
          ref={logosRef}
          className="grid grid-cols-2 border-t border-[#E2E8E4] bg-white md:grid-cols-3 lg:grid-cols-5"
        >
          {CLIENT_LOGOS.map((client, index) => (
            <li
              key={client.id}
              className={`group relative flex min-h-[184px] flex-col items-center justify-center overflow-hidden border-b border-[#E2E8E4] bg-white px-4 py-5 text-center transition-colors duration-300 ease-out hover:bg-[#E5EFE7] motion-reduce:transition-none sm:min-h-[192px] sm:px-6 lg:min-h-[200px] lg:px-7 ${getGridDividerClasses(index)}`}
            >
              <div className="client-logo flex w-full flex-col items-center justify-center">
                <div className="flex h-[100px] w-full items-center justify-center">
                  <img
                    src={client.src}
                    alt={client.name}
                    loading={index < 5 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-auto w-auto max-h-[100px] max-w-[min(150px,100%)] object-contain mix-blend-multiply transition-transform duration-300 ease-out will-change-transform motion-safe:group-hover:scale-[1.08] motion-reduce:transition-none"
                  />
                </div>

                <p className="mt-3 flex min-h-[34px] max-w-[220px] items-start justify-center text-[11.5px] font-medium leading-[1.35] tracking-[0.015em] text-[#243B60]/75 transition-colors duration-300 group-hover:text-[#243B60] motion-reduce:transition-none sm:text-[12px]">
                  {client.name}
                </p>
              </div>

              {/* Animated Thin Green Bottom Border */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#38834B] transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
            </li>
          ))}
        </ul>

        {/* Bottom Text */}
        <div className="mt-6">
          <p className="font-accent italic text-[14.5px] text-[#60656B]">
            Trusted relationships. Shared excellence.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
