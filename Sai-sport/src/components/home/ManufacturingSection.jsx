import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const VIDEO_SRC = "/video/manufacturing-compressed.mp4";

const VIDEO_POSTER =
  "/images/hero/manufacturing-campaign.webp";

const HEADING_LINES = [
  "Precision in",
  "Every Thread.",
];

const ManufacturingSection = () => {
  const sectionRef = useRef(null);
  const bgVideoRef = useRef(null);

  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState(() =>
      typeof window !== "undefined"
        ? window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches
        : false
    );

  const isInViewRef = useRef(false);

  const prefersReducedMotionRef = useRef(
    prefersReducedMotion
  );

  // Background video playback
  const syncBackgroundVideo = useCallback(() => {
    const video = bgVideoRef.current;

    if (!video) return;

    const shouldPlay =
      isInViewRef.current &&
      !prefersReducedMotionRef.current &&
      document.visibilityState === "visible";

    if (shouldPlay) {
      video.play()?.catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  useEffect(() => {
    prefersReducedMotionRef.current =
      prefersReducedMotion;

    syncBackgroundVideo();
  }, [prefersReducedMotion, syncBackgroundVideo]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleMotionChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener(
      "change",
      handleMotionChange
    );

    return () =>
      mediaQuery.removeEventListener(
        "change",
        handleMotionChange
      );
  }, []);

  // Play video only when section is visible
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const video = bgVideoRef.current;

    if (!sectionEl) return;

    video?.pause();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        syncBackgroundVideo();
      },
      { threshold: 0.05 }
    );

    observer.observe(sectionEl);

    const handleVisibilityChange = () => {
      syncBackgroundVideo();
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      observer.disconnect();
      video?.pause();

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [syncBackgroundVideo]);

  // Cinematic text animation
  useGSAP(
    () => {
      const select = gsap.utils.selector(sectionRef);

      const chars = select(".mfg-char");
      const divider = select(".mfg-divider");
      const description = select(".mfg-description");

      if (prefersReducedMotion) {
        gsap.set([chars, divider, description], {
          clearProps: "all",
        });

        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      // Letter-by-letter heading reveal
      tl.from(chars, {
        yPercent: 115,
        duration: 0.85,
        stagger: 0.045,
        ease: "power3.out",
      });

      // Green divider animation
      tl.from(
        divider,
        {
          scaleX: 0,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          transformOrigin: "center",
        },
        "-=0.45"
      );

      // Description fade-up animation
      tl.from(
        description,
        {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.35"
      );
    },
    {
      scope: sectionRef,
      dependencies: [prefersReducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Precision in Every Thread."
      className="
        relative w-full
        h-[420px]
        md:h-[500px]
        lg:h-[620px]
        overflow-hidden
        bg-[#0B1B2C]
        text-white
      "
    >
      {/* Background Video */}

      <video
        ref={bgVideoRef}
        src={VIDEO_SRC}
        poster={VIDEO_POSTER}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="metadata"
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          w-full h-full
          object-cover object-center
        "
      />

      {/* Theme Based Navy Overlay */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[#0B1B2C]/45
        "
      />

      {/* Center Content */}

      <div
        className="
          relative z-10
          w-full h-full
          flex flex-col
          items-center justify-center
          text-center px-5
        "
      >
        {/* Main Heading */}

        <h2
          aria-label="Precision in Every Thread."
          className="
            font-heading font-black uppercase
            text-[34px]
            sm:text-[44px]
            md:text-[54px]
            lg:text-[66px]
            xl:text-[74px]
            leading-[1.06]
            tracking-[-0.025em]
          "
        >
          {HEADING_LINES.map((line, lineIdx) => {
            const words = line.split(" ");

            return (
              <span
                key={lineIdx}
                aria-hidden="true"
                className={`block ${
                  lineIdx === 0
                    ? "text-white"
                    : "text-[#8DD39B]"
                }`}
              >
                {words.map((word, wordIdx) => (
                  <span
                    key={wordIdx}
                    className={`inline-block whitespace-nowrap ${
                      wordIdx < words.length - 1
                        ? "mr-[0.24em]"
                        : ""
                    }`}
                  >
                    {Array.from(word).map(
                      (char, charIdx) => (
                        <span
                          key={charIdx}
                          className="
                            inline-block
                            overflow-hidden
                            align-bottom
                            pb-[0.08em]
                            -mb-[0.08em]
                          "
                        >
                          <span
                            className="
                              mfg-char
                              inline-block
                              will-change-transform
                            "
                          >
                            {char}
                          </span>
                        </span>
                      )
                    )}
                  </span>
                ))}
              </span>
            );
          })}
        </h2>

        {/* Minimal Green Divider */}

        <div
          aria-hidden="true"
          className="
            mfg-divider
            w-14 h-[2px]
            bg-[#8DD39B]
            mt-5 md:mt-7
            mb-4 md:mb-5
          "
        />

        {/* Description */}

        <p
          className="
            mfg-description
            max-w-[620px]
            text-[#E2E8F0]
            text-[14px]
            sm:text-[16px]
            md:text-[18px]
            font-normal
            leading-[1.7]
          "
        >
          Premium fabrics. Expert craftsmanship.
          <br className="hidden sm:block" />
          {" "}
          Manufacturing excellence in every detail.
        </p>
      </div>
    </section>
  );
};

export default ManufacturingSection;