import { useEffect } from "react";

import DirectorHero from "../components/director/DirectorHero";
import DirectorIntroduction from "../components/director/DirectorIntroduction";
import DirectorMessage from "../components/director/DirectorMessage";
import DirectorStats from "../components/director/DirectorStats";
import DirectorClosing from "../components/director/DirectorClosing";
import { getLenis } from "../hooks/useLenis";

const Director = () => {
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <main className="w-full overflow-x-clip bg-white">
      <DirectorHero />
      <DirectorIntroduction />
      <DirectorMessage />
      <DirectorStats />
      <DirectorClosing />
    </main>
  );
};

export default Director;
