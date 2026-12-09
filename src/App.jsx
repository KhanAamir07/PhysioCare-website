import { useLayoutEffect, useRef } from "react";
import {
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function RouteEffects() {
  const location = useLocation();
  const navigationType = useNavigationType();

  const scrollPositions = useRef({});

  useLayoutEffect(() => {
    const currentKey = location.key;

    if (navigationType === "POP") {
      const savedPosition = scrollPositions.current[currentKey];

      requestAnimationFrame(() => {
        window.scrollTo({
          top: savedPosition ?? 0,
          behavior: "instant",
        });
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }
    return () => {
      scrollPositions.current[currentKey] = window.scrollY;
    };
  }, [location.key, navigationType]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <RouteEffects />

      <Navbar />

      <main>
        <div key={location.key} className="page-transition">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>

      <Footer />

      <ScrollToTop />
    </>
  );
}
