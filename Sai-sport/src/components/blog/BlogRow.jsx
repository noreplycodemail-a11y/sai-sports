import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

import BlogCard from "./BlogCard";
import { useBlogRowReveal } from "../../hooks/useBlogAnimations";

const getMediaMode = () => {
  if (typeof window === "undefined") return "desktop";
  if (window.matchMedia("(min-width: 1024px)").matches) return "desktop";
  if (window.matchMedia("(min-width: 768px)").matches) return "tablet";
  return "mobile";
};

const ROW_METRICS = {
  desktop: {
    activeHeight: 400,
    inactiveHeight: 320,
    activeGrow: 40,
    inactiveGrow: 30,
  },
  tablet: {
    activeHeight: 320,
    inactiveHeight: 250,
    activeGrow: 40,
    inactiveGrow: 30,
  },
  mobile: {
    activeHeight: 270,
    inactiveHeight: 270,
    activeGrow: 0,
    inactiveGrow: 0,
  },
};

/**
 * Renders one independent 3-card row where the center card starts larger, clicking any card
 * smoothly transitions its width (40%) and image height (400px on desktop), and vertical image
 * centering stays locked even while description previews unfold below.
 */
const BlogRow = ({ posts, rowLabel }) => {
  const defaultActiveId = posts[1]?.id ?? posts[0]?.id ?? null;
  const [activeId, setActiveId] = useState(defaultActiveId);
  const [expandedId, setExpandedId] = useState(null);
  const [mediaMode, setMediaMode] = useState(getMediaMode);

  const rowRef = useRef(null);
  const cardRefs = useRef([]);
  const mediaBoxRefs = useRef([]);
  const hasMountedLayoutRef = useRef(false);
  const prevModeRef = useRef(mediaMode);

  useBlogRowReveal(rowRef);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const tabletQuery = window.matchMedia("(min-width: 768px)");

    const handleBreakpointChange = () => {
      setMediaMode(getMediaMode());
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);
    tabletQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      desktopQuery.removeEventListener("change", handleBreakpointChange);
      tabletQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  useLayoutEffect(() => {
    const rowEl = rowRef.current;
    if (!rowEl || posts.length === 0) return;

    const metrics = ROW_METRICS[mediaMode];
    const isStacked = mediaMode === "mobile";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isModeSwitch = prevModeRef.current !== mediaMode;
    prevModeRef.current = mediaMode;

    const instantUpdate =
      !hasMountedLayoutRef.current || prefersReducedMotion || isModeSwitch;
    hasMountedLayoutRef.current = true;

    const cardTargets = [];
    const mediaTargets = [];

    posts.forEach((post, idx) => {
      const cardEl = cardRefs.current[idx];
      const mediaBoxEl = mediaBoxRefs.current[idx];
      if (!cardEl || !mediaBoxEl) return;

      cardTargets.push(cardEl);
      mediaTargets.push(mediaBoxEl);

      const isActive = post.id === activeId;
      const targetHeight = isActive
        ? metrics.activeHeight
        : metrics.inactiveHeight;
      const sideOffset = isStacked
        ? 0
        : isActive
          ? 0
          : (metrics.activeHeight - metrics.inactiveHeight) / 2;

      gsap.killTweensOf(cardEl);
      gsap.killTweensOf(mediaBoxEl);

      if (instantUpdate) {
        if (isStacked) {
          gsap.set(cardEl, {
            clearProps: "flexGrow,flexShrink,flexBasis",
          });
          gsap.set(mediaBoxEl, {
            height: targetHeight,
            marginTop: 0,
          });
        } else {
          gsap.set(cardEl, {
            flexGrow: isActive ? metrics.activeGrow : metrics.inactiveGrow,
            flexShrink: 1,
            flexBasis: "0%",
          });
          gsap.set(mediaBoxEl, {
            height: targetHeight,
            marginTop: sideOffset,
          });
        }
        return;
      }

      if (!isStacked) {
        gsap.to(cardEl, {
          flexGrow: isActive ? metrics.activeGrow : metrics.inactiveGrow,
          flexShrink: 1,
          flexBasis: "0%",
          duration: 0.7,
          ease: "power3.inOut",
        });
      }

      gsap.to(mediaBoxEl, {
        height: targetHeight,
        marginTop: sideOffset,
        duration: 0.7,
        ease: "power3.inOut",
      });
    });

    return () => {
      gsap.killTweensOf(cardTargets);
      gsap.killTweensOf(mediaTargets);
    };
  }, [activeId, mediaMode, posts]);

  const handleToggleCard = (clickedId) => {
    if (clickedId !== activeId) {
      setActiveId(clickedId);
      setExpandedId(clickedId);
      return;
    }

    setExpandedId((prev) => (prev === clickedId ? null : clickedId));
  };

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label={rowLabel}
      className="flex flex-col gap-6 md:flex-row md:items-start md:gap-5 lg:gap-6"
    >
      {posts.map((post, idx) => (
        <BlogCard
          key={post.id}
          post={post}
          isActive={post.id === activeId}
          isExpanded={post.id === expandedId}
          onToggle={handleToggleCard}
          cardRef={(el) => {
            cardRefs.current[idx] = el;
          }}
          mediaBoxRef={(el) => {
            mediaBoxRefs.current[idx] = el;
          }}
        />
      ))}
    </div>
  );
};

export default BlogRow;
