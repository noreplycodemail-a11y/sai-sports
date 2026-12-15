import { useEffect } from "react";

import MissionVisionHero from "../components/missionVision/MissionVisionHero";
import PurposeSection from "../components/missionVision/PurposeSection";
import MissionSection from "../components/missionVision/MissionSection";
import VisionSection from "../components/missionVision/VisionSection";
import ManufacturingCapacity from "../components/missionVision/ManufacturingCapacity";
import TargetSectors from "../components/missionVision/TargetSectors";
import MissionVisionCTA from "../components/missionVision/MissionVisionCTA";
import { getLenis } from "../hooks/useLenis";

const MissionVision = () => {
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
      <MissionVisionHero />
      <PurposeSection />
      <MissionSection />
      <VisionSection />
      <ManufacturingCapacity />
      <TargetSectors />
      <MissionVisionCTA />
    </main>
  );
};

export default MissionVision;
