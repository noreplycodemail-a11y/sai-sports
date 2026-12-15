import { useRef } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ContactMap = ({ activeBranch }) => {
  const sectionRef = useRef(null);
  const mapFrameRef = useRef(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !mapFrameRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          mapFrameRef.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  if (!activeBranch) return null;

  return (
    <section
      id="directions"
      ref={sectionRef}
      aria-label={`Map location for ${activeBranch.name}`}
      className="w-full bg-white pb-10 pt-0 md:pb-12 lg:pb-14"
    >
      <div className="site-container">
        {/* Compact Synchronized Location Strip */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[13.5px] text-[#243B60]">
            <MapPin
              size={16}
              strokeWidth={1.85}
              aria-hidden="true"
              className="shrink-0 text-[#38834B]"
            />
            <span className="font-semibold">
              {activeBranch.tabLabel} — {activeBranch.name}
            </span>
          </div>

          <a
            href={activeBranch.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#38834B] transition-colors duration-200 hover:text-[#243B60] focus:outline-none focus-visible:underline"
          >
            <span>Open in Google Maps</span>
            <ArrowUpRight
              size={15}
              strokeWidth={1.85}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </a>
        </div>

        {/* Container-Aligned Interactive Google Map */}
        <div
          ref={mapFrameRef}
          className="h-[250px] w-full overflow-hidden rounded-[12px] border border-[#243B60]/12 bg-[#F5F7F6] md:h-[320px] lg:h-[340px]"
        >
          <iframe
            key={activeBranch.id}
            src={activeBranch.mapEmbedUrl}
            title={`Google Map for Sai Sports India — ${activeBranch.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
