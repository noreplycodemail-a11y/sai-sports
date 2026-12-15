import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "./useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const SHAPE_SELECTOR =
  "path, circle, ellipse, rect, line, polygon, polyline";

const getSafePathLength = (el) => {
  if (typeof el?.getTotalLength === "function") {
    try {
      const length = el.getTotalLength();
      if (Number.isFinite(length) && length > 0) {
        return Math.ceil(length) + 2;
      }
    } catch {
      return 180;
    }
  }
  return 180;
};

const collectGroupShapes = (svgEl, groupSelectors) => {
  const selector = groupSelectors
    .map((group) => `${group} ${SHAPE_SELECTOR}`)
    .join(", ");
  return selectInScope(svgEl, selector);
};

/**
 * Orchestrates sequential SVG stroke drawing, gradual color fills,
 * and subtle continuous sewing motion on the custom tailor illustration.
 */
export const useTailorAnimation = (svgRef) => {
  useGsapContext(
    svgRef,
    (svgEl) => {
      const personShapes = collectGroupShapes(svgEl, [
        "#tailor-face-hair",
        "#tailor-body-clothing",
        "#tailor-hands-arms",
      ]);
      const machineShapes = collectGroupShapes(svgEl, [
        "#sewing-machine",
        "#sewing-wheel",
        "#sewing-needle-group",
        "#sewing-thread",
      ]);
      const setupShapes = collectGroupShapes(svgEl, [
        "#furniture-table-chair",
        "#lamp-accessories",
      ]);
      const fabricShapes = collectGroupShapes(svgEl, [
        "#draped-fabric",
        "#ground-base",
      ]);

      const allShapes = [
        ...personShapes,
        ...machineShapes,
        ...setupShapes,
        ...fabricShapes,
      ];

      if (!allShapes.length) return;

      const splitDrawTargets = (shapes) => {
        const drawable = [];
        const dashed = [];
        shapes.forEach((shape) => {
          if (shape.hasAttribute("stroke-dasharray")) {
            dashed.push(shape);
          } else {
            drawable.push(shape);
          }
        });
        return { drawable, dashed };
      };

      const personTargets = splitDrawTargets(personShapes);
      const machineTargets = splitDrawTargets(machineShapes);
      const setupTargets = splitDrawTargets(setupShapes);
      const fabricTargets = splitDrawTargets(fabricShapes);

      const allDrawable = [
        ...personTargets.drawable,
        ...machineTargets.drawable,
        ...setupTargets.drawable,
        ...fabricTargets.drawable,
      ];
      const allDashed = [
        ...personTargets.dashed,
        ...machineTargets.dashed,
        ...setupTargets.dashed,
        ...fabricTargets.dashed,
      ];

      const filledPersonShapes = personShapes.filter((el) => {
        const fill = el.getAttribute("fill");
        return fill && fill !== "none";
      });
      const filledRemainingShapes = [
        ...machineShapes,
        ...setupShapes,
        ...fabricShapes,
      ].filter((el) => {
        const fill = el.getAttribute("fill");
        return fill && fill !== "none";
      });

      allDrawable.forEach((shape) => {
        const length = getSafePathLength(shape);
        gsap.set(shape, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      if (allDashed.length) {
        gsap.set(allDashed, { opacity: 0 });
      }

      const allFilled = [...filledPersonShapes, ...filledRemainingShapes];
      if (allFilled.length) {
        gsap.set(allFilled, { fillOpacity: 0 });
      }

      const needleGroup = selectInScope(svgEl, "#sewing-needle-group");
      const wheelGroup = selectInScope(svgEl, "#sewing-wheel");
      const threadGroup = selectInScope(svgEl, "#sewing-thread");

      // Instantiate subtle idle sewing motion within the GSAP context so ctx.revert() always cleans it up
      const needleLoop = needleGroup.length
        ? gsap.to(needleGroup, {
            y: -3.2,
            duration: 0.44,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            paused: true,
          })
        : null;

      const wheelLoop = wheelGroup.length
        ? gsap.to(wheelGroup, {
            rotation: 360,
            svgOrigin: "478 178",
            duration: 5.5,
            repeat: -1,
            ease: "none",
            paused: true,
          })
        : null;

      const threadLoop = threadGroup.length
        ? gsap.to(threadGroup, {
            y: 1.2,
            duration: 0.88,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            paused: true,
          })
        : null;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svgEl,
          start: "top 90%",
          once: true,
        },
        onComplete: () => {
          needleLoop?.play();
          wheelLoop?.play();
          threadLoop?.play();
        },
      });

      // Stage 1: Draw tailor outline (face, hair, body, hands)
      if (personTargets.drawable.length) {
        tl.to(
          personTargets.drawable,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.032,
            ease: "power2.inOut",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          0
        );
      }

      // Stage 2: Gradually fill tailor face, hair, body & hands
      if (filledPersonShapes.length) {
        tl.to(
          filledPersonShapes,
          {
            fillOpacity: 1,
            duration: 0.65,
            stagger: 0.025,
            ease: "power2.out",
          },
          0.62
        );
      }

      // Stage 3: Draw sewing machine outline, wheel, needle & thread
      if (machineTargets.drawable.length) {
        tl.to(
          machineTargets.drawable,
          {
            strokeDashoffset: 0,
            duration: 0.95,
            stagger: 0.028,
            ease: "power2.inOut",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          0.75
        );
      }

      // Stage 4: Reveal table, chair, and lamp outlines
      if (setupTargets.drawable.length) {
        tl.to(
          setupTargets.drawable,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.024,
            ease: "power2.inOut",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          1.35
        );
      }

      // Stage 5: Reveal draped fabric, stitches, and baseline
      if (fabricTargets.drawable.length) {
        tl.to(
          fabricTargets.drawable,
          {
            strokeDashoffset: 0,
            duration: 0.72,
            stagger: 0.04,
            ease: "power2.out",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          1.98
        );
      }

      if (allDashed.length) {
        tl.to(
          allDashed,
          {
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
          },
          2.4
        );
      }

      // Stage 6: Smoothly fill sewing machine, furniture, lamp & fabric colors
      if (filledRemainingShapes.length) {
        tl.to(
          filledRemainingShapes,
          {
            fillOpacity: 1,
            duration: 0.85,
            stagger: 0.018,
            ease: "power2.out",
            clearProps: "fillOpacity",
          },
          2.42
        );
      }

      if (filledPersonShapes.length) {
        tl.set(filledPersonShapes, { clearProps: "fillOpacity" }, ">");
      }
    },
    {
      onReducedMotion: (svgEl) => {
        const shapes = selectInScope(svgEl, SHAPE_SELECTOR);
        if (shapes.length) {
          gsap.set(shapes, {
            clearProps: "strokeDasharray,strokeDashoffset,fillOpacity,opacity",
          });
        }
      },
    }
  );
};

export default useTailorAnimation;
