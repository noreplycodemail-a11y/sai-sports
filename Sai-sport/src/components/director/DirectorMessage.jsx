import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { DIRECTOR_MESSAGE_DATA } from "../../data/directorData";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const DirectorMessage = () => {
  const sectionRef = useRef(null);
  const profileSectionRef = useRef(null);
  const portraitRef = useRef(null);
  const continuationRef = useRef(null);
  const commitmentImgRef = useRef(null);

  useGsapContext(sectionRef, () => {
    // 1. Leadership Section Heading + Overlapping Profile Reveal
    const profileEl = profileSectionRef.current;
    if (profileEl) {
      const headings = selectInScope(profileEl, ".dir-sec-heading");
      const profileFades = selectInScope(profileEl, ".dir-profile-fade");
      const profileTl = gsap.timeline({
        scrollTrigger: {
          trigger: profileEl,
          start: "top 82%",
          once: true,
        },
      });

      if (headings.length) {
        profileTl.from(headings, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
        });
      }

      if (portraitRef.current) {
        profileTl.from(
          portraitRef.current,
          {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          0.15
        );
      }

      if (profileFades.length) {
        profileTl.from(
          profileFades,
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.22
        );
      }
    }

    // 2. Our Commitment Editorial Band
    const contEl = continuationRef.current;
    if (contEl) {
      const eyebrow = selectInScope(contEl, ".dir-cont-eyebrow");
      const headingLines = selectInScope(contEl, ".dir-cont-heading-line");
      const fades = selectInScope(contEl, ".dir-cont-fade");

      const contTl = gsap.timeline({
        scrollTrigger: {
          trigger: contEl,
          start: "top 82%",
          once: true,
        },
      });

      if (commitmentImgRef.current) {
        contTl.fromTo(
          commitmentImgRef.current,
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power3.inOut",
          },
          0
        );
      }

      if (eyebrow.length) {
        contTl.from(
          eyebrow,
          {
            y: 14,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          0.12
        );
      }
      if (headingLines.length) {
        contTl.from(
          headingLines,
          {
            yPercent: 108,
            duration: 0.85,
            stagger: 0.14,
            ease: "power3.out",
          },
          0.18
        );
      }
      if (fades.length) {
        contTl.from(
          fades,
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.36
        );
      }
    }
  });

  return (
    <div ref={sectionRef}>
      {/* Section 2: Leadership Heading + Overlapping Founder Profile */}
      <section
        ref={profileSectionRef}
        aria-label="Meet Our Founder — Mr. Alok Puri"
        className="w-full overflow-visible bg-white pt-2 pb-12 md:pt-2 md:pb-14"
      >
        <div className="site-container overflow-visible">
          {/* Outside White-Background Section Heading (space reserved below for ~100px portrait overlap) */}
          <div className="mb-18 sm:mb-22 lg:mb-[112px] xl:mb-[124px]">
            <div className="dir-sec-heading mb-2.5 flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-9 bg-[#38834B]" />
              <span className="text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
                OUR LEADERSHIP
              </span>
            </div>

            <h2 className="dir-sec-heading font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.025em] sm:text-[38px] md:text-[42px] lg:text-[46px]">
              <span className="text-[#243B60]">Meet Our </span>
              <span className="text-[#38834B]">Founder.</span>
            </h2>
          </div>

          {/* Wide Soft Sage Green Profile Container (#E9EFEA, min 500px desktop height) */}
          <div className="relative overflow-visible rounded-[16px] bg-[#E9EFEA] lg:flex lg:min-h-[500px] lg:items-center">
            {/* Left Portrait Column: Bottom-Aligned to Panel & Overlapping ~100px Above at 600px Height */}
            <div className="relative flex justify-center overflow-visible px-6 lg:pointer-events-none lg:absolute lg:bottom-0 lg:left-0 lg:w-[43%] lg:items-end lg:px-0 xl:w-[41%] 2xl:w-[37%]">
              <div
                ref={portraitRef}
                className="-mt-12 w-[230px] sm:-mt-16 sm:w-[270px] lg:mt-0 lg:flex lg:h-[540px] lg:w-full lg:items-end lg:justify-center xl:h-[600px] will-change-transform"
              >
                <img
                  src={DIRECTOR_MESSAGE_DATA.portrait}
                  alt={DIRECTOR_MESSAGE_DATA.portraitAlt}
                  width={837}
                  height={960}
                  loading="eager"
                  decoding="async"
                  className="block h-auto w-full object-contain object-bottom lg:h-full lg:w-full"
                />
              </div>
            </div>

            {/* Right Column: Vertically Centered Founder Info, Quotation & Opening Message */}
            <div className="w-full p-6 sm:p-8 lg:ml-[43%] lg:w-[57%] lg:py-6 lg:pl-2 lg:pr-8 xl:ml-[41%] xl:w-[59%] xl:py-6 xl:pl-4 xl:pr-10 2xl:ml-[37%] 2xl:w-[63%]">
              <h3 className="dir-profile-fade font-subheading text-[26px] font-bold leading-[1.18] tracking-[-0.015em] text-[#243B60] sm:text-[30px] lg:text-[32px]">
                {DIRECTOR_MESSAGE_DATA.name}
              </h3>

              <p className="dir-profile-fade mt-1 text-[15px] font-medium text-[#38834B] lg:text-[16px]">
                {DIRECTOR_MESSAGE_DATA.designation}
              </p>

              <span
                aria-hidden="true"
                className="dir-profile-fade mt-3.5 mb-4 block h-[2px] w-10 bg-[#38834B]"
              />

              <blockquote className="dir-profile-fade font-accent italic text-[20px] font-medium leading-[1.45] tracking-[-0.01em] text-[#243B60] sm:text-[22px] lg:text-[24px]">
                &ldquo;Sports have the power to inspire excellence, teamwork,
                and a sense of{" "}
                <span className="font-semibold text-[#38834B]">discipline</span>
                .&rdquo;
              </blockquote>

              <div className="mt-4 space-y-3.5">
                {DIRECTOR_MESSAGE_DATA.panelParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="dir-profile-fade text-[16px] leading-[1.7] text-[#60656B]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Commitment — Editorial Image & Continuation (#FFFFFF) */}
      <section
        ref={continuationRef}
        aria-label="Our Commitment and Manufacturing Excellence"
        className="w-full overflow-hidden bg-white py-10 md:py-12 lg:py-14"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[45fr_55fr] lg:gap-[64px]">
            {/* Left Column (45%): Tall Manufacturing Image with Bottom Gradient & Label */}
            <div
              ref={commitmentImgRef}
              className="relative h-[280px] w-full overflow-hidden rounded-[4px] bg-[#142438] sm:h-[340px] md:h-[380px] lg:h-[415px] xl:h-[435px] will-change-transform"
            >
              <img
                src={DIRECTOR_MESSAGE_DATA.commitmentImage}
                alt={DIRECTOR_MESSAGE_DATA.commitmentImageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_48%]"
              />

              {/* Subtle Bottom-Only Gradient for Caption Readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/70 via-black/25 to-transparent"
              />

              <span className="pointer-events-none absolute bottom-5 left-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-white/95 sm:bottom-6 sm:left-6">
                PRECISION IN EVERY DETAIL
              </span>
            </div>

            {/* Right Column (55%): Eyebrow, Heading, Divider & Remaining Paragraphs */}
            <div className="lg:pr-6 xl:pr-10">
              <div className="dir-cont-eyebrow mb-3 flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#38834B]" />
                <span className="text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
                  {DIRECTOR_MESSAGE_DATA.commitmentEyebrow}
                </span>
              </div>

              <h3>
                <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <span className="dir-cont-heading-line font-heading block text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[36px] md:text-[40px] lg:text-[44px] will-change-transform">
                    {DIRECTOR_MESSAGE_DATA.commitmentHeadingLead}
                  </span>
                </span>
                <span className="mt-0.5 block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <span className="dir-cont-heading-line font-heading block text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-[#38834B] sm:text-[36px] md:text-[40px] lg:text-[44px] will-change-transform">
                    {DIRECTOR_MESSAGE_DATA.commitmentHeadingAccent}
                  </span>
                </span>
              </h3>

              <span
                aria-hidden="true"
                className="dir-cont-fade mt-4 mb-5 block h-[2px] w-10 bg-[#38834B]"
              />

              <div className="space-y-4">
                {DIRECTOR_MESSAGE_DATA.continuationParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="dir-cont-fade text-[16px] leading-[1.75] text-[#60656B] lg:text-[17px]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DirectorMessage;
