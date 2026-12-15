import { useRef } from "react";

import Hero from "../components/home/Hero";
import AboutSection from "../components/home/AboutSection";
import Achievements from "../components/home/Achievements";
import ClientsSection from "../components/home/ClientsSection";
import ManufacturingSection from "../components/home/ManufacturingSection";
import Footer from "../components/layout/Footer";
import { useSectionStack } from "../hooks/useSectionStack";
import ProductCollection from "../components/home/ProductCollection";
import ProductIntro from "../components/home/ProductIntro";
import WhyChooseUs from "../components/home/WhyChooseUs";
import EsteemedClients from "../components/home/EsteemedClients";
import ProjectCTA from "../components/home/ProjectCTA";

const Home = () => {
  const homeRef = useRef(null);
  const curtainRef = useRef(null);

  useSectionStack({
    scopeRef: homeRef,
    curtainRef,
    pinSelector: "#overview",
  });

  return (
    <div ref={homeRef}>
      <main>
        <Hero />
        <AboutSection />

        {/* Single continuous curtain wrapper sliding over pinned About section */}
        <div ref={curtainRef} className="relative z-20 bg-white">
          <Achievements />
          <ClientsSection />
          <ManufacturingSection />
          <ProductIntro />
          <ProductCollection />
          <WhyChooseUs />
          <EsteemedClients />
          <ProjectCTA/>
          <Footer />
        </div>
      </main>
    </div>
  );
};

export default Home;
