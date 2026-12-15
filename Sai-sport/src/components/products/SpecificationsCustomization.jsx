import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Layers3,
  Palette,
  Ruler,
} from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const SPECIFICATIONS = [
  {
    id: "material",
    number: "01",
    label: "MATERIAL",
    title: "Fabric & Quality",
    description: "Dry-Fit Polyester · 170 GSM. Breathable, quick-dry finish.",
    icon: Layers3,
    tilt: { x: -3, y: -7 },
    hotspot: { x: 43, y: 38 },
  },
  {
    id: "fit",
    number: "02",
    label: "FIT",
    title: "Sizes & Fit",
    description: "Athletic fit, available from XS to XXL.",
    icon: Ruler,
    tilt: { x: -6, y: -10 },
    hotspot: { x: 34, y: 66 },
  },
  {
    id: "identity",
    number: "03",
    label: "IDENTITY",
    title: "Branding & Logo",
    description: "Embroidery, screen printing or sublimation.",
    icon: BadgeCheck,
    tilt: { x: -3, y: 8 },
    hotspot: { x: 62, y: 34 },
    hotspotLabel: "Highlight intended left-chest branding position",
  },
  {
    id: "colours",
    number: "04",
    label: "COLOURS",
    title: "Colour Customisation",
    description: "Forest Green, shown here.",
    icon: Palette,
    tilt: { x: 4, y: 10 },
    hotspot: { x: 78, y: 40 },
    swatch: true,
  },
];

const CONNECTOR_IDS = SPECIFICATIONS.map(({ id }) => id);
const LEFT_SPECIFICATIONS = new Set(["material", "fit"]);

const setNodeRef = (ref, key, node) => {
  if (node) {
    ref.current[key] = node;
  } else {
    delete ref.current[key];
  }
};

const SpecificationsPoint = ({
  specification,
  active,
  onActivate,
  onDeactivate,
  anchorRef,
  className,
}) => {
  const Icon = specification.icon;

  return (
    <button
      ref={anchorRef}
      type="button"
      aria-pressed={active}
      onMouseEnter={() => onActivate(specification.id)}
      onMouseLeave={(event) => onDeactivate(specification.id, event)}
      onFocus={() => onActivate(specification.id)}
      onBlur={(event) => onDeactivate(specification.id, event)}
      onClick={() => onActivate(specification.id)}
      className={`specification-point ${className} group w-full py-5 text-left focus:outline-none focus-visible:rounded-sm focus-visible:ring-1 focus-visible:ring-[#8EE0A2]/75 lg:py-6`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7E9B5] sm:text-[12px] lg:text-[13px]">
          {specification.number} — {specification.label}
        </span>
        <Icon
          aria-hidden="true"
          size={24}
          strokeWidth={1.5}
          className={`shrink-0 transition-colors duration-300 ${active ? "text-[#8EE0A2]" : "text-white/70"
            }`}
        />
      </div>
      <h3
        className={`mt-2 font-heading text-[19px] font-semibold tracking-[-0.015em] transition-colors duration-300 sm:text-[20px] lg:text-[23px] ${active ? "text-[#8EE0A2]" : "text-white"
          }`}
      >
        {specification.title}
      </h3>
      <p className="mt-2 text-[14px] leading-[1.7] text-[#D5DCE6] sm:text-[15px] lg:text-[16px]">
        {specification.description}
        {specification.swatch && (
          <span
            aria-hidden="true"
            className="ml-2 inline-block h-3 w-3 translate-y-[1px] rounded-full border border-white/65 bg-[#07513D]"
          />
        )}
      </p>
    </button>
  );
};

const SpecificationsCustomization = () => {
  const sectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const stageRef = useRef(null);
  const productEntryRef = useRef(null);
  const productFloatRef = useRef(null);
  const productInteractiveRef = useRef(null);
  const specificationRefs = useRef({});
  const hotspotRefs = useRef({});
  const connectorDrawRefs = useRef({});
  const connectorDotRefs = useRef({});
  const idleTweenRef = useRef(null);
  const pointerTweenRef = useRef(null);
  const detailTweenRef = useRef(null);
  const inViewportRef = useRef(false);
  const activeSpecRef = useRef(null);
  const [activeSpec, setActiveSpec] = useState(null);

  const activateSpec = (id) => {
    activeSpecRef.current = id;
    setActiveSpec(id);
  };

  const deactivateSpec = (id, event) => {
    if (event.currentTarget.contains(document.activeElement)) return;
    if (activeSpecRef.current === id) activeSpecRef.current = null;
    setActiveSpec((current) => (current === id ? null : current));
  };

  const handlePointerMove = (event) => {
    if (
      event.pointerType === "touch" ||
      activeSpecRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const product = productEntryRef.current;
    const interactive = productInteractiveRef.current;
    if (!product || !interactive) return;

    const bounds = product.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    pointerTweenRef.current?.kill();
    pointerTweenRef.current = gsap.to(interactive, {
      rotationX: gsap.utils.clamp(-5, 5, -vertical * 9),
      rotationY: gsap.utils.clamp(-6, 6, horizontal * 10),
      duration: 0.42,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const resetPointerTilt = () => {
    if (activeSpecRef.current || !productInteractiveRef.current) return;
    pointerTweenRef.current?.kill();
    pointerTweenRef.current = gsap.to(productInteractiveRef.current, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  useGsapContext(
    sectionRef,
    (rootEl) => {
      const eyebrow = selectInScope(rootEl, ".specification-eyebrow");
      const headingLines = selectInScope(rootEl, ".specification-heading-line");
      const description = selectInScope(rootEl, ".specification-description");
      const leftPoints = selectInScope(rootEl, ".specification-point-left");
      const rightPoints = selectInScope(rootEl, ".specification-point-right");
      const productEntry = selectInScope(rootEl, ".specification-polo-entry");
      const connectorDraws = selectInScope(
        rootEl,
        ".specification-connector-draw"
      );
      const connectorDots = selectInScope(
        rootEl,
        ".specification-connector-dots"
      );
      const hotspotPulses = selectInScope(
        rootEl,
        ".specification-hotspot-pulse"
      );
      const cta = selectInScope(rootEl, ".specification-cta");
      const productFloat = productFloatRef.current;

      gsap.set(productFloat, {
        transformPerspective: 1100,
        transformOrigin: "50% 50%",
        rotationY: -18,
        y: 8,
      });
      gsap.set(productInteractiveRef.current, {
        transformPerspective: 1100,
        transformOrigin: "50% 50%",
      });

      const idleTween = gsap.to(productFloat, {
        rotationY: 18,
        y: -8,
        duration: 3.6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        paused: true,
      });
      idleTweenRef.current = idleTween;

      if (hotspotPulses.length) {
        gsap.set(hotspotPulses, { animationPlayState: "paused" });
      }

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: rootEl,
          start: "top 78%",
          once: true,
        },
      });

      if (eyebrow.length) {
        reveal.from(
          eyebrow,
          {
            y: 10,
            opacity: 0,
            duration: 0.48,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0
        );
      }

      if (headingLines.length) {
        reveal.from(
          headingLines,
          {
            yPercent: 110,
            duration: 0.78,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.04
        );
      }

      if (description.length) {
        reveal.from(
          description,
          {
            y: 12,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.18
        );
      }

      if (leftPoints.length) {
        reveal.from(
          leftPoints,
          {
            x: -22,
            opacity: 0,
            duration: 0.68,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.2
        );
      }

      if (rightPoints.length) {
        reveal.from(
          rightPoints,
          {
            x: 22,
            opacity: 0,
            duration: 0.68,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.2
        );
      }

      if (productEntry.length) {
        reveal.from(
          productEntry,
          {
            scale: 0.86,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.12
        );
      }

      if (connectorDraws.length) {
        reveal.fromTo(
          connectorDraws,
          { strokeDashoffset: 100, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 0.58,
            duration: 0.72,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "strokeDashoffset,opacity",
          },
          0.48
        );
        reveal.to(
          connectorDraws,
          {
            opacity: 0,
            duration: 0.18,
            stagger: 0.12,
            clearProps: "opacity",
          },
          ">-0.12"
        );
        reveal.fromTo(
          connectorDots,
          { opacity: 0 },
          {
            opacity: 0.55,
            duration: 0.2,
            stagger: 0.12,
            clearProps: "opacity",
          },
          "<"
        );
      }

      if (cta.length) {
        reveal.from(
          cta,
          {
            y: 10,
            opacity: 0,
            duration: 0.52,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.6
        );
      }

      ScrollTrigger.create({
        trigger: rootEl,
        start: "top bottom",
        end: "bottom top",
        onToggle: (trigger) => {
          inViewportRef.current = trigger.isActive;
          if (!trigger.isActive) {
            idleTween.pause();
            if (hotspotPulses.length) {
              gsap.set(hotspotPulses, { animationPlayState: "paused" });
            }
          } else {
            if (!activeSpecRef.current) idleTween.play();
            if (hotspotPulses.length) {
              gsap.set(hotspotPulses, { animationPlayState: "running" });
            }
          }
        },
      });

      const bounds = rootEl.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        inViewportRef.current = true;
        if (!activeSpecRef.current) idleTween.play();
        if (hotspotPulses.length) {
          gsap.set(hotspotPulses, { animationPlayState: "running" });
        }
      }
    },
    {
      onReducedMotion: (rootEl) => {
        const targets = selectInScope(
          rootEl,
          ".specification-eyebrow, .specification-heading-line, .specification-description, .specification-point-left, .specification-point-right, .specification-polo-entry, .specification-polo-float, .specification-polo-interactive, .specification-connector-draw, .specification-connector-dots, .specification-hotspot-pulse, .specification-cta"
        );
        if (targets.length) gsap.set(targets, { clearProps: "all" });
      },
    }
  );

  useLayoutEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return undefined;

    const updateConnectors = () => {
      const bounds = showcase.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      CONNECTOR_IDS.forEach((id) => {
        const specification = specificationRefs.current[id];
        const hotspot = hotspotRefs.current[id];
        const drawPath = connectorDrawRefs.current[id];
        const dotPath = connectorDotRefs.current[id];
        if (!specification || !hotspot || !drawPath || !dotPath) return;

        const specificationBounds = specification.getBoundingClientRect();
        const hotspotBounds = hotspot.getBoundingClientRect();
        const isLeft = LEFT_SPECIFICATIONS.has(id);
        const startX =
          (isLeft
            ? specificationBounds.right + 8
            : specificationBounds.left - 8) - bounds.left;
        const startY =
          specificationBounds.top +
          specificationBounds.height / 2 -
          bounds.top;
        const endX =
          hotspotBounds.left + hotspotBounds.width / 2 - bounds.left;
        const endY =
          hotspotBounds.top + hotspotBounds.height / 2 - bounds.top;
        const controlDistance = (endX - startX) * 0.42;
        const path = [
          `M ${(startX / bounds.width) * 1000} ${(startY / bounds.height) * 1000}`,
          `C ${((startX + controlDistance) / bounds.width) * 1000} ${(startY / bounds.height) * 1000}`,
          `${((endX - controlDistance * 0.48) / bounds.width) * 1000} ${(endY / bounds.height) * 1000}`,
          `${(endX / bounds.width) * 1000} ${(endY / bounds.height) * 1000}`,
        ].join(" ");

        drawPath.setAttribute("d", path);
        dotPath.setAttribute("d", path);
      });
    };

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const syncTicker = () => {
      gsap.ticker.remove(updateConnectors);
      updateConnectors();
      if (!motionPreference.matches) gsap.ticker.add(updateConnectors);
    };

    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateConnectors);
    const observedElements = [
      showcase,
      productEntryRef.current,
      ...Object.values(specificationRefs.current),
      ...Object.values(hotspotRefs.current),
    ].filter(Boolean);

    observedElements.forEach((element) => observer?.observe(element));
    motionPreference.addEventListener("change", syncTicker);
    syncTicker();

    return () => {
      gsap.ticker.remove(updateConnectors);
      observer?.disconnect();
      motionPreference.removeEventListener("change", syncTicker);
    };
  }, []);

  useEffect(() => {
    const interactive = productInteractiveRef.current;
    if (!interactive) return undefined;

    pointerTweenRef.current?.kill();
    detailTweenRef.current?.kill();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      idleTweenRef.current?.pause();
      gsap.set(interactive, { clearProps: "transform" });
      return undefined;
    }

    if (activeSpec) {
      idleTweenRef.current?.pause();
      const target = SPECIFICATIONS.find(
        (specification) => specification.id === activeSpec
      );
      if (target) {
        detailTweenRef.current = gsap.to(interactive, {
          rotationX: target.tilt.x,
          rotationY: target.tilt.y,
          scale: 1.045,
          duration: 0.62,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    } else {
      detailTweenRef.current = gsap.to(interactive, {
        rotationX: 0,
        rotationY: 0,
        scale: 1,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
        onComplete: () => {
          if (inViewportRef.current) idleTweenRef.current?.play();
        },
      });
    }

    return () => {
      detailTweenRef.current?.kill();
    };
  }, [activeSpec]);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const handleMotionPreference = (event) => {
      pointerTweenRef.current?.kill();
      detailTweenRef.current?.kill();

      if (event.matches) {
        idleTweenRef.current?.pause();
        gsap.set(
          [
            productFloatRef.current,
            productInteractiveRef.current,
          ],
          { clearProps: "transform" }
        );
        return;
      }

      const active = SPECIFICATIONS.find(
        (specification) => specification.id === activeSpecRef.current
      );
      if (active && productInteractiveRef.current) {
        detailTweenRef.current = gsap.to(productInteractiveRef.current, {
          rotationX: active.tilt.x,
          rotationY: active.tilt.y,
          scale: 1.045,
          duration: 0.62,
          ease: "power3.out",
          overwrite: "auto",
        });
      } else if (inViewportRef.current) {
        idleTweenRef.current?.play();
      }
    };

    motionPreference.addEventListener("change", handleMotionPreference);
    return () =>
      motionPreference.removeEventListener("change", handleMotionPreference);
  }, []);

  useEffect(
    () => () => {
      idleTweenRef.current?.kill();
      pointerTweenRef.current?.kill();
      detailTweenRef.current?.kill();
    },
    []
  );

  const renderPoint = (specification, side) => (
    <SpecificationsPoint
      key={specification.id}
      specification={specification}
      active={activeSpec === specification.id}
      onActivate={activateSpec}
      onDeactivate={deactivateSpec}
      anchorRef={(node) => setNodeRef(specificationRefs, specification.id, node)}
      className={`specification-point-${side}`}
    />
  );

  return (
    <section
      ref={sectionRef}
      id="customisation"
      aria-labelledby="specifications-customisation-title"
      aria-describedby="specifications-customisation-description"
      className="w-full scroll-mt-28 overflow-x-clip bg-[#142237] py-8 sm:py-9 lg:py-5"
    >
      <div className="site-container">
        <div className="w-full">
          <header className="mx-auto max-w-[820px] text-center">
            <p className="specification-eyebrow font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A7E9B5] sm:text-[12px] lg:text-[13px]">
              SPECIFICATIONS &amp; CUSTOMISATION
            </p>
            <h2
              id="specifications-customisation-title"
              className="mt-2 font-heading text-[32px] font-bold leading-[1.06] tracking-[-0.025em] sm:text-[38px] lg:text-[42px]"
            >
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span className="specification-heading-line block text-white">
                  Engineered for Performance.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span className="specification-heading-line block text-[#8EE0A2]">
                  Tailored for You.
                </span>
              </span>
            </h2>
            <p
              id="specifications-customisation-description"
              className="specification-description mt-2 text-[14px] leading-[1.7] text-[#D5DCE6] sm:text-[15px] lg:text-[16px]"
            >
              Every detail reflects your team&apos;s identity.
            </p>
          </header>

          <div
            ref={showcaseRef}
            className="specification-showcase relative mt-3 grid grid-cols-1 items-center gap-y-3 overflow-visible lg:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-y-0"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full overflow-visible lg:block"
            >
              {CONNECTOR_IDS.map((id) => {
                const active = activeSpec === id;
                return (
                  <g key={id} data-spec-connector={id}>
                    <path
                      ref={(node) =>
                        setNodeRef(connectorDrawRefs, id, node)
                      }
                      d="M 0 0"
                      fill="none"
                      pathLength="100"
                      stroke="#8EE0A2"
                      strokeDasharray="100"
                      strokeDashoffset="100"
                      strokeLinecap="round"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                      opacity="0"
                      className="specification-connector-draw"
                    />
                    <path
                      ref={(node) =>
                        setNodeRef(connectorDotRefs, id, node)
                      }
                      d="M 0 0"
                      fill="none"
                      pathLength="100"
                      stroke="#8EE0A2"
                      strokeDasharray="0.8 2.2"
                      strokeLinecap="round"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                      className={`specification-connector-dots transition-opacity duration-300 ${active ? "opacity-100" : "opacity-[0.55]"
                        }`}
                    />
                  </g>
                );
              })}
            </svg>

            <aside className="relative z-20 order-2 flex flex-col justify-center lg:order-1">
              <div className="divide-y divide-white/15 border-y border-white/15">
                {SPECIFICATIONS.slice(0, 2).map((specification) =>
                  renderPoint(specification, "left")
                )}
              </div>
            </aside>

            <div
              ref={stageRef}
              className="specification-product-stage relative z-10 order-1 h-[300px] touch-pan-y overflow-visible sm:h-[390px] lg:order-2 lg:h-[490px] xl:h-[520px]"
              style={{ perspective: "1200px" }}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetPointerTilt}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[3%] rounded-full"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(56, 131, 75, 0.3) 0%, rgba(56, 131, 75, 0.12) 42%, transparent 72%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[8px] left-1/2 z-10 h-4 w-[190px] -translate-x-1/2 rounded-[50%] bg-black/55 blur-md"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[2px] left-1/2 z-10 h-[30px] w-[240px] -translate-x-1/2 rounded-[50%] border border-dashed border-[#8EE0A2]/40"
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  ref={productEntryRef}
                  className="specification-polo-entry relative h-[270px] w-[230px] [transform-style:preserve-3d] sm:h-[350px] sm:w-[299px] lg:h-[450px] lg:w-[384px] xl:h-[480px] xl:w-[410px]"
                  style={{ aspectRatio: "1159 / 1358" }}
                >
                  <div
                    ref={productFloatRef}
                    className="specification-polo-float absolute inset-0 [transform-style:preserve-3d]"
                  >
                    <div
                      ref={productInteractiveRef}
                      className="specification-polo-interactive absolute inset-0 [transform-style:preserve-3d]"
                    >
                      <img
                        src="/images/customized-img.png"
                        alt="Forest green performance polo with a small chest logo"
                        draggable="false"
                        loading="eager"
                        decoding="async"
                        className="specification-polo h-full w-full object-contain"
                      />

                      {SPECIFICATIONS.map((specification) => (
                        <button
                          key={specification.id}
                          ref={(node) =>
                            setNodeRef(hotspotRefs, specification.id, node)
                          }
                          type="button"
                          aria-label={
                            specification.hotspotLabel ||
                            `Highlight ${specification.title}`
                          }
                          aria-pressed={activeSpec === specification.id}
                          onMouseEnter={() => activateSpec(specification.id)}
                          onMouseLeave={(event) =>
                            deactivateSpec(specification.id, event)
                          }
                          onFocus={() => activateSpec(specification.id)}
                          onBlur={(event) =>
                            deactivateSpec(specification.id, event)
                          }
                          onClick={() => activateSpec(specification.id)}
                          className="group absolute z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8EE0A2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#142237]"
                          style={{
                            left: `${specification.hotspot.x}%`,
                            top: `${specification.hotspot.y}%`,
                          }}
                        >
                          <span
                            aria-hidden="true"
                            className={`specification-hotspot-pulse absolute h-6 w-6 rounded-full bg-[#8EE0A2]/25 motion-reduce:animate-none ${activeSpec === specification.id
                                ? "animate-ping"
                                : "animate-[pulse_2.4s_ease-in-out_infinite]"
                              }`}
                          />
                          <span
                            aria-hidden="true"
                            className={`relative h-2.5 w-2.5 rounded-full border border-[#D8F7DF] bg-[#8EE0A2] shadow-[0_0_13px_rgba(142,224,162,0.95)] transition-transform duration-300 ${activeSpec === specification.id
                                ? "scale-150"
                                : "scale-100"
                              }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <aside className="relative z-20 order-3 flex flex-col justify-center">
              <div className="divide-y divide-white/15 border-y border-white/15">
                {SPECIFICATIONS.slice(2).map((specification) =>
                  renderPoint(specification, "right")
                )}
              </div>
            </aside>
          </div>

          <div className="specification-cta mt-4 flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <p className="font-heading text-[14px] font-medium tracking-[0.01em] text-white/85 sm:text-[15px]">
              Your Vision. Our Craftsmanship.
            </p>
            <Link
              to="/contact"
              className="group inline-flex w-fit items-center gap-2 font-heading text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8EE0A2] transition-colors duration-300 hover:text-white focus:outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#8EE0A2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#142237] sm:text-[12.5px]"
            >
              Discuss Your Requirements
              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecificationsCustomization;
