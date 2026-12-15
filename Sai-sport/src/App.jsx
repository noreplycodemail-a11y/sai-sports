import { useEffect, useLayoutEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import OurStory from "./pages/OurStory";
import Director from "./pages/Director";
import MissionVision from "./pages/MissionVision";
import Product from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import Contact from "./pages/Contact";
import Career from "./pages/Career";
import { getLenis, scrollToElementById, useLenis } from "./hooks/useLenis";
import Clients from "./pages/Clients";
import SummerCollectionPage from "./pages/SummerCollectionPage";
import WinterCollectionPage from "./pages/WinterCollectionPage";

gsap.registerPlugin(ScrollTrigger);

/**
 * Resets scroll synchronously before new route children run their layout effects
 * so ScrollTrigger instances initialize at top=0 rather than the prior page's scroll offset.
 */
const RouteScrollReset = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    let innerRafId = 0;
    const outerRafId = requestAnimationFrame(() => {
      innerRafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        if (hash) {
          scrollToElementById(hash.slice(1));
        }
      });
    });

    return () => {
      cancelAnimationFrame(outerRafId);
      if (innerRafId) cancelAnimationFrame(innerRafId);
    };
  }, [pathname, hash]);

  return null;
};

function App() {
  useLenis();
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <>
      <Navbar />
      <RouteScrollReset key={pathname} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Navigate to="/about/our-story" replace />} />
        <Route path="/about/our-story" element={<OurStory />} />
        <Route path="/about/directors-message" element={<Director />} />
        <Route path="/about/mission-vision" element={<MissionVision />} />
        <Route path="/products" element={<Product />} />
        <Route path="/products/summer" element={<SummerCollectionPage />} />
        <Route path="/products/winter" element={<WinterCollectionPage />} />
        <Route
          path="/products/:collection/:productCode"
          element={<ProductDetails />}
        />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/career" element={<Career />} />
        <Route path="/clients" element={<Clients />} />
      </Routes>

      {!isHomePage && <Footer />}
    </>
  );
}

export default App;
