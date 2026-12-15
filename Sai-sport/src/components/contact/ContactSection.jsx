import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import ContactForm from "./ContactForm";
import BranchDetails from "./BranchDetails";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ContactSection = ({ activeBranchId, onSelectBranch }) => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const panels = gsap.utils.selector(sectionRef)(".contact-panel");
        if (!panels.length) return;

        gsap.from(panels, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Contact Form and Office Locations"
      className="w-full overflow-x-clip bg-white pt-8 pb-6 md:pt-10 md:pb-8 lg:pt-11 lg:pb-8"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[55fr_45fr] lg:gap-10 xl:gap-12">
          <div className="contact-panel h-full">
            <ContactForm />
          </div>

          <div className="contact-panel h-full">
            <BranchDetails
              activeBranchId={activeBranchId}
              onSelectBranch={onSelectBranch}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
