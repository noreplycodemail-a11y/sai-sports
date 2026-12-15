import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

import { navigation } from "../../data/navigation";

const INITIAL_NAV_STYLE = {
  backgroundColor: "#FFFFFF",
  backdropFilter: "none",
  WebkitBackdropFilter: "none",
};

const SCROLLED_NAV_STYLE = {
  backgroundColor: "rgba(255, 255, 255, 0.60)",
  backdropFilter: "blur(16px) saturate(150%)",
  WebkitBackdropFilter: "blur(16px) saturate(150%)",
};

const MOBILE_DRAWER_GLASS_STYLE = {
  backgroundColor: "rgba(255, 255, 255, 0.88)",
  backdropFilter: "blur(16px) saturate(150%)",
  WebkitBackdropFilter: "blur(16px) saturate(150%)",
};

const isDropdownItemActive = (item, pathname) =>
  Boolean(
    item.children?.some(
      (child) =>
        pathname === child.path || pathname.startsWith(`${child.path}/`)
    )
  );

const Navbar = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 30 : false
  );
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const uid = useId();
  const patternId = `about-pattern-${uid}`;
  const desktopDropdownId = `about-dropdown-${uid}`;
  const mobileAccordionId = `about-mobile-accordion-${uid}`;

  const dropdownRef = useRef(null);
  const aboutToggleBtnRef = useRef(null);
  const dropdownLinksRef = useRef([]);
  const mobileDrawerRef = useRef(null);
  const mobileMenuBtnRef = useRef(null);
  const hoverCloseTimerRef = useRef(null);
  const lastHoverOpenAtRef = useRef(0);

  const clearHoverClose = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const closeAllMenus = useCallback(() => {
    clearHoverClose();
    setAboutOpen(false);
    setMobileMenu(false);
    setMobileAboutOpen(false);
  }, [clearHoverClose]);

  const openAboutMenu = useCallback(() => {
    clearHoverClose();
    setAboutOpen(true);
  }, [clearHoverClose]);

  const handleAboutMouseEnter = useCallback(() => {
    clearHoverClose();
    if (!aboutOpen) {
      lastHoverOpenAtRef.current = Date.now();
    }
    setAboutOpen(true);
  }, [aboutOpen, clearHoverClose]);

  const handleAboutTriggerClick = useCallback(() => {
    clearHoverClose();
    if (aboutOpen && Date.now() - lastHoverOpenAtRef.current < 350) {
      return;
    }
    setAboutOpen((prev) => !prev);
  }, [aboutOpen, clearHoverClose]);

  const scheduleCloseAboutMenu = useCallback(() => {
    clearHoverClose();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setAboutOpen(false);
      hoverCloseTimerRef.current = null;
    }, 110);
  }, [clearHoverClose]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 30;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      const activeEl = document.activeElement;
      const focusInsideDropdown = Boolean(
        dropdownRef.current &&
          activeEl &&
          dropdownRef.current.contains(activeEl)
      );
      const focusInsideMobile = Boolean(
        mobileDrawerRef.current &&
          activeEl &&
          mobileDrawerRef.current.contains(activeEl)
      );

      clearHoverClose();
      setAboutOpen(false);
      setMobileMenu(false);
      setMobileAboutOpen(false);

      if (focusInsideDropdown) {
        aboutToggleBtnRef.current?.focus();
      } else if (focusInsideMobile) {
        mobileMenuBtnRef.current?.focus();
      }
    };

    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        clearHoverClose();
        setAboutOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
      clearHoverClose();
    };
  }, [clearHoverClose]);

  const focusFirstDropdownLink = () => {
    openAboutMenu();
    requestAnimationFrame(() => {
      dropdownLinksRef.current[0]?.focus();
    });
  };

  const handleDropdownKeyDown = (event, itemIndex) => {
    const links = dropdownLinksRef.current.filter(Boolean);
    if (links.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      links[(itemIndex + 1) % links.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      links[(itemIndex - 1 + links.length) % links.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      links[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  return (
    <header
      style={isScrolled ? SCROLLED_NAV_STYLE : INITIAL_NAV_STYLE}
      className={`fixed z-50 transition-[background-color,backdrop-filter,-webkit-backdrop-filter] duration-400 ease-out motion-reduce:transition-none ${isHome ? "top-3 sm:top-5 left-3 right-3 sm:left-6 sm:right-6 rounded-2xl shadow-lg shadow-black/5" : "top-0 left-0 right-0 w-full"}`}
    >
      <div className={`w-full px-5 sm:px-8 flex items-center justify-between gap-6 bg-transparent ${isHome ? "h-[68px] lg:h-[78px] lg:px-10" : "h-[85px] lg:px-16"}`}>
        {/* Left Brand Logo */}
        <Link
          to="/"
          onClick={closeAllMenus}
          className="shrink-0 flex items-center"
        >
          <img
            src="/images/sai-logo.png"
            alt="Sai Sports India"
            className="w-[155px] lg:w-[184px] xl:w-[196px] h-auto object-contain"
          />
        </Link>

        {/* Right Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className={`hidden lg:flex items-center gap-5 xl:gap-[38px] h-full bg-transparent ${isHome ? "lg:mr-2 xl:mr-6" : ""}`}
        >
          {navigation.map((item) => {
            const hasDropdown = Boolean(item.children?.length);

            if (hasDropdown) {
              const isDropdownActive = isDropdownItemActive(item, pathname);

              return (
                <div
                  key={item.name}
                  ref={dropdownRef}
                  className="relative h-full flex items-center"
                  onMouseEnter={handleAboutMouseEnter}
                  onMouseLeave={scheduleCloseAboutMenu}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      clearHoverClose();
                      setAboutOpen(false);
                    }
                  }}
                >
                  <button
                    ref={aboutToggleBtnRef}
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={aboutOpen}
                    aria-controls={desktopDropdownId}
                    onClick={handleAboutTriggerClick}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown") {
                        event.preventDefault();
                        focusFirstDropdownLink();
                      }
                    }}
                    className={`relative group inline-flex items-center gap-1.5 py-2 text-[15px] xl:text-[16px] font-medium whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2 rounded-[2px] ${
                      isDropdownActive || aboutOpen
                        ? "text-[#38834B]"
                        : "text-[#102638] hover:text-[#38834B]"
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ease-out motion-reduce:transition-none ${
                        aboutOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#38834B] origin-left transition-transform duration-300 motion-reduce:transition-none ${
                        isDropdownActive || aboutOpen
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>

                  {/* Floating Split-Panel Dropdown (outer hover bridge prevents flicker) */}
                  <div
                    id={desktopDropdownId}
                    aria-hidden={!aboutOpen}
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[min(600px,calc(100vw-2rem))] z-50 ${
                      aboutOpen ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    <div
                      className={`overflow-hidden rounded-[6px] bg-white shadow-[0_16px_38px_-12px_rgba(16,38,56,0.16),0_4px_12px_-4px_rgba(16,38,56,0.06)] ring-1 ring-[#102638]/[0.08] transition-[opacity,transform,visibility] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:transform-none ${
                        aboutOpen
                          ? "visible opacity-100 translate-y-0"
                          : "invisible opacity-0 -translate-y-2"
                      }`}
                    >
                      {/* Thin Green Top Accent Line */}
                      <div
                        aria-hidden="true"
                        className="h-[2.5px] w-full bg-[#38834B]"
                      />

                      <div className="grid grid-cols-[38%_62%]">
                        {/* Left Panel (38%): Editorial Brand Context */}
                        <div className="relative overflow-hidden bg-[#F0F4F0] px-7 py-7 flex flex-col justify-center border-r border-[#102638]/[0.07]">
                          {/* Subtle Sportswear-Inspired Diagonal Line Pattern */}
                          <svg
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 h-full w-full text-[#38834B]"
                          >
                            <defs>
                              <pattern
                                id={patternId}
                                width="12"
                                height="12"
                                patternUnits="userSpaceOnUse"
                                patternTransform="rotate(-45)"
                              >
                                <line
                                  x1="0"
                                  y1="0"
                                  x2="0"
                                  y2="12"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                  strokeOpacity="0.065"
                                />
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill={`url(#${patternId})`}
                            />
                          </svg>

                          <div className="relative z-10">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38834B]">
                              {item.panelMeta?.eyebrow}
                            </p>
                            <h3 className="mt-2.5 font-subheading text-[23px] xl:text-[24px] font-bold leading-[1.2] tracking-[-0.015em] text-[#102638]">
                              {item.panelMeta?.heading}
                            </h3>
                            <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4A5A6A]">
                              {item.panelMeta?.description}
                            </p>
                          </div>
                        </div>

                        {/* Right Panel (62%): Numbered Navigation Links */}
                        <div className="bg-white divide-y divide-[#102638]/[0.07]">
                          {item.children.map((child, childIdx) => (
                            <NavLink
                              key={child.path}
                              ref={(el) => {
                                dropdownLinksRef.current[childIdx] = el;
                              }}
                              to={child.path}
                              tabIndex={aboutOpen ? 0 : -1}
                              onClick={closeAllMenus}
                              onKeyDown={(event) =>
                                handleDropdownKeyDown(event, childIdx)
                              }
                              className={({ isActive }) =>
                                `group/item block px-6 py-4.5 transition-colors duration-200 focus:outline-none motion-reduce:transition-none ${
                                  isActive
                                    ? "bg-[#F3F8F4]"
                                    : "bg-white hover:bg-[#F3F8F4] focus-visible:bg-[#F3F8F4]"
                                }`
                              }
                            >
                              {({ isActive }) => (
                                <div
                                  style={{
                                    transitionDelay: aboutOpen
                                      ? `${55 + childIdx * 45}ms`
                                      : "0ms",
                                  }}
                                  className={`flex items-center justify-between gap-3.5 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:transform-none ${
                                    aboutOpen
                                      ? "opacity-100 translate-y-0"
                                      : "opacity-0 translate-y-1.5"
                                  }`}
                                >
                                  <div className="flex items-start gap-3.5 min-w-0 transition-transform duration-200 ease-out group-hover/item:translate-x-1 group-focus-visible/item:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none">
                                    <span className="mt-[3px] shrink-0 text-[12px] font-semibold tracking-[0.06em] text-[#38834B] tabular-nums">
                                      {child.number}
                                    </span>
                                    <div className="min-w-0">
                                      <div
                                        className={`text-[16px] font-semibold leading-[1.3] transition-colors duration-200 ${
                                          isActive
                                            ? "text-[#38834B]"
                                            : "text-[#102638] group-hover/item:text-[#38834B] group-focus-visible/item:text-[#38834B]"
                                        }`}
                                      >
                                        {child.name}
                                      </div>
                                      <p className="mt-1 text-[14px] leading-[1.45] text-[#60656B]">
                                        {child.description}
                                      </p>
                                    </div>
                                  </div>

                                  <ArrowUpRight
                                    size={16}
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                    className={`shrink-0 transition-all duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                                      isActive
                                        ? "text-[#38834B]"
                                        : "text-[#102638]/40 group-hover/item:text-[#38834B] group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-focus-visible/item:text-[#38834B] group-focus-visible/item:translate-x-0.5 group-focus-visible/item:-translate-y-0.5"
                                    }`}
                                  />
                                </div>
                              )}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={closeAllMenus}
                className={({ isActive }) =>
                  `relative group py-2 text-[15px] xl:text-[16px] font-medium whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2 rounded-[2px] ${
                    isActive
                      ? "text-[#38834B]"
                      : "text-[#102638] hover:text-[#38834B]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#38834B] origin-left transition-transform duration-300 motion-reduce:transition-none ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          ref={mobileMenuBtnRef}
          type="button"
          aria-label={mobileMenu ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenu}
          onClick={() => {
            setMobileMenu((prev) => {
              const next = !prev;
              if (!next) setMobileAboutOpen(false);
              return next;
            });
          }}
          className="lg:hidden p-2 -mr-2 text-[#102638] hover:text-[#38834B] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
        >
          {mobileMenu ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        ref={mobileDrawerRef}
        aria-hidden={!mobileMenu}
        style={MOBILE_DRAWER_GLASS_STYLE}
        className={`lg:hidden rounded-b-2xl overflow-hidden transition-[max-height,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
          mobileMenu
            ? "visible max-h-[calc(100svh-110px)] opacity-100"
            : "invisible max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="px-5 sm:px-8 py-4 max-h-[calc(100svh-110px)] overflow-y-auto overflow-x-hidden"
        >
          {navigation.map((item) => {
            const hasDropdown = Boolean(item.children?.length);
            const isDropdownActive = isDropdownItemActive(item, pathname);

            return (
              <div
                key={item.name}
                className="border-b border-[#10243B]/10 last:border-b-0"
              >
                {hasDropdown ? (
                  <button
                    type="button"
                    tabIndex={mobileMenu ? 0 : -1}
                    aria-expanded={mobileAboutOpen}
                    aria-controls={mobileAccordionId}
                    onClick={() => setMobileAboutOpen((prev) => !prev)}
                    className={`w-full flex items-center justify-between py-3.5 text-left text-[15px] font-semibold transition-colors duration-200 focus:outline-none focus-visible:text-[#38834B] ${
                      isDropdownActive || mobileAboutOpen
                        ? "text-[#38834B]"
                        : "text-[#102638] hover:text-[#38834B]"
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ease-out motion-reduce:transition-none ${
                        mobileAboutOpen ? "rotate-180 text-[#38834B]" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <div className="py-3.5">
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      tabIndex={mobileMenu ? 0 : -1}
                      onClick={closeAllMenus}
                      className={({ isActive }) =>
                        `block text-[15px] font-semibold transition-colors duration-200 focus:outline-none focus-visible:text-[#38834B] ${
                          isActive
                            ? "text-[#38834B]"
                            : "text-[#102638] hover:text-[#38834B]"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  </div>
                )}

                {hasDropdown && (
                  <div
                    id={mobileAccordionId}
                    aria-hidden={!mobileAboutOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none ${
                      mobileAboutOpen
                        ? "grid-rows-[1fr] opacity-100 pb-3.5"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pl-3.5 border-l-2 border-[#38834B] divide-y divide-[#102638]/[0.07]">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            tabIndex={
                              mobileMenu && mobileAboutOpen ? 0 : -1
                            }
                            onClick={closeAllMenus}
                            className={({ isActive }) =>
                              `group/mobile flex items-center justify-between gap-3 py-2.5 px-3 transition-colors duration-150 focus:outline-none ${
                                isActive
                                  ? "bg-[#F3F8F4]"
                                  : "hover:bg-[#F3F8F4] focus-visible:bg-[#F3F8F4]"
                              }`
                            }
                          >
                            {({ isActive }) => (
                              <>
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <span className="mt-[2px] shrink-0 text-[11px] font-semibold tracking-[0.06em] text-[#38834B] tabular-nums">
                                    {child.number}
                                  </span>
                                  <div className="min-w-0">
                                    <div
                                      className={`text-[14px] font-semibold leading-[1.3] ${
                                        isActive
                                          ? "text-[#38834B]"
                                          : "text-[#102638] group-hover/mobile:text-[#38834B]"
                                      }`}
                                    >
                                      {child.name}
                                    </div>
                                    <p className="mt-0.5 text-[12px] leading-[1.4] text-[#60656B]">
                                      {child.description}
                                    </p>
                                  </div>
                                </div>
                                <ArrowUpRight
                                  size={14}
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                  className={`shrink-0 transition-transform duration-150 ${
                                    isActive
                                      ? "text-[#38834B]"
                                      : "text-[#102638]/40 group-hover/mobile:text-[#38834B] group-hover/mobile:translate-x-0.5 group-hover/mobile:-translate-y-0.5"
                                  }`}
                                />
                              </>
                            )}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
