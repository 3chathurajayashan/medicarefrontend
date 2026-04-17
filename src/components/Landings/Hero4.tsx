import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import img2 from '../../assets/img2.jpg'

function Hero4() {
  const containerRef = useRef(null);
  
  // Track scroll progress within this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Animations linked to scroll
  const scale = useTransform(smoothProgress, [0, 0.5], [1, 0.8]);
  const opacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const textScale = useTransform(smoothProgress, [0, 0.4], [1, 1.2]);
  const borderRadius = useTransform(smoothProgress, [0, 0.5], [0, 40]);
  const imageY = useTransform(smoothProgress, [0, 1], ["0%", "-20%"]);

  return (
    <div ref={containerRef} className="relative h-[200vh] bg-[#000000]">
      {/* Sticky Container */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        
        {/* Background Content (The Image Reveal) */}
        <motion.div 
          style={{ scale, borderRadius }}
          className="relative aspect-video w-[90vw] overflow-hidden bg-[#1d1d1f] shadow-2xl"
        >
          <motion.img 
            src={img2}
            alt="Medicare System"
            style={{ y: imageY }}
            className="h-full w-full object-cover opacity-60"
          />
          
          {/* Glass Overlay UI Elements */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              style={{ opacity }}
              className="text-center px-6"
            >
              <motion.h2 
                style={{ scale: textScale }}
                className="text-5xl md:text-8xl font-bold tracking-tighter text-white"
              >
                The power of Health. <br />
                <span className="bg-gradient-to-r from-[#2997ff] to-[#0071e3] bg-clip-text text-transparent">
                  In your hands.
                </span>
              </motion.h2>
            </motion.div>
          </div>

          {/* Floating Action Cards (The "Wow" App UI) */}
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="absolute bottom-10 right-10 hidden md:block w-72 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-[#34c759]" />
                <div>
                    <p className="text-xs font-medium text-[#86868b]">Vitals Syncing</p>
                    <p className="text-sm font-bold text-white">98 bpm</p>
                </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
           style={{ opacity }}
           className="absolute bottom-10 flex flex-col items-center gap-2"
        >
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#86868b]">Scroll to reveal</p>
            <div className="h-10 w-[1px] bg-gradient-to-b from-[#86868b] to-transparent" />
        </motion.div>
      </div>

      {/* Second Stage: Detailed Features */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-[50vh] pb-40">
        <div className="grid gap-20">
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1">
                    <h3 className="text-4xl font-semibold text-white tracking-tight">Your medical history, <br/> encrypted forever.</h3>
                    <p className="mt-4 text-xl text-[#86868b] leading-relaxed">
                        Using advanced biometric security, Medicare Lanka ensures that your reports are only seen by you and your authorized doctors.
                    </p>
                </div>
                <div className="h-64 w-full md:w-80 rounded-3xl bg-gradient-to-br from-[#1d1d1f] to-black border border-white/10 shadow-inner" />
            </div>
        </div>
      </div>
    </div>
  );
}

export default Hero4;