import React from 'react';
import { motion } from 'framer-motion';

function Hero2() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#000000] py-24 px-6 md:py-40">
      <motion.div 
        className="mx-auto max-w-[1024px]"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Top Tagline */}
        <motion.div variants={fadeUp} className="mb-4 flex justify-center">
          <span className="rounded-full bg-[#1d1d1f] px-4 py-1.5 text-[12px] font-semibold tracking-wide text-[#f5f5f7] border border-[#424245]">
            New for Medicare Lanka
          </span>
        </motion.div>

        {/* Main Header */}
        <div className="text-center">
          <motion.h2 
            variants={fadeUp}
            className="text-[40px] md:text-[72px] font-semibold leading-tight tracking-tight text-white"
          >
            Medicine. <span className="text-[#86868b]">Meet Intelligence.</span>
          </motion.h2>
          
          <motion.p 
            variants={fadeUp}
            className="mx-auto mt-6 max-w-[700px] text-[19px] md:text-[24px] text-[#a1a1a6] leading-relaxed"
          >
            The most advanced medical ecosystem in Sri Lanka. 
            Designed to bring doctors and patients closer than ever.
          </motion.p>
        </div>

        {/* Feature "Chips" Grid */}
        <motion.div 
          variants={container}
          className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
        >
          {/* Feature 1 */}
          <motion.div variants={fadeUp} className="group relative rounded-3xl bg-[#161617] p-8 border border-[#424245]/30 hover:border-[#0071e3] transition-colors">
            <h3 className="text-xl font-semibold text-white">Island-wide Network</h3>
            <p className="mt-2 text-[#86868b]">Access verified specialists from Colombo to Jaffna instantly.</p>
            <div className="mt-8 h-1 w-1/4 bg-[#0071e3] transition-all group-hover:w-full" />
          </motion.div>

          {/* Feature 2 */}
          <motion.div variants={fadeUp} className="group relative rounded-3xl bg-[#161617] p-8 border border-[#424245]/30 hover:border-[#0071e3] transition-colors">
            <h3 className="text-xl font-semibold text-white">Smart Scheduling</h3>
            <p className="mt-2 text-[#86868b]">AI-driven appointment slots that respect your time and the doctor's.</p>
            <div className="mt-8 h-1 w-1/4 bg-[#0071e3] transition-all group-hover:w-full" />
          </motion.div>

          {/* Feature 3 */}
          <motion.div variants={fadeUp} className="group relative rounded-3xl bg-[#161617] p-8 border border-[#424245]/30 hover:border-[#0071e3] transition-colors">
            <h3 className="text-xl font-semibold text-white">Health Vault</h3>
            <p className="mt-2 text-[#86868b]">Secure, encrypted storage for your prescriptions and reports.</p>
            <div className="mt-8 h-1 w-1/4 bg-[#0071e3] transition-all group-hover:w-full" />
          </motion.div>
        </motion.div>

        {/* Bottom Call to Action */}
        <motion.div variants={fadeUp} className="mt-16 flex flex-col items-center gap-6">
          <div className="flex gap-8">
            <button className="text-[19px] font-medium text-[#2997ff] hover:underline">
              View the App <span className="text-xs ml-1">›</span>
            </button>
            <button className="text-[19px] font-medium text-[#2997ff] hover:underline">
              Join as a Doctor <span className="text-xs ml-1">›</span>
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Background Decorative Gradient (The "Apple Glow") */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#0071e3] opacity-20 blur-[120px] pointer-events-none" />
    </section>
  );
}

export default Hero2;