import Hero from "../components/Hero";
import About from "../components/About";
import Features from "../components/Features";
import Gallery from "../components/Gallery";
import Blog from "../components/Blog";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import { motion, useScroll, useSpring } from "motion/react";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-amber-500 origin-left z-[100]"
        style={{ scaleX }}
      />
      
      <main>
        <Hero />
        
        <About />

        <div className="relative">
          {/* Subtle background text */}
          <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.02] select-none">
            <h2 className="text-[20vw] font-display font-black whitespace-nowrap -translate-x-20">
              FAITH • HOPE • LOVE • FAMILY • CHURCH
            </h2>
          </div>
          
          <Features />
        </div>

        <Gallery />

        <Blog />

        <Testimonials />
        
        <Contact />
      </main>
    </motion.div>
  );
}
