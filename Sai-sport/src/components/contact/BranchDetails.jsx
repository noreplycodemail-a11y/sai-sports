import { useRef } from "react";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import {
  CONTACT_BRANCHES_DATA,
  CONTACT_COMMON_INFO,
} from "../../data/contactData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BranchDetails = ({ activeBranchId, onSelectBranch }) => {
  const branches = CONTACT_BRANCHES_DATA.branches;
  const activeBranch =
    branches.find((branch) => branch.id === activeBranchId) || branches[0];

  const panelRef = useRef(null);
  const contentRef = useRef(null);
  const prevBranchIdRef = useRef(activeBranch.id);

  // Initial scroll-triggered icon drop followed by text reveal (once)
  useGSAP(
    () => {
      if (!panelRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(panelRef);
        const icons = select(".branch-icon");
        const infoItems = select(".branch-info");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 88%",
            once: true,
          },
          delay: 0.18,
        });

        if (icons.length) {
          tl.from(
            icons,
            {
              y: -14,
              opacity: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0
          );
        }

        if (infoItems.length) {
          tl.from(
            infoItems,
            {
              y: 12,
              opacity: 0,
              duration: 0.55,
              stagger: 0.07,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.14
          );
        }
      });

      return () => mm.revert();
    },
    { scope: panelRef }
  );

  // Smooth fade and slide animation when switching branches
  useGSAP(
    () => {
      if (prevBranchIdRef.current === activeBranch.id) {
        return;
      }
      prevBranchIdRef.current = activeBranch.id;

      if (!contentRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(contentRef);
        const icons = select(".branch-icon");
        const infoItems = select(".branch-info");

        gsap.fromTo(
          contentRef.current,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );

        if (icons.length) {
          gsap.fromTo(
            icons,
            { y: -10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        if (infoItems.length) {
          gsap.fromTo(
            infoItems,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: contentRef, dependencies: [activeBranch.id] }
  );

  const activeIndex = Math.max(
    0,
    branches.findIndex((branch) => branch.id === activeBranch.id)
  );

  return (
    <aside
      ref={panelRef}
      aria-label="Sai Sports India Office and Store Details"
      className="flex h-full flex-col justify-between rounded-[16px] bg-[#142438] bg-linear-to-br from-[#142438] via-[#15283C] to-[#1B3B31] p-6 text-white sm:p-7 lg:p-8"
    >
      <div>
        <h2 className="font-heading text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[30px] lg:text-[32px]">
          {CONTACT_BRANCHES_DATA.heading}
        </h2>

        {/* Interactive Office Tabs with Sliding Green Indicator */}
        <div
          role="tablist"
          aria-label="Office Locations"
          className="relative mt-4 grid grid-cols-2 rounded-[10px] bg-white/8 p-1"
        >
          <span
            aria-hidden="true"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
            className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-[7px] bg-[#38834B] transition-transform duration-300 ease-out motion-reduce:transition-none"
          />

          {branches.map((branch) => {
            const isActive = branch.id === activeBranch.id;
            return (
              <button
                key={branch.id}
                type="button"
                role="tab"
                id={`tab-${branch.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${branch.id}`}
                onClick={() => onSelectBranch(branch.id)}
                className={`relative z-10 rounded-[7px] px-4 py-2 text-center text-[13px] font-semibold transition-colors duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70B88A] ${
                  isActive
                    ? "text-white"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {branch.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Horizontal Divider */}
        <div
          aria-hidden="true"
          className="my-4 h-px w-full bg-white/12"
        />

        {/* Selected Office Location & Address (switches smoothly per tab) */}
        <div
          ref={contentRef}
          role="tabpanel"
          id={`panel-${activeBranch.id}`}
          aria-labelledby={`tab-${activeBranch.id}`}
        >
          <div className="branch-info mb-3 flex items-baseline justify-between gap-3">
            <h3 className="font-subheading text-[20px] font-semibold leading-tight tracking-[-0.01em] text-white sm:text-[22px]">
              {activeBranch.tabLabel}
            </h3>
            <span className="shrink-0 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#70B88A]">
              {activeBranch.name}
            </span>
          </div>

          <div className="border-t border-white/10 py-1.5">
            <div className="group -mx-2 flex items-start gap-3.5 rounded-[10px] px-2 py-2 transition-colors duration-250 hover:bg-white/[0.06] motion-reduce:transition-none">
              <span className="branch-icon mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-white/8 text-[#70B88A]">
                <MapPin
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-250 group-hover:scale-110 motion-reduce:transition-none"
                />
              </span>
              <div className="branch-info min-w-0">
                <div className="transition-transform duration-250 group-hover:translate-x-[4px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                    Address
                  </p>
                  <address className="mt-1 space-y-0.5 text-[14px] not-italic leading-[1.55] text-white/85">
                    {activeBranch.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Common Contact Information (shared across both locations) */}
        <ul className="divide-y divide-white/10 border-y border-white/10">
          <li className="py-1.5">
            <div className="group -mx-2 flex items-start gap-3.5 rounded-[10px] px-2 py-2 transition-colors duration-250 hover:bg-white/[0.06] motion-reduce:transition-none">
              <span className="branch-icon mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-white/8 text-[#70B88A]">
                <Phone
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-250 group-hover:scale-110 motion-reduce:transition-none"
                />
              </span>
              <div className="branch-info min-w-0">
                <div className="transition-transform duration-250 group-hover:translate-x-[4px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                    Phone
                  </p>
                  <div className="mt-1 flex flex-col items-start gap-1">
                    {CONTACT_COMMON_INFO.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="inline-block whitespace-nowrap text-[14.5px] font-medium text-white transition-colors duration-200 hover:text-[#70B88A] focus:outline-none focus-visible:underline"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </li>

          <li className="py-1.5">
            <div className="group -mx-2 flex items-start gap-3.5 rounded-[10px] px-2 py-2 transition-colors duration-250 hover:bg-white/[0.06] motion-reduce:transition-none">
              <span className="branch-icon mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-white/8 text-[#70B88A]">
                <Mail
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-250 group-hover:scale-110 motion-reduce:transition-none"
                />
              </span>
              <div className="branch-info min-w-0">
                <div className="transition-transform duration-250 group-hover:translate-x-[4px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                    Email
                  </p>
                  <a
                    href={CONTACT_COMMON_INFO.email.href}
                    className="mt-0.5 inline-block text-[14.5px] font-medium text-white [overflow-wrap:anywhere] transition-colors duration-200 hover:text-[#70B88A] focus:outline-none focus-visible:underline"
                  >
                    {CONTACT_COMMON_INFO.email.display}
                  </a>
                </div>
              </div>
            </div>
          </li>

          <li className="py-1.5">
            <div className="group -mx-2 flex items-start gap-3.5 rounded-[10px] px-2 py-2 transition-colors duration-250 hover:bg-white/[0.06] motion-reduce:transition-none">
              <span className="branch-icon mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-white/8 text-[#70B88A]">
                <Globe
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-250 group-hover:scale-110 motion-reduce:transition-none"
                />
              </span>
              <div className="branch-info min-w-0">
                <div className="transition-transform duration-250 group-hover:translate-x-[4px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                    Website
                  </p>
                  <a
                    href={CONTACT_COMMON_INFO.website.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-[14.5px] font-medium text-white [overflow-wrap:anywhere] transition-colors duration-200 hover:text-[#70B88A] focus:outline-none focus-visible:underline"
                  >
                    {CONTACT_COMMON_INFO.website.display}
                  </a>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>

      {/* Bottom Get Directions Button (synchronized with selected tab) */}
      <div className="mt-5 pt-1">
        <a
          href={activeBranch.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get Directions to ${activeBranch.tabLabel}`}
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-[8px] border border-[#70B88A]/45 px-4 py-2.5 text-[13.5px] font-semibold text-[#70B88A] transition-colors duration-300 hover:border-[#38834B] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70B88A] motion-reduce:transition-none"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full bg-[#38834B] transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
          />
          <span className="relative z-10">Get Directions</span>
          <ArrowUpRight
            size={16}
            strokeWidth={1.85}
            aria-hidden="true"
            className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
        </a>
      </div>
    </aside>
  );
};

export default BranchDetails;
