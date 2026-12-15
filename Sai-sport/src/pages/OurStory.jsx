import { useEffect } from "react";

import StoryHero from "../components/story/StoryHero";
import StoryIntro from "../components/story/StoryIntro";
import StoryTimeline from "../components/story/StoryTimeline";
import StoryClosing from "../components/story/StoryClosing";
import { getLenis } from "../hooks/useLenis";

const OurStory = () => {
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <main className="w-full bg-white">
      <StoryHero />
      <StoryIntro />
      <StoryTimeline />
      <StoryClosing />
    </main>
  );
};

export default OurStory;
