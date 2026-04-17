import React from 'react';
import { motion } from 'framer-motion';
import hr from '../../assets/hr.jpg'

function Hero5() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    })
  };

  return (
    <section className="bg-[#f5f5f7] py-24 px-6 overflow-hidden antialiased">
      <div className="mx-auto max-w-[1200px]">
        {/* 1. Section Header */}
        <div className="mb-20 text-center md:text-left">
          <motion.h2 
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-[48px] md:text-[72px] font-semibold tracking-tight leading-[1.07] text-[#1d1d1f]"
          >
            Medicine. Reimagined. <br />
            <span className="text-[#86868b]">By design.</span>
          </motion.h2>
          <motion.p 
             custom={2}
             variants={fadeUp}
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, amount: 0.5 }}
             className="mt-6 text-[21px] font-medium text-[#1d1d1f] max-w-xl md:mx-0"
          >
             Every critical health service, from AI insights to insurance claims, perfectly integrated.
          </motion.p>
        </div>

        {/* 2. The Medical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto">
          
          {/* AI Diagnostics - Large Image Background */}
          <motion.div 
            custom={3}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-8 relative overflow-hidden rounded-[28px] bg-white p-12 group shadow-sm hover:shadow-xl transition-all h-[450px] md:h-[500px]"
          >
            <div className="relative z-10 max-w-[320px]">
              <h3 className="text-[32px] font-semibold text-[#1d1d1f]">Smart Diagnostics</h3>
              <p className="mt-4 text-[17px] text-[#86868b] leading-relaxed">
                AI-assisted analysis detects subtle patterns in your records using neural imaging processing.
              </p>
            </div>
            {/* Visual: Neural Network / AI Image */}
            <img 
              src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-1000"
              alt="AI Neural"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
          </motion.div>

          {/* Privacy - Dark Image Background */}
          <motion.div 
            custom={4}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-4 rounded-[28px] bg-[#1d1d1f] p-12 text-white flex flex-col justify-between overflow-hidden relative h-[450px] md:h-[500px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
              alt="Encryption"
            />
            <div className="relative z-10">
              <h3 className="text-[28px] font-semibold tracking-tight">Privacy by default.</h3>
              <p className="mt-4 text-[#a1a1a6] text-[16px] leading-relaxed">
                Your keys, your data. End-to-end encryption for every prescription.
              </p>
            </div>
            <div className="relative z-10 self-end text-[12px] font-mono opacity-40">AES-256 BIT READY</div>
          </motion.div>

          {/* Vitals Sync - White Minimal */}
          <motion.div 
            custom={5}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="md:col-span-6 rounded-[28px] bg-white p-12 border border-[#d2d2d7] flex flex-col justify-between h-[450px] relative overflow-hidden"
          >
            <img 
              src= {hr}
              className="absolute top-1/2 right-0 w-1/2 h-1/2 object-contain opacity-40 translate-x-10"
              alt="Heart Rate UI"
            />
            <div className="relative z-10">
              <div className="h-2 w-16 bg-[#34c759] rounded-full mb-6" />
              <h3 className="text-[32px] font-semibold text-[#1d1d1f]">Vitals Sync</h3>
              <p className="mt-4 text-[17px] text-[#86868b] max-w-[280px]">
                Real-time tracking of heart rate, sleep, and blood oxygen levels.
              </p>
            </div>
          </motion.div>

          {/* Localized Care - High Contrast Sri Lanka */}
          <motion.div 
            custom={8}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="md:col-span-6 rounded-[28px] bg-[#1d1d1f] p-12 text-white flex flex-col justify-between h-[450px] relative overflow-hidden"
          >
             <img 
              src="https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=1000&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover opacity-40"
              alt="Healthcare professionals"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            <div className="relative z-10">
              <h3 className="text-[28px] font-semibold tracking-tight">Sri Lanka Ready.</h3>
              <p className="mt-4 text-[#a1a1a6] text-[16px] leading-relaxed max-w-[300px]">
                Direct integration with Suwa Seriya 1990 and island-wide emergency networks.
              </p>
            </div>
            <div className="relative z-10 text-[17px] font-semibold text-[#ff3b30]">Emergency Response Active</div>
          </motion.div>

          {/* Family Hub - Large Visual Reveal */}
          <motion.div 
            custom={9}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="md:col-span-12 rounded-[28px] bg-white p-12 border border-[#d2d2d7] flex flex-col md:flex-row gap-12 items-center h-auto md:h-[450px] overflow-hidden group"
          >
            <div className="flex-1 text-center md:text-left z-10">
                <h3 className="text-[36px] md:text-[48px] font-semibold tracking-tight text-[#1d1d1f] leading-tight">Family Health Vault.</h3>
                <p className="mt-6 text-[19px] text-[#86868b] leading-relaxed max-w-xl">
                  One account. Every family member. Manage pediatric records and elderly care with a single swipe.
                </p>
            </div>
            <div className="relative w-full md:w-[450px] h-64 md:h-full rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=1000&auto=format&fit=crop" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  alt="Family care"
                />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero5;