import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const LEGACY_HEADING_WORDS = [
  { text: "Where", isAccent: false },
  { text: "Passion", isAccent: false },
  { text: "Meets", isAccent: false },
  { text: "Purpose.", isAccent: true },
];

const LEGACY_INTRO_PARAGRAPH =
  "Sai Sports believes that for every individual, pursuing their vocation is essential, as it is both a duty and responsibility. We, as a company, help individuals realize their dreams, which we are deeply passionate about. Our organization exists for the vocation, from the vocation, and by the vocation of every soul on this planet.";

const LEGACY_BODY_PARAGRAPHS = [
  "Since 2003, as a leading manufacturer of high-quality sportswear and uniforms, we serve sports teams, schools, corporate businesses, and industries. We provide durable, stylish, and performance-enhancing apparel customized to meet our clients' specific needs—spanning team jerseys, training gear, corporate uniforms, industrial safety workwear, and hospitality apparel.",
  "With advanced manufacturing facilities and eco-friendly processes, we ensure top-tier craftsmanship, innovative designs, and sustainable production. We offer custom branding solutions including embroidery, screen printing, and sublimation to enhance brand identity, backed by our commitment to quality, competitive pricing, and timely delivery.",
];

const LEGACY_CLOSING_STATEMENT =
  "Partner with Sai Sports for premium sports and uniform wear tailored to your brand's requirements.";

const BRAND_STORY_PARAGRAPHS = [
  "There is a story behind every brand, and so is every individual. Sai Sports also has a story, which lies within us to our being. Sai Sports helps to realize the vocation of every individual—because vocation needs Sai Sports, and Sai Sports needs vocation.",
  "We all have a story to tell, and it is our conscious being in the present that helps us discover nature's calling. Sai Sports is the path of understanding one's nature and finding the strength to overcome peer pressure from society—whether in career, marriage, or following one's passion.",
  "Rather than letting convention decide what is good or bad for us, Sai Sports helps you realize the inner calling of an individual, which lies deep down within our being.",
];

const CLOSING_PHILOSOPHY =
  "Sai Sports is for the people, by the people, of the people, and will be there for people.";

const StoryIntro = () => {
  const wrapperRef = useRef(null);
  const legacyBlockRef = useRef(null);
  const brandStoryBlockRef = useRef(null);
  const quoteBoxRef = useRef(null);
  const quoteGlowRef = useRef(null);

  useEffect(() => {
    const boxEl = quoteBoxRef.current;
    const glowEl = quoteGlowRef.current;
    if (!boxEl || !glowEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    let xTo = null;
    let yTo = null;

    const enableGlow = () => {
      xTo = gsap.quickTo(glowEl, "x", { duration: 0.35, ease: "power3.out" });
      yTo = gsap.quickTo(glowEl, "y", { duration: 0.35, ease: "power3.out" });
    };

    const handlePointerMove = (event) => {
      if (motionQuery.matches || !pointerQuery.matches) return;
      if (event.pointerType && event.pointerType !== "mouse") return;
      if (!xTo || !yTo) enableGlow();

      const rect = boxEl.getBoundingClientRect();
      xTo(event.clientX - rect.left);
      yTo(event.clientY - rect.top);
      gsap.to(glowEl, {
        opacity: 1,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handlePointerLeave = () => {
      gsap.to(glowEl, {
        opacity: 0,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handleCapabilityChange = () => {
      if (motionQuery.matches || !pointerQuery.matches) {
        gsap.set(glowEl, { opacity: 0 });
      }
    };

    if (!motionQuery.matches && pointerQuery.matches) {
      enableGlow();
    }

    boxEl.addEventListener("pointermove", handlePointerMove);
    boxEl.addEventListener("pointerleave", handlePointerLeave);
    motionQuery.addEventListener("change", handleCapabilityChange);
    pointerQuery.addEventListener("change", handleCapabilityChange);

    return () => {
      boxEl.removeEventListener("pointermove", handlePointerMove);
      boxEl.removeEventListener("pointerleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleCapabilityChange);
      pointerQuery.removeEventListener("change", handleCapabilityChange);
      gsap.killTweensOf(glowEl);
    };
  }, []);

  useGsapContext(wrapperRef, () => {
    // Section 1: Where Passion Meets Purpose editorial reveal
    const legacyEl = legacyBlockRef.current;
    if (legacyEl) {
      const accentLine = selectInScope(legacyEl, ".story-accent-line");
      const headingWords = selectInScope(legacyEl, ".story-heading-word");
      const paragraphs = selectInScope(legacyEl, ".story-paragraph");
      const introDivider = selectInScope(legacyEl, ".story-intro-divider");
      const closingHighlight = selectInScope(legacyEl, ".story-closing-highlight");
      const closingText = selectInScope(legacyEl, ".story-closing-text");

      const legacyTl = gsap.timeline({
        scrollTrigger: {
          trigger: legacyEl,
          start: "top 86%",
          once: true,
        },
      });

      if (accentLine.length) {
        legacyTl.from(
          accentLine,
          {
            scaleX: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          },
          0
        );
      }

      if (headingWords.length) {
        legacyTl.from(
          headingWords,
          {
            yPercent: 112,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.1
        );
      }

      if (paragraphs.length) {
        legacyTl.from(
          paragraphs,
          {
            y: 18,
            opacity: 0,
            duration: 0.7,
            stagger: 0.13,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.32
        );
      }

      if (introDivider.length) {
        legacyTl.from(
          introDivider,
          {
            scaleX: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.42
        );
      }

      if (closingHighlight.length) {
        legacyTl.fromTo(
          closingHighlight,
          { clipPath: "inset(0% 50% 0% 50%)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
          },
          "-=0.25"
        );
      }

      if (closingText.length) {
        legacyTl.from(
          closingText,
          {
            y: 8,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.45"
        );
      }
    }

    // Section 2: More Than a Brand. A Calling. editorial & quote-box reveal
    const brandEl = brandStoryBlockRef.current;
    if (brandEl) {
      const heading = selectInScope(brandEl, ".brand-heading");
      const underline = selectInScope(brandEl, ".brand-center-divider");
      const paragraphs = selectInScope(brandEl, ".brand-paragraph");
      const quoteBox = selectInScope(brandEl, ".brand-quote-box");
      const closingPhil = selectInScope(brandEl, ".brand-closing-philosophy");
      const boxDivider = selectInScope(brandEl, ".brand-box-divider");
      const sigText = selectInScope(brandEl, ".brand-signature-text");
      const corners = selectInScope(brandEl, ".brand-corner");

      const brandTl = gsap.timeline({
        scrollTrigger: {
          trigger: brandEl,
          start: "top 84%",
          once: true,
        },
      });

      if (heading.length) {
        brandTl.from(
          heading,
          {
            y: 20,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0
        );
      }
      if (underline.length) {
        brandTl.from(
          underline,
          {
            scaleX: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.12
        );
      }
      if (paragraphs.length) {
        brandTl.from(
          paragraphs,
          {
            y: 16,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.22
        );
      }
      if (quoteBox.length) {
        brandTl.fromTo(
          quoteBox,
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.out",
            clearProps: "clipPath",
          },
          "-=0.3"
        );
      }
      if (closingPhil.length) {
        brandTl.from(
          closingPhil,
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.72"
        );
      }
      if (boxDivider.length) {
        brandTl.from(
          boxDivider,
          {
            scaleX: 0,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.45"
        );
      }
      if (sigText.length) {
        brandTl.from(
          sigText,
          {
            y: 10,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.3"
        );
      }
      if (corners.length) {
        brandTl.from(
          corners,
          {
            scale: 0.6,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.5"
        );
      }
    }
  },
  {
    onReducedMotion: (scopeEl) => {
      const hiddenTargets = selectInScope(
        scopeEl,
        ".story-accent-line, .story-heading-word, .story-paragraph, .story-intro-divider, .story-closing-highlight, .story-closing-text, .brand-heading, .brand-center-divider, .brand-paragraph, .brand-quote-box, .brand-closing-philosophy, .brand-box-divider, .brand-signature-text, .brand-corner"
      );
      if (hiddenTargets.length) {
        gsap.set(hiddenTargets, { clearProps: "all" });
      }
    },
  });

  return (
    <div ref={wrapperRef}>
      {/* Section 1: Where Passion Meets Purpose (minimal single-column editorial on white) */}
      <section
        id="brand-story"
        ref={legacyBlockRef}
        aria-label="Where Passion Meets Purpose"
        className="w-full overflow-hidden bg-white py-10 md:py-12 lg:py-14"
      >
        <div className="site-container">
          <div className="flex w-full flex-col items-center text-center">
            <span
              aria-hidden="true"
              className="story-accent-line mb-4 block h-[2.5px] w-12 origin-left bg-[#38834B] will-change-transform"
            />

            <h2 className="font-heading flex flex-wrap items-baseline justify-center gap-x-[0.26em] gap-y-1 text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[38px] md:text-[42px] lg:text-[46px] xl:text-[48px]">
              {LEGACY_HEADING_WORDS.map((word) => (
                <span
                  key={word.text}
                  className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em]"
                >
                  <span
                    className={`story-heading-word inline-block will-change-transform ${
                      word.isAccent ? "text-[#38834B]" : "text-[#243B60]"
                    }`}
                  >
                    {word.text}
                  </span>
                </span>
              ))}
            </h2>

            <div className="mt-6 w-full md:mt-7">
              <p className="story-paragraph mx-auto text-[17.5px] font-medium leading-[1.8] text-[#243B60] sm:text-[19px] md:text-[20px]">
                {LEGACY_INTRO_PARAGRAPH}
              </p>

              <span
                aria-hidden="true"
                className="story-intro-divider mx-auto my-5 block h-px w-16 origin-center bg-[#243B60]/15 md:my-6 will-change-transform"
              />

              <div className="space-y-5">
                {LEGACY_BODY_PARAGRAPHS.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="story-paragraph mx-auto text-[16px] font-normal leading-[1.8] text-[#60656B] md:text-[18px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="story-closing-highlight mt-5 w-full rounded-[10px] bg-[#F3F8F4] px-6 py-4 sm:px-8 sm:py-4.5 md:mt-6">
                <p className="story-closing-text mx-auto text-[16px] font-medium leading-[1.75] text-[#243B60] md:text-[18px]">
                  {LEGACY_CLOSING_STATEMENT}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: More Than a Brand. A Calling. (#F5F7F4) */}
      <section
        ref={brandStoryBlockRef}
        aria-label="More Than a Brand. A Calling."
        className="w-full overflow-hidden bg-[#F5F7F4] py-10 md:py-12 lg:py-14"
      >
        <div className="site-container">
          <div className="flex w-full flex-col items-center text-center">
            <h3 className="brand-heading font-heading text-center text-[30px] font-bold leading-[1.15] tracking-[-0.025em] sm:text-[36px] md:text-[42px] lg:text-[44px] xl:text-[46px]">
              <span className="text-[#243B60]">More Than a Brand. </span>
              <span className="text-[#38834B]">A Calling.</span>
            </h3>

            {/* Minimal Animated Green Underline */}
            <span
              aria-hidden="true"
              className="brand-center-divider mt-3 mb-6 block h-[2.5px] w-14 origin-left bg-[#38834B] will-change-transform"
            />

            {/* Single-Column Paragraphs */}
            <div className="w-full space-y-4 md:space-y-5">
              {BRAND_STORY_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="brand-paragraph text-[16px] font-normal leading-[1.8] text-[#60656B] md:text-[18px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Full-Width Interactive Navy Blue Quote Box */}
            <div
              ref={quoteBoxRef}
              className="brand-quote-box group relative mt-7 flex w-full flex-col items-center justify-center overflow-hidden rounded-[12px] bg-[#142438] bg-linear-to-br from-[#142438] via-[#142438] to-[#1A3B31] px-5 py-7 text-center sm:px-8 lg:min-h-[160px] lg:px-10 lg:py-7 md:mt-8"
            >
              {/* Cursor-Following Radial Green Glow Overlay */}
              <div
                ref={quoteGlowRef}
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle, rgba(90, 196, 117, 0.22) 0%, rgba(56, 131, 75, 0.08) 42%, transparent 72%)",
                }}
                className="pointer-events-none absolute left-0 top-0 z-0 -ml-[160px] -mt-[160px] h-[320px] w-[320px] rounded-full opacity-0 will-change-transform"
              />

              {/* Subtle Oversized Quotation Mark */}
              <span
                aria-hidden="true"
                className="font-accent pointer-events-none absolute left-4 top-1 z-0 select-none text-[64px] leading-none text-[#70B88A]/14 transition-colors duration-300 sm:left-6 sm:text-[76px] [@media(hover:hover)]:group-hover:text-[#70B88A]/28 motion-reduce:transition-none"
              >
                &ldquo;
              </span>

              {/* Low-Opacity Curved Line Pattern Near Right Edge */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 180"
                fill="none"
                className="pointer-events-none absolute right-0 top-0 z-0 h-full w-48 sm:w-60 text-[#70B88A] transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:-translate-x-1.5 [@media(hover:hover)]:group-hover:scale-[1.03] motion-reduce:transition-none"
              >
                <path
                  d="M240 10C170 25 130 75 140 180"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeOpacity="0.14"
                />
                <path
                  d="M240 48C190 62 162 104 172 180"
                  stroke="currentColor"
                  strokeWidth="1.15"
                  strokeOpacity="0.1"
                />
                <path
                  d="M240 90C208 102 192 132 198 180"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.08"
                />
              </svg>

              {/* Minimal Decorative Green Corner Borders */}
              <span
                aria-hidden="true"
                className="brand-corner pointer-events-none absolute left-3 top-3 z-10 h-5 w-5 origin-top-left border-l-[1.5px] border-t-[1.5px] border-[#70B88A]/45 transition-colors duration-300 [@media(hover:hover)]:group-hover:border-[#70B88A]/90 motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="brand-corner pointer-events-none absolute bottom-3 right-3 z-10 h-5 w-5 origin-bottom-right border-b-[1.5px] border-r-[1.5px] border-[#70B88A]/45 transition-colors duration-300 [@media(hover:hover)]:group-hover:border-[#70B88A]/90 motion-reduce:transition-none"
              />

              {/* Quote & Tagline Content */}
              <div className="relative z-10 flex w-full flex-col items-center">
                <div className="w-full overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <p className="brand-closing-philosophy font-accent mx-auto text-[19px] font-medium italic leading-[1.45] text-white sm:text-[21px] md:text-[23px] lg:text-[24px] xl:text-[25px] will-change-transform">
                    {CLOSING_PHILOSOPHY}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="brand-box-divider my-3.5 block h-px w-16 origin-center bg-[#70B88A]/65 will-change-transform"
                />

                <p className="brand-signature-text text-[11px] font-semibold uppercase tracking-[2.6px] text-white/85 sm:text-xs">
                  PASSION. PRECISION. PROGRESS.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StoryIntro;
