/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OnTrack from "./components/OnTrack";
import OffTrack from "./components/OffTrack";
import Helmets from "./components/Helmets";
import ShopCTA from "./components/ShopCTA";
import Footer from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-rb-red selection:text-white">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-rb-red z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        
        <div className="relative">
          {/* Section Divider */}
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black to-rb-dark" />
          <OnTrack />
        </div>

        <OffTrack />
        
        <Helmets />
        
        <ShopCTA />
      </main>

      <Footer />

      {/* Background Noise/Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[9999] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
