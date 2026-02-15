import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center backdrop-blur-sm border-b border-white/5">
        <a href="#" className="flex flex-col group relative z-50">
          <span className="font-display font-bold text-3xl leading-none tracking-tight text-white mix-blend-difference">WE'LL FIGUREOUT</span>
          <span className="font-sans text-[10px] uppercase tracking-widest text-accent font-bold group-hover:text-highlight transition-colors">Est. 2024</span>
        </a>

        <div className="hidden md:flex gap-12 bg-black/20 px-8 py-3 rounded-full border border-white/10 backdrop-blur-md">
           {['Work', 'Expertise', 'Process', 'Agency'].map((item) => (
             <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-bold font-sans uppercase tracking-widest text-white hover:text-accent transition-colors">
               /// {item}
             </a>
           ))}
        </div>

        <button 
          className="md:hidden z-50 text-white"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu className="w-8 h-8" />
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ type: "spring", stiffness: 40, damping: 20 }}
            className="fixed inset-0 z-[60] bg-accent flex flex-col justify-center px-12"
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 text-black hover:rotate-90 transition-transform duration-300"
            >
              <X className="w-10 h-10" />
            </button>
            <div className="flex flex-col gap-2">
              {['Work', 'Expertise', 'Process', 'Agency', 'Contact'].map((item, i) => (
                <a
                  key={item}
                  href="#"
                  onClick={() => setIsMenuOpen(false)}
                  className="font-display font-bold text-7xl md:text-9xl text-black uppercase hover:text-white hover:translate-x-4 transition-all duration-300 leading-[0.85] w-fit"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="absolute bottom-12 left-12 font-mono text-black text-sm">
                WE'LL FIGUREOUT / 2024
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};