import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import ContactBanner from "../components/contact/ContactBanner";
import ContactSection from "../components/contact/ContactSection";
import ContactMap from "../components/contact/ContactMap";
import { CONTACT_BRANCHES_DATA } from "../data/contactData";
import { getLenis } from "../hooks/useLenis";

const Contact = () => {
  const { hash } = useLocation();
  const branches = CONTACT_BRANCHES_DATA.branches;
  const [activeBranchId, setActiveBranchId] = useState(branches[0].id);

  const activeBranch =
    branches.find((branch) => branch.id === activeBranchId) || branches[0];

  useEffect(() => {
    if (hash !== "#directions") return;

    const timer = window.setTimeout(() => {
      const target = document.getElementById("directions");
      if (!target) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(target, {
          offset: -95,
          immediate: prefersReducedMotion,
        });
        return;
      }

      const top = target.getBoundingClientRect().top + window.scrollY - 95;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <main className="w-full overflow-x-clip bg-white">
      <ContactBanner />

      <ContactSection
        activeBranchId={activeBranchId}
        onSelectBranch={setActiveBranchId}
      />

      <ContactMap activeBranch={activeBranch} />
    </main>
  );
};

export default Contact;
