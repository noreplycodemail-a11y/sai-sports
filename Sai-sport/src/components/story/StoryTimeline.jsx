import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const STORY_CHAPTERS = [
  {
    id: "2003",
    marker: "2003",
    tag: "Origin",
    title: "Where It All Began.",
    description:
      "Established in Lucknow in 2003 by renowned national cricket player Mr. Alok Puri, Sai Sports India was founded on a clear purpose: helping individuals pursue their vocation with discipline and confidence. What began as a dedicated sportswear unit grew from firsthand insight into what athletes and institutions truly need.",
    image: "/images/expert-team.jpg",
    alt: "Skilled tailors stitching garments inside the Sai Sports India manufacturing unit",
    imagePosition: "object-[center_22%]",
  },
  {
    id: "craft",
    marker: "Craft",
    tag: "Precision",
    title: "Built on Craftsmanship.",
    description:
      "Inside our in-house manufacturing facility, modern machinery meets experienced hands—producing up to 5,000 tracksuits and 10,000 t-shirts every month. Using breathable fabrics, eco-conscious processes, and custom embroidery, screen printing, and sublimation, every stitch reflects lasting quality.",
    image: "/images/advance-managing.jpg",
    alt: "Precision green thread stitching on dark navy performance fabric",
    imagePosition: "object-center",
  },
  {
    id: "trust",
    marker: "Trust",
    tag: "Partnerships",
    title: "Growing Together.",
    description:
      "Consistent quality, competitive pricing, and reliable delivery have earned us enduring trust across both government and private sectors. We take pride in outfitting organizations including the Sports Authority of India, Indian Railways, the U.P. Sports Directorate, schools, and leading enterprises.",
    image: "/images/client-trust.jpg",
    alt: "Sorted bulk athletic jerseys prepared for institutional delivery",
    imagePosition: "object-center",
  },
  {
    id: "today",
    marker: "Today",
    tag: "Momentum",
    title: "Moving Forward with Purpose.",
    description:
      "Today, Sai Sports India manufactures performance sportswear, training gear, corporate uniforms, industrial safety workwear, and hospitality apparel tailored to diverse industries. Guided by innovation, sustainability, and customer feedback, we continue crafting garments built for every calling.",
    image: "/images/hero/uniforms-campaign.webp",
    alt: "Athletes wearing custom navy and green Sai Sports team apparel",
    imagePosition: "object-[center_20%]",
  },
];

const StoryTimeline = () => {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);
  const chapterRefs = useRef([]);

  const [activeIndex, setActiveIndex] = useState(0);

  useGsapContext(
    sectionRef,
    (sectionEl) => {
      const introItems = selectInScope(sectionEl, ".timeline-intro-reveal");
      if (introItems.length) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 84%",
              once: true,
            },
          })
          .from(introItems, {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
          });
      }

      // Continuous scroll-driven vertical progress line
      if (progressLineRef.current && timelineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 62%",
              end: "bottom 68%",
              scrub: true,
            },
          }
        );
      }

      // Per-chapter active state tracking + left-to-right image mask & staggered text
      chapterRefs.current.forEach((chapterEl, idx) => {
        if (!chapterEl) return;

        ScrollTrigger.create({
          trigger: chapterEl,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        const textNodes = chapterEl.querySelectorAll(".chapter-text-reveal");
        const imageFrame = chapterEl.querySelector(".chapter-image-frame");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: chapterEl,
            start: "top 82%",
            once: true,
          },
        });

        if (textNodes.length) {
          tl.from(textNodes, {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          });
        }

        if (imageFrame) {
          tl.fromTo(
            imageFrame,
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: "power3.inOut",
            },
            0.12
          );
        }
      });
    },
    {
      onReducedMotion: () => {
        if (progressLineRef.current) {
          gsap.set(progressLineRef.current, { scaleY: 1 });
        }
        chapterRefs.current.forEach((chapterEl, idx) => {
          if (!chapterEl) return;
          ScrollTrigger.create({
            trigger: chapterEl,
            start: "top 58%",
            end: "bottom 42%",
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        });
      },
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Sai Sports Journey Timeline"
      className="w-full border-t border-[#243B60]/10 bg-[#F5F7F6] py-14 md:py-16 lg:py-20"
    >
      <div className="site-container">
        {/* Minimal Centered Introductory Heading */}
        <div className="mb-12 text-center md:mb-14">
          <div className="timeline-intro-reveal mb-2.5 flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />
            <span className="text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
              THE JOURNEY OF SAI SPORTS
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-[#38834B]" />
          </div>

          <h2 className="timeline-intro-reveal font-heading text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#243B60] sm:text-[36px] md:text-[42px]">
            A Legacy in Motion.
          </h2>
        </div>

        {/* Timeline Wrapper (no overflow-hidden so lg:sticky works reliably) */}
        <div ref={timelineRef} className="relative">
          {/* Vertical Scroll-Progress Line Between Columns */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-[7px] top-3 w-[2px] bg-[#243B60]/15 lg:left-[24%]"
          >
            <span
              ref={progressLineRef}
              className="block h-full w-full origin-top bg-[#38834B] will-change-transform"
            />
          </div>

          <div className="space-y-14 md:space-y-16 lg:space-y-[72px]">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              const isPassedOrActive = idx <= activeIndex;

              return (
                <article
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  className="relative grid grid-cols-1 pl-8 lg:grid-cols-[24%_76%] lg:items-start lg:pl-0"
                >
                  {/* Timeline Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[1px] top-2.5 z-10 h-3.5 w-3.5 rounded-full border-2 transition-colors duration-300 lg:left-[24%] lg:top-4 lg:-translate-x-[6px] ${
                      isActive
                        ? "border-[#38834B] bg-[#38834B] ring-4 ring-[#38834B]/18"
                        : isPassedOrActive
                          ? "border-[#38834B] bg-[#38834B]"
                          : "border-[#243B60]/30 bg-[#F5F7F6]"
                    }`}
                  />

                  {/* Left Column (~24% Sticky Milestone Label) */}
                  <div className="mb-3 lg:sticky lg:top-[120px] lg:mb-0 lg:pr-8">
                    <p
                      className={`font-heading text-[38px] font-bold leading-none tracking-[-0.03em] transition-colors duration-300 sm:text-[44px] md:text-[50px] lg:text-[56px] xl:text-[62px] ${
                        isActive ? "text-[#38834B]" : "text-[#243B60]/30"
                      }`}
                    >
                      {chapter.marker}
                    </p>
                    <span
                      className={`mt-2 block text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 ${
                        isActive ? "text-[#243B60]" : "text-[#60656B]/70"
                      }`}
                    >
                      0{idx + 1} / {chapter.tag}
                    </span>
                  </div>

                  {/* Right Column (~76% Content & Landscape Image) */}
                  <div className="lg:pl-10 xl:pl-14">
                    <h3 className="chapter-text-reveal font-subheading text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#243B60] sm:text-[26px] md:text-[28px] lg:text-[32px]">
                      {chapter.title}
                    </h3>

                    <p className="chapter-text-reveal mt-3 max-w-[68ch] text-[15.5px] leading-[1.75] text-[#60656B] sm:text-[16.5px] lg:text-[17.5px]">
                      {chapter.description}
                    </p>

                    <div className="chapter-image-frame mt-5 h-[220px] w-full overflow-hidden rounded-[2px] bg-[#243B60]/5 sm:h-[280px] md:h-[320px] lg:h-[350px] xl:h-[375px]">
                      <img
                        src={chapter.image}
                        alt={chapter.alt}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover ${chapter.imagePosition}`}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoryTimeline;
