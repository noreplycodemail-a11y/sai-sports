import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "./useGsapContext";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates the Blog hero breadcrumb and heading with a bottom-to-top masked reveal.
 */
export const useBlogHeroReveal = (heroRef) => {
  useGsapContext(heroRef, (heroEl) => {
    const breadcrumbEl = selectInScope(heroEl, ".blog-hero-breadcrumb");
    const titleEl = selectInScope(heroEl, ".blog-hero-title");

    const tl = gsap.timeline({ delay: 0.05 });

    if (breadcrumbEl.length) {
      tl.from(
        breadcrumbEl,
        {
          y: 10,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0
      );
    }

    if (titleEl.length) {
      tl.from(
        titleEl,
        {
          yPercent: 108,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.1
      );
    }
  }, {
    onReducedMotion: (heroEl) => {
      const targets = selectInScope(
        heroEl,
        ".blog-hero-breadcrumb, .blog-hero-title"
      );
      if (targets.length) gsap.set(targets, { clearProps: "all" });
    },
  });
};

/**
 * Reveals the centered collection section heading when entering the viewport.
 */
export const useBlogHeadingReveal = (sectionRef) => {
  useGsapContext(sectionRef, (sectionEl) => {
    const headingEl = selectInScope(sectionEl, ".blog-collection-heading");
    if (!headingEl.length) return;

    gsap.from(headingEl, {
      y: 22,
      opacity: 0,
      duration: 0.75,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 86%",
        once: true,
      },
    });
  }, {
    onReducedMotion: (sectionEl) => {
      const headingEl = selectInScope(sectionEl, ".blog-collection-heading");
      if (headingEl.length) gsap.set(headingEl, { clearProps: "all" });
    },
  });
};

/**
 * Performs a bottom-to-top staggered masked image reveal per independent blog row.
 */
export const useBlogRowReveal = (rowRef) => {
  useGsapContext(rowRef, (rowEl) => {
    const masks = selectInScope(rowEl, ".blog-card-mask");
    if (!masks.length) return;

    gsap.fromTo(
      masks,
      {
        clipPath: "inset(100% 0% 0% 0%)",
        opacity: 0.65,
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "clipPath,opacity",
        scrollTrigger: {
          trigger: rowEl,
          start: "top 86%",
          once: true,
        },
      }
    );
  }, {
    onReducedMotion: (rowEl) => {
      const masks = selectInScope(rowEl, ".blog-card-mask");
      if (masks.length) gsap.set(masks, { clearProps: "all" });
    },
  });
};

/**
 * Reveals the inset sage-green Blog CTA banner with bottom-to-top heading/description reveals,
 * staggered Explore Products button entrance, and smooth scale + opacity reveal on the circular arrow.
 */
export const useBlogCtaReveal = (ctaRef) => {
  useGsapContext(ctaRef, (ctaEl) => {
    const eyebrowEl = selectInScope(ctaEl, ".blog-details-cta-eyebrow");
    const headingEl = selectInScope(ctaEl, ".blog-details-cta-heading");
    const descEl = selectInScope(ctaEl, ".blog-details-cta-desc");
    const btnEl = selectInScope(ctaEl, ".blog-details-cta-btn");
    const arrowEl = selectInScope(ctaEl, ".blog-details-cta-arrow");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ctaEl,
        start: "top 88%",
        once: true,
      },
    });

    if (eyebrowEl.length) {
      tl.from(
        eyebrowEl,
        {
          y: 12,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0
      );
    }

    if (headingEl.length) {
      tl.from(
        headingEl,
        {
          yPercent: 108,
          duration: 0.78,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.05
      );
    }

    if (descEl.length) {
      tl.from(
        descEl,
        {
          y: 16,
          opacity: 0,
          duration: 0.62,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.15
      );
    }

    if (btnEl.length) {
      tl.from(
        btnEl,
        {
          y: 14,
          opacity: 0,
          duration: 0.58,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.25
      );
    }

    if (arrowEl.length) {
      tl.from(
        arrowEl,
        {
          scale: 0.86,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.2
      );
    }
  }, {
    onReducedMotion: (ctaEl) => {
      const targets = selectInScope(
        ctaEl,
        ".blog-details-cta-eyebrow, .blog-details-cta-heading, .blog-details-cta-desc, .blog-details-cta-btn, .blog-details-cta-arrow"
      );
      if (targets.length) gsap.set(targets, { clearProps: "all" });
    },
  });
};

/**
 * Orchestrates above-the-fold and ScrollTrigger editorial animations for BlogDetails pages.
 */
export const useBlogDetailsAnimations = (containerRef, articleId) => {
  useGsapContext(
    containerRef,
    (rootEl) => {
      const metaEl = selectInScope(rootEl, ".blog-detail-meta");
      const titleWords = selectInScope(rootEl, ".blog-detail-title-word");
      const coverWrap = selectInScope(rootEl, ".blog-detail-cover-wrap");
      const coverImg = selectInScope(rootEl, ".blog-detail-cover-img");
      const introItems = selectInScope(rootEl, ".blog-detail-intro");

      // Group words into visual lines using their vertical offset so multi-line titles
      // reveal line-by-line cleanly across all breakpoints.
      const lineGroups = [];
      let currentTop = null;
      let currentGroup = [];

      titleWords.forEach((wordEl) => {
        const wrapEl = wordEl.parentElement;
        const wordTop = wrapEl ? Math.round(wrapEl.offsetTop / 6) : 0;
        if (currentTop === null || Math.abs(wordTop - currentTop) <= 1) {
          currentGroup.push(wordEl);
          currentTop = wordTop;
        } else {
          if (currentGroup.length) lineGroups.push(currentGroup);
          currentGroup = [wordEl];
          currentTop = wordTop;
        }
      });
      if (currentGroup.length) lineGroups.push(currentGroup);

      const introTl = gsap.timeline({ delay: 0.04 });

      if (metaEl.length) {
        introTl.from(
          metaEl,
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0
        );
      }

      lineGroups.forEach((group, idx) => {
        introTl.from(
          group,
          {
            yPercent: 110,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.08 + idx * 0.1
        );
      });

      const afterTitleDelay = 0.22 + Math.max(0, lineGroups.length - 1) * 0.08;

      if (coverWrap.length) {
        introTl.fromTo(
          coverWrap,
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath",
          },
          afterTitleDelay
        );
      }

      if (coverImg.length) {
        introTl.fromTo(
          coverImg,
          { scale: 1.04 },
          {
            scale: 1,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "transform",
          },
          afterTitleDelay
        );
      }

      if (introItems.length) {
        introTl.from(
          introItems,
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          afterTitleDelay + 0.16
        );
      }

      // Row-based two-column editorial points & conclusion reveal (paired per visual row)
      const isTabletOrDesktop = window.matchMedia("(min-width: 768px)").matches;
      const pointItems = selectInScope(rootEl, ".blog-point-item");
      const colsPerRow = isTabletOrDesktop ? 2 : 1;

      for (let i = 0; i < pointItems.length; i += colsPerRow) {
        const rowEls = pointItems.slice(i, i + colsPerRow);
        const rowTl = gsap.timeline({
          scrollTrigger: {
            trigger: rowEls[0],
            start: "top 88%",
            once: true,
          },
        });

        rowEls.forEach((itemEl, colIdx) => {
          const offset = colIdx * 0.14;
          const dividerEl = selectInScope(itemEl, ".blog-point-divider");
          const numEl = selectInScope(itemEl, ".blog-point-num");
          const textEls = selectInScope(
            itemEl,
            ".blog-point-heading, .blog-point-body"
          );

          if (dividerEl.length) {
            rowTl.fromTo(
              dividerEl,
              { scaleX: 0 },
              {
                scaleX: 1,
                transformOrigin: "left center",
                duration: 0.6,
                ease: "power3.out",
                clearProps: "transform",
              },
              offset
            );
          }

          if (numEl.length) {
            rowTl.from(
              numEl,
              {
                yPercent: 110,
                duration: 0.68,
                ease: "power3.out",
                clearProps: "transform",
              },
              offset + 0.04
            );
          }

          if (textEls.length) {
            rowTl.from(
              textEls,
              {
                y: 12,
                opacity: 0,
                duration: 0.54,
                stagger: 0.06,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              offset + 0.1
            );
          }
        });
      }

      selectInScope(rootEl, ".blog-conclusion-block").forEach((blockEl) => {
        const lineEl = selectInScope(blockEl, ".blog-conclusion-line");
        const textEls = selectInScope(
          blockEl,
          ".blog-point-heading, .blog-point-body"
        );

        const conclTl = gsap.timeline({
          scrollTrigger: {
            trigger: blockEl,
            start: "top 88%",
            once: true,
          },
        });

        if (lineEl.length) {
          conclTl.fromTo(
            lineEl,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: "left center",
              duration: 0.62,
              ease: "power3.out",
              clearProps: "transform",
            },
            0
          );
        }

        if (textEls.length) {
          conclTl.from(
            textEls,
            {
              y: 16,
              opacity: 0,
              duration: 0.6,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.1
          );
        }
      });

      // Individual highlighted bullet box & check-item reveals
      selectInScope(rootEl, ".blog-highlight-box").forEach((boxEl) => {
        const subheadingEl = selectInScope(boxEl, ".blog-point-subheading");
        const itemEls = selectInScope(boxEl, ".blog-highlight-item");

        const highlightTl = gsap.timeline({
          scrollTrigger: {
            trigger: boxEl,
            start: "top 90%",
            once: true,
          },
        });

        if (subheadingEl.length) {
          highlightTl.from(
            subheadingEl,
            {
              y: 12,
              opacity: 0,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0
          );
        }

        if (itemEls.length) {
          highlightTl.from(
            itemEls,
            {
              y: 14,
              opacity: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            subheadingEl.length ? 0.08 : 0
          );
        }
      });

      // Related articles section reveal
      const moreSection = selectInScope(rootEl, ".more-articles-section");
      if (moreSection.length) {
        const moreHeader = selectInScope(moreSection[0], ".more-articles-header");
        const moreMasks = selectInScope(moreSection[0], ".more-article-mask");

        const moreTl = gsap.timeline({
          scrollTrigger: {
            trigger: moreSection[0],
            start: "top 86%",
            once: true,
          },
        });

        if (moreHeader.length) {
          moreTl.from(
            moreHeader,
            {
              y: 16,
              opacity: 0,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0
          );
        }

        if (moreMasks.length) {
          moreTl.fromTo(
            moreMasks,
            { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.65 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.78,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "clipPath,opacity",
            },
            0.12
          );
        }
      }
    },
    {
      deps: [articleId],
      onReducedMotion: (rootEl) => {
        const targets = selectInScope(
          rootEl,
          ".blog-detail-meta, .blog-detail-title-word, .blog-detail-cover-wrap, .blog-detail-cover-img, .blog-detail-intro, .blog-point-divider, .blog-point-num, .blog-point-heading, .blog-point-body, .blog-point-subheading, .blog-highlight-item, .blog-conclusion-line, .more-articles-header, .more-article-mask"
        );
        if (targets.length) gsap.set(targets, { clearProps: "all" });
      },
    }
  );
};
