import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const CollectionTabs = ({
  id,
  tabs = [],
  activeId,
  onSelectTab,
  ariaLabel = "Summer collection categories",
}) => {
  const navRef = useRef(null);
  const buttonRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const syncIndicator = useCallback(() => {
    const activeBtn = buttonRefs.current[activeId];
    const container = navRef.current;
    if (!activeBtn || !container) return;

    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });

    if (container.scrollWidth > container.clientWidth) {
      const targetLeft =
        activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.offsetWidth / 2;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  }, [activeId]);

  const handleKeyDown = (event, currentIndex) => {
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    buttonRefs.current[nextTab.id]?.focus();
    onSelectTab?.(nextTab.id);
  };

  useLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator, tabs]);

  useEffect(() => {
    window.addEventListener("resize", syncIndicator);
    return () => window.removeEventListener("resize", syncIndicator);
  }, [syncIndicator]);

  if (!tabs.length) return null;

  return (
    <div
      id={id}
      className="sticky top-[85px] z-20 w-full border-b border-white/15 bg-[#142235]"
    >
      <div className="site-container">
        <div
          ref={navRef}
          role="tablist"
          aria-label={ariaLabel}
          className="relative flex items-center gap-6 overflow-x-auto py-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-8 lg:gap-10"
        >
          {tabs.map((tab, index) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                id={`${tab.id}-tab`}
                ref={(el) => {
                  buttonRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                aria-controls={`${tab.id}-panel`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectTab?.(tab.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-2 py-[18px] font-heading text-[15px] leading-6 font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:text-[#A7E9B5] sm:text-[15.5px] ${
                  isActive
                    ? "text-[#A7E9B5]"
                    : "text-[#E2E8F0] hover:text-[#A7E9B5]"
                }`}
              >
                {tab.number && (
                  <span
                    className={`pointer-events-none text-[11px] font-bold tracking-[0.08em] ${
                      isActive ? "text-[#A7E9B5]" : "text-[#E2E8F0]/75"
                    }`}
                  >
                    {tab.number}
                  </span>
                )}
                <span className="pointer-events-none">{tab.label}</span>
              </button>
            );
          })}

          {indicator.ready && (
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
              }}
              className="pointer-events-none absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#A7E9B5] transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CollectionTabs;
