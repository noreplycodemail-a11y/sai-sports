import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Package,
  Shirt,
  Tags,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const PRICING_STEPS = [
  {
    id: "moq",
    number: "01",
    title: "Minimum Order Quantity",
    description: "Based on your selected product and requirements.",
    icon: Package,
  },
  {
    id: "bulk-pricing",
    number: "02",
    title: "Bulk Order Pricing",
    description: "Request a personalised quote for your order.",
    icon: Tags,
  },
  {
    id: "customisation",
    number: "03",
    title: "Customisation Requirements",
    description: "Pricing based on your design and branding needs.",
    icon: Shirt,
  },
  {
    id: "production-delivery",
    number: "04",
    title: "Production & Delivery",
    description: "Discuss timelines according to your order.",
    icon: Truck,
  },
];

const PricingMOQ = () => {
  const sectionRef = useRef(null);
  const processRef = useRef(null);
  const circleRefs = useRef({});
  const connectorRefs = useRef([]);
  const [activeStep, setActiveStep] = useState(null);

  useGsapContext(
    sectionRef,
    (rootEl) => {
      const heading = selectInScope(rootEl, ".pricing-heading-line");
      const description = selectInScope(rootEl, ".pricing-description");
      const numbers = selectInScope(rootEl, ".pricing-step-number");
      const circles = selectInScope(rootEl, ".pricing-step-circle");
      const copy = selectInScope(rootEl, ".pricing-step-copy");
      const connectors = selectInScope(rootEl, ".pricing-connector");
      const cta = selectInScope(rootEl, ".pricing-cta");

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: rootEl,
          start: "top 78%",
          once: true,
        },
      });

      if (heading.length) {
        reveal.from(
          heading,
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0
        );
      }

      if (description.length) {
        reveal.from(
          description,
          {
            y: 8,
            opacity: 0,
            duration: 0.48,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.18
        );
      }

      if (numbers.length) {
        reveal.from(
          numbers,
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.48,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.2
        );
      }

      if (connectors.length) {
        reveal.fromTo(
          connectors,
          { strokeDashoffset: 100, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 0.5,
            duration: 0.62,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "strokeDashoffset,opacity",
          },
          0.34
        );
      }

      if (circles.length) {
        reveal.from(
          circles,
          {
            y: 12,
            scale: 0.86,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.38
        );
      }

      if (copy.length) {
        reveal.from(
          copy,
          {
            y: 9,
            opacity: 0,
            duration: 0.46,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.98
        );
      }

      if (cta.length) {
        reveal.from(
          cta,
          {
            y: 8,
            opacity: 0,
            duration: 0.48,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          1.8
        );
      }
    },
    {
      onReducedMotion: (rootEl) => {
        const targets = selectInScope(
          rootEl,
          ".pricing-heading-line, .pricing-description, .pricing-step-number, .pricing-connector, .pricing-step-circle, .pricing-step-copy, .pricing-cta"
        );
        if (targets.length) gsap.set(targets, { clearProps: "all" });
      },
    }
  );

  useLayoutEffect(() => {
    const process = processRef.current;
    if (!process) return undefined;

    const updateConnectors = () => {
      const bounds = process.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      PRICING_STEPS.slice(0, -1).forEach((step, index) => {
        const current = circleRefs.current[step.id];
        const next = circleRefs.current[PRICING_STEPS[index + 1].id];
        const connector = connectorRefs.current[index];
        if (!current || !next || !connector) return;

        const currentBounds = current.getBoundingClientRect();
        const nextBounds = next.getBoundingClientRect();
        const startX =
          currentBounds.left + currentBounds.width / 2 - bounds.left;
        const startY =
          currentBounds.top + currentBounds.height / 2 - bounds.top;
        const endX = nextBounds.left + nextBounds.width / 2 - bounds.left;
        const endY = nextBounds.top + nextBounds.height / 2 - bounds.top;

        connector.setAttribute(
          "d",
          `M ${(startX / bounds.width) * 1000} ${(startY / bounds.height) * 1000} L ${(endX / bounds.width) * 1000} ${(endY / bounds.height) * 1000}`
        );
      });
    };

    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateConnectors);
    observer?.observe(process);
    Object.values(circleRefs.current).forEach((circle) =>
      observer?.observe(circle)
    );
    window.addEventListener("resize", updateConnectors, { passive: true });
    updateConnectors();

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateConnectors);
    };
  }, []);

  const activateStep = (id) => setActiveStep(id);

  const deactivateStep = (id, event) => {
    if (
      event.currentTarget.contains(document.activeElement) ||
      event.currentTarget.matches(":hover")
    ) {
      return;
    }
    setActiveStep((current) => (current === id ? null : current));
  };

  return (
    <section
      ref={sectionRef}
      id="pricing-moq"
      aria-labelledby="pricing-moq-title"
      aria-describedby="pricing-moq-description"
      className="w-full bg-white py-8 sm:py-9 lg:py-3.5"
    >
      <div className="site-container">
        <header className="mx-auto text-center">
          <p className="font-heading text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.2em] text-[#07513D] sm:text-[12px]">
            PRICING &amp; MOQ
          </p>
          <h2
            id="pricing-moq-title"
            className="mt-2 font-heading text-[32px] font-bold leading-[1.04] tracking-[-0.025em] sm:text-[34px] lg:text-[36px]"
          >
            <span className="block overflow-hidden pb-[0.05em] -mb-[0.05em]">
              <span className="pricing-heading-line block text-[#142237]">
                Your Requirements.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.05em] -mb-[0.05em]">
              <span className="pricing-heading-line block text-[#07513D]">
                Our Solutions.
              </span>
            </span>
          </h2>
          <p
            id="pricing-moq-description"
            className="pricing-description mt-1 text-[14px] leading-[1.5] text-slate-600 sm:text-[15px]"
          >
            Flexible order solutions tailored to your business.
          </p>
        </header>

        <div
          ref={processRef}
          className="relative mt-5 grid grid-cols-1 items-start gap-y-2 sm:mt-6 sm:grid-cols-2 sm:gap-y-3 lg:mt-4 lg:grid-cols-4 lg:gap-y-0"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
          >
            {PRICING_STEPS.slice(0, -1).map((step, index) => (
              <path
                key={`${step.id}-connector`}
                ref={(node) => {
                  connectorRefs.current[index] = node;
                }}
                d="M 0 0 L 0 0"
                fill="none"
                pathLength="100"
                stroke="#8EE0A2"
                strokeDasharray="100"
                strokeLinecap="round"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                opacity="0.5"
                className="pricing-connector"
              />
            ))}
          </svg>

          {PRICING_STEPS.map((step) => {
            const Icon = step.icon;
            const active = activeStep === step.id;

            return (
              <button
                key={step.id}
                type="button"
                ref={(node) => {
                  if (node) {
                    circleRefs.current[step.id] = node.querySelector(
                      ".pricing-step-circle"
                    );
                  } else {
                    delete circleRefs.current[step.id];
                  }
                }}
                aria-pressed={active}
                onMouseEnter={() => activateStep(step.id)}
                onMouseLeave={(event) => deactivateStep(step.id, event)}
                onFocus={() => activateStep(step.id)}
                onBlur={(event) => deactivateStep(step.id, event)}
                onClick={() => activateStep(step.id)}
                className="group relative z-10 flex w-full flex-col items-center px-2 py-2 text-center focus:outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#07513D]/40 sm:px-3 lg:py-1"
              >
                <span className="overflow-hidden bg-white px-2">
                  <span className="pricing-step-number block font-heading text-[11px] font-medium tracking-[0.2em] text-slate-500 sm:text-[12px]">
                    — {step.number} —
                  </span>
                </span>
                <span
                  className={`pricing-step-circle relative z-10 mt-1 flex h-[88px] w-[88px] items-center justify-center rounded-full border transition-all duration-300 ease-out motion-reduce:transition-none ${
                    active
                      ? "border-[#142237] bg-[#142237] ring-4 ring-[#8EE0A2]/30"
                      : "border-[#07513D]/45 bg-white ring-1 ring-[#8EE0A2]/30 group-hover:ring-4 group-focus-visible:ring-4"
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    size={32}
                    strokeWidth={1.6}
                    className={`transition-all duration-300 ease-out motion-reduce:transition-none ${
                      active
                        ? "scale-110 text-[#A7E9B5]"
                        : "text-[#07513D] group-hover:scale-110 group-hover:text-[#A7E9B5] group-focus-visible:scale-110 group-focus-visible:text-[#A7E9B5]"
                    }`}
                  />
                </span>
                <span className="pricing-step-copy relative z-10 mt-2 block w-full bg-white px-2">
                  <span
                    className={`block font-heading text-[16px] font-semibold leading-snug transition-colors duration-300 sm:text-[17px] ${
                      active
                        ? "text-[#07513D]"
                        : "text-[#142237] group-hover:text-[#07513D] group-focus-visible:text-[#07513D]"
                    }`}
                  >
                    {step.title}
                  </span>
                  <span className="mx-auto mt-1.5 block max-w-[270px] text-[13px] leading-[1.5] text-slate-600 sm:text-[13px]">
                    {step.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="pricing-cta mt-5 flex flex-col gap-4 border-t border-slate-200 pt-3 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:mt-4">
          <div>
            <p className="font-heading text-[16px] font-semibold text-[#142237] sm:text-[17px]">
              Let&apos;s discuss your next order.
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-600 sm:text-[14px]">
              Get a quotation tailored to your requirements.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex w-fit items-center gap-2 rounded-sm bg-[#142237] px-5 py-3 font-heading text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#07513D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07513D] focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            Request a Quote
            <ArrowUpRight
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PricingMOQ;