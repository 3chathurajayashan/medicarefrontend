import React from 'react';
import { motion } from 'framer-motion';

function Hero1() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="min-h-[90vh] bg-black text-white flex flex-col items-center justify-center font-sans overflow-hidden">
      <motion.div
        className="text-center px-6 md:px-12 flex flex-col gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          className="text-lg md:text-xl font-semibold text-[#86868b] tracking-tight"
          variants={itemVariants}
        >
          Medicare Lanka
        </motion.p>

        <motion.h1
          className="text-5xl md:text-8xl font-semibold leading-[1.1] tracking-tighter bg-gradient-to-b from-white to-[#86868b] bg-clip-text text-transparent"
          variants={itemVariants}
        >
          Your health. <br className="hidden md:block" />
          Reimagined.
        </motion.h1>

        <motion.p
          className="mt-4 text-lg md:text-2xl text-[#86868b] max-w-2xl mx-auto font-medium"
          variants={itemVariants}
        >
          Book appointments with verified doctors instantly.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-8 flex justify-center gap-6">
           <button className="rounded-full bg-[#0071e3] px-6 py-3 text-white font-medium hover:bg-[#0077ed] transition-colors">
             Get Started
           </button>
           <button className="text-[#2997ff] hover:underline flex items-center text-lg">
             Learn more <span className="ml-1">›</span>
           </button>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Hero1;