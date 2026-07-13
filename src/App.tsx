/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import BlogPost from "./pages/BlogPost";
import SpiritualNourishment from "./pages/SpiritualNourishment";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ScrollToTop from "./components/ScrollToTop";
import Seo from "./components/Seo";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/spiritual-nourishment" element={<SpiritualNourishment />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Seo />
      <ScrollToTop />
      <div className="relative bg-black min-h-screen text-white font-sans selection:bg-amber-500/30 selection:text-amber-500 overflow-x-hidden">
        <Navbar />
        
        <AnimatedRoutes />

        <Footer />
      </div>
    </BrowserRouter>
  );
}
