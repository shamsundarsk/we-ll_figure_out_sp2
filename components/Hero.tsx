import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center pt-20 pb-12 px-6 overflow-hidden bg-primary">
      
      {/* Animated SVG Background */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <svg viewBox="0 0 1000 1000" className="w-full h-full animate-spin-slow origin-center">
            <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#CCFF00', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor: '#FF0099', stopOpacity:1}} />
                </linearGradient>
            </defs>
            <circle cx="500" cy="500" r="300" stroke="url(#grad1)" strokeWidth="2" fill="none" strokeDasharray="10 20" />
            <rect x="350" y="350" width="300" height="300" stroke="#CCFF00" strokeWidth="1" fill="none" transform="rotate(45 500 500)" />
            <path d="M200,500 Q500,200 800,500 T1400,500" stroke="#FF0099" strokeWidth="2" fill="none" />
            <path d="M200,600 Q500,300 800,600 T1400,600" stroke="#CCFF00" strokeWidth="2" fill="none" opacity="0.5" />
        </svg>
      </div>

      <div className="flex flex-col relative z-10 w-full max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
           className="flex items-center gap-4 mb-4"
        >
          <div className="w-4 h-4 bg-accent rounded-none transform rotate-45 animate-pulse" />
          <span className="font-mono text-sm text-accent uppercase tracking-widest bg-white/5 px-2 py-1 border border-white/10 rounded">Global Academic Management</span>
        </motion.div>

        <div className="flex flex-col mix-blend-overlay--">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-display font-bold text-[15vw] md:text-[14vw] leading-[0.75] uppercase text-white tracking-tighter"
          >
            Academic
          </motion.h1>
          
          <div className="relative h-[2px] w-full bg-white/10 my-4 md:my-8 overflow-hidden">
             <motion.div 
               initial={{ x: "-100%" }}
               animate={{ x: "100%" }}
               transition={{ duration: 2, ease: "linear", repeat: Infinity }}
               className="absolute inset-0 bg-gradient-to-r from-transparent via-accent to-transparent w-1/2" 
             />
          </div>

          <div className="self-end relative">
            <motion.h1
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="font-display font-bold text-[15vw] md:text-[14vw] leading-[0.75] uppercase text-stroke-accent hover:text-accent transition-all duration-500 tracking-tighter text-right cursor-default"
            >
                Excellence
            </motion.h1>
            {/* Glitch Overlay */}
             <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0, 0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="absolute inset-0 font-display font-bold text-[15vw] md:text-[14vw] leading-[0.75] uppercase text-highlight tracking-tighter text-right pointer-events-none mix-blend-screen translate-x-1"
            >
                Excellence
            </motion.h1>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mt-24 max-w-7xl mx-auto w-full">
        <div className="max-w-md bg-secondary/80 backdrop-blur-sm p-6 border-l-2 border-accent">
           <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed uppercase tracking-wide">
             We engineer high-stakes quiz competitions, symposiums, and hackathons. <br/>
             <span className="text-accent font-bold">Strictly Academic. Pure Adrenaline.</span>
           </p>
        </div>
        
        <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
        >
             <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-accent"></div>
             <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase rotate-90 origin-left translate-x-4">Scroll</span>
        </motion.div>
      </div>
      
    </section>
  );
};