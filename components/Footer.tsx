import React from 'react';
import { Instagram, Twitter, Linkedin, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Instagram', icon: Instagram, url: '#', color: '#E1306C' },
    { name: 'Twitter', icon: Twitter, url: '#', color: '#1DA1F2' },
    { name: 'LinkedIn', icon: Linkedin, url: '#', color: '#0A66C2' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary pt-32 pb-8 px-6 border-t border-white/10 relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto flex flex-col min-h-[70vh] justify-between relative z-10">
        
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-highlight animate-pulse" />
              <span className="font-mono text-accent uppercase tracking-widest text-sm">Start a project</span>
          </div>
          <a href="mailto:hello@wellfigureout.edu" className="block font-display text-[12vw] leading-[0.8] text-white uppercase hover:text-accent transition-colors break-words mix-blend-difference cursor-none">
            hello@<br/>wellfigureout.edu
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mt-20">
           <div className="text-muted text-sm font-sans max-w-xs uppercase tracking-wide border-l-2 border-white/20 pl-4">
             We'll Figureout © 2024 <br/>
             Designing Intelligence. <br/>
             <span className="text-highlight">All Rights Reserved.</span>
           </div>
           
           <div className="flex gap-8 md:gap-16 items-center">
             {socialLinks.map((social) => (
               <motion.a 
                 key={social.name} 
                 href={social.url}
                 className="relative group flex flex-col items-center justify-center w-12"
                 whileHover="hover"
                 initial="initial"
               >
                 <motion.div
                   variants={{
                     initial: { opacity: 0, y: 10, scale: 0 },
                     hover: { opacity: 1, y: -50, scale: 1 }
                   }}
                   transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 20 }}
                   className="absolute pointer-events-none p-3 rounded-xl shadow-[4px_4px_0px_#fff]"
                   style={{ backgroundColor: social.color }}
                 >
                   <social.icon size={24} className="text-white" />
                   {/* Little triangle arrow */}
                   <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px]" style={{ borderTopColor: social.color }}></div>
                 </motion.div>
                 
                 <span className="font-display text-xl uppercase text-white group-hover:text-accent transition-colors relative z-10 border-b border-transparent group-hover:border-accent pb-1">
                   {social.name}
                 </span>
               </motion.a>
             ))}
           </div>
           
           <button 
             onClick={scrollToTop}
             className="bg-white/5 p-4 rounded-full hover:bg-accent hover:text-black transition-colors border border-white/10 group"
           >
              <ArrowUp className="group-hover:-translate-y-1 transition-transform" />
           </button>
        </div>
      </div>
    </footer>
  );
};