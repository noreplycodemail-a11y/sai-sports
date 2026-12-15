import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useSearchParams } from "react-router-dom";

import CollectionBanner from "../shared/CollectionBanner";
import CollectionTabs from "../shared/CollectionTabs";
import Tracksuits from "./Tracksuits";
import Hoodies from "./Hoodies";
import Jackets from "./Jackets";
import {
  WINTER_BANNER_DATA,
  WINTER_COLLECTION_TABS,
} from "../../../data/winterProducts";
import { scrollToElementById } from "../../../hooks/useLenis";
import { useGsapContext } from "../../../hooks/useGsapContext";

const STICKY_OFFSET = 148;
const CATEGORY_COMPONENTS = {
  "winter-tracksuits": { Component: Tracksuits, alternateBg: false },
  "winter-hoodies": { Component: Hoodies, alternateBg: true },
  "winter-jackets": { Component: Jackets, alternateBg: false },
};

const WinterCollection = ({ id = "winter-collection" }) => {
  const [searchParams] = useSearchParams();
  const requestedTabId = searchParams.get("category");
  const [activeTabId, setActiveTabId] = useState(() =>
    WINTER_COLLECTION_TABS.some((tab) => tab.id === requestedTabId)
      ? requestedTabId
      : WINTER_COLLECTION_TABS[0]?.id || "winter-tracksuits"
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
    CATEGORY_COMPONENTS[activeTabId] || CATEGORY_COMPONENTS["winter-tracksuits"];

  return (
    <section
      id={id}
      aria-label="Winter Collection Catalogue"
      className="relative w-full overflow-x-clip bg-white"
    >
      <CollectionBanner
        {...WINTER_BANNER_DATA}
        backgroundColor="#DFE6ED"
      />

      <CollectionTabs
        id={WINTER_BANNER_DATA.ctaTargetId}
        tabs={WINTER_COLLECTION_TABS}
        activeId={activeTabId}
        onSelectTab={handleSelectTab}
        ariaLabel="Winter collection categories"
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

export default WinterCollection;