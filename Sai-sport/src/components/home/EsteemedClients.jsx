import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CLIENT_LOGOS } from "../../data/clientLogos";

gsap.registerPlugin(ScrollTrigger, useGSAP);



const EsteemedClients = () => {
  const sectionRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const marqueeTweenRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(sectionRef);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            once: true,
          },
        });

        tl.from(
          select(".esteemed-eyebrow-reveal"),
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          0
        )
          .from(
            select(".esteemed-heading-reveal"),
            {
              yPercent: 105,
              duration: 0.75,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.06
          )
          .from(
            select(".esteemed-fade-up"),
            {
              y: 16,
              opacity: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.18
          );

        if (marqueeTrackRef.current) {
          marqueeTweenRef.current = gsap.to(marqueeTrackRef.current, {
            xPercent: -50,
            duration: 60,
            ease: "none",
            repeat: -1,
          });
        }
      });

      return () => {
        marqueeTweenRef.current?.kill();
        marqueeTweenRef.current = null;
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  const pauseMarquee = () => {
    marqueeTweenRef.current?.pause();
  };

  const resumeMarquee = () => {
    marqueeTweenRef.current?.resume();
  };

  const handleMarqueeBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      resumeMarquee();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Our Esteemed Clients"
      className="relative w-full overflow-hidden bg-[#F0F5F1] py-10 lg:py-11"
    >
      <div className="site-container">
        {/* Two-Column Editorial Header */}
        <div className="mb-5 flex flex-col gap-3.5 lg:mb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <div className="esteemed-eyebrow-reveal mb-2 flex items-center gap-3 will-change-transform">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#38834B]" />
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#38834B]">
                OUR ESTEEMED CLIENTS
              </span>
            </div>

            <h2 className="font-heading text-[28px] font-bold leading-[1.1] tracking-[-0.025em] sm:text-[32px] md:text-[34px] lg:text-[38px]">
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="esteemed-heading-reveal block text-[#243B60] will-change-transform">
                  Built on Trust.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="esteemed-heading-reveal block text-[#38834B] will-change-transform">
                  Driven by Partnership.
                </span>
              </span>
            </h2>
          </div>

          <p className="esteemed-fade-up max-w-[44ch] text-sm leading-relaxed text-[#60656B] md:text-[15.5px] lg:pb-0.5">
            Building lasting relationships with leading institutions,
            organizations and businesses across India.
          </p>
        </div>

        {/* Seamless Horizontal Infinite Logo Marquee */}
        <div
          role="region"
          aria-label="Client logos"
          onMouseEnter={pauseMarquee}
          onMouseLeave={resumeMarquee}
          onFocus={pauseMarquee}
          onBlur={handleMarqueeBlur}
          className="esteemed-fade-up relative overflow-hidden border-y border-[#243B60]/12 py-2.5 md:py-3 motion-reduce:overflow-x-auto"
        >
          {/* Left & Right Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-[#F0F5F1] to-transparent sm:w-16 lg:w-20 motion-reduce:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-[#F0F5F1] to-transparent sm:w-16 lg:w-20 motion-reduce:hidden"
          />

          <div
            ref={marqueeTrackRef}
            className="flex w-max items-center will-change-transform"
          >
            {/* Primary Logo Track */}
            <ul className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-7 lg:pr-7">
              {CLIENT_LOGOS.map((client) => (
                <li key={client.id} className="shrink-0">
                  <div
                    tabIndex={0}
                    aria-label={client.name}
                    className="group flex h-[78px] w-[132px] items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] sm:h-[88px] sm:w-[152px] lg:h-[96px] lg:w-[172px]"
                  >
                    <img
                      src={client.src}
                      alt={client.name}
                      loading="lazy"
                      decoding="async"
                      width={360}
                      height={240}
                      className="h-[68px] w-auto max-w-[118px] object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-[80px] sm:max-w-[136px] lg:h-[88px] lg:max-w-[154px]"
                    />
                  </div>
                </li>
              ))}
            </ul>

            {/* Seamless Loop Duplicate Track */}
            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-7 lg:pr-7 motion-reduce:hidden"
            >
              {CLIENT_LOGOS.map((client) => (
                <li key={`dup-${client.id}`} className="shrink-0">
                  <div className="group flex h-[78px] w-[132px] items-center justify-center sm:h-[88px] sm:w-[152px] lg:h-[96px] lg:w-[172px]">
                    <img
                      src={client.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={360}
                      height={240}
                      className="h-[68px] w-auto max-w-[118px] object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-[1.03] sm:h-[80px] sm:max-w-[136px] lg:h-[88px] lg:max-w-[154px]"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Editorial Row */}
        <div className="esteemed-fade-up mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-accent italic text-[14.5px] font-normal text-[#60656B]">
            Trusted relationships. Shared excellence.
          </p>

          <Link
            to="/clients"
            className="group relative inline-flex items-center gap-1.5 pb-1 text-sm font-semibold text-[#243B60] transition-colors duration-250 hover:text-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
          >
            <span>Explore Our Clients</span>
            <ArrowUpRight
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[1.5px] w-full bg-[#243B60]/20 transition-colors duration-300 group-hover:bg-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[1.5px] w-6 bg-[#38834B] transition-all duration-300 ease-out group-hover:w-full motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EsteemedClients;
