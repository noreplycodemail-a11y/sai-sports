import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useSearchParams } from "react-router-dom";

import CollectionBanner from "../shared/CollectionBanner";
import CollectionTabs from "../shared/CollectionTabs";
import CollarTshirts from "./CollarTshirts";
import RoundNeckTshirts from "./RoundNeckTshirts";
import SportsTshirts from "./SportsTshirts";
import CottonShorts from "./CottonShorts";
import {
  SUMMER_BANNER_DATA,
  SUMMER_COLLECTION_TABS,
} from "../../../data/summerProducts";
import { scrollToElementById } from "../../../hooks/useLenis";
import { useGsapContext } from "../../../hooks/useGsapContext";

const STICKY_OFFSET = 148;
const CATEGORY_COMPONENTS = {
  "collar-tshirts": { Component: CollarTshirts, alternateBg: false },
  "round-neck-tshirts": { Component: RoundNeckTshirts, alternateBg: true },
  "sports-tshirts": { Component: SportsTshirts, alternateBg: false },
  "cotton-shorts": { Component: CottonShorts, alternateBg: true },
};

const SummerCollection = ({ id = "summer-collection" }) => {
  const [searchParams] = useSearchParams();
  const requestedTabId = searchParams.get("category");
  const [activeTabId, setActiveTabId] = useState(() =>
    SUMMER_COLLECTION_TABS.some((tab) => tab.id === requestedTabId)
      ? requestedTabId
      : SUMMER_COLLECTION_TABS[0]?.id || "collar-tshirts"
  );
  const previousTabIdRef = useRef(activeTabId);
  const categoryPanelRef = useRef(null);

  const handleSelectTab = useCallback((tabId) => {
    setActiveTabId(tabId);
  }, []);

  useGsapContext(categoryPanelRef, (rootEl) => {
    gsap.from(rootEl, {
      y: 12,
      opacity: 0,
      duration: 0.32,
      ease: "power2.out",
      clearProps: "transform,opacity",
    });
  });

  useEffect(() => {
    if (previousTabIdRef.current === activeTabId) return;
    previousTabIdRef.current = activeTabId;
    scrollToElementById(activeTabId, -STICKY_OFFSET);
  }, [activeTabId]);

  const { Component: ActiveCategory, alternateBg } =
    CATEGORY_COMPONENTS[activeTabId] || CATEGORY_COMPONENTS["collar-tshirts"];

  return (
    <section
      id={id}
      aria-label="Summer Collection Catalogue"
      className="relative w-full overflow-x-clip bg-white"
    >
      <CollectionBanner {...SUMMER_BANNER_DATA} />

      <CollectionTabs
        id={SUMMER_BANNER_DATA.ctaTargetId}
        tabs={SUMMER_COLLECTION_TABS}
        activeId={activeTabId}
        onSelectTab={handleSelectTab}
      />

      <div
        ref={categoryPanelRef}
        key={activeTabId}
        id={`${activeTabId}-panel`}
        role="tabpanel"
        aria-labelledby={`${activeTabId}-tab`}
        tabIndex={0}
      >
        <ActiveCategory alternateBg={alternateBg} />
      </div>
    </section>
  );
};

export default SummerCollection;
