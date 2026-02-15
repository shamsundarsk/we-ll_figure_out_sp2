import React from 'react';
import { motion } from 'framer-motion';

export const Process: React.FC = () => {
  const steps = ["Discovery", "Strategy", "Execution", "Review"];

  return (
    <section id="process" className="bg-primary py-32 px-6 relative">
      <div className="container mx-auto">
        <div className="mb-20 flex justify-end">
           <h2 className="font-sans text-xs uppercase tracking-[0.3em] text-accent mb-4 border border-accent px-4 py-2 rounded-full">Methodology</h2>
        </div>
        
        <div className="flex flex-col relative">
            {/* Connecting Line */}
            <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-white/10 hidden md:block"></div>

          {steps.map((step, i) => (
            <motion.div 
              key={step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-center border-b border-white/10 py-16 hover:bg-white/5 transition-all duration-300 cursor-none relative"
            >
              {/* Node on line */}
              <div className="hidden md:block absolute left-4 w-3 h-3 bg-primary border border-white/50 -translate-x-1/2 group-hover:bg-accent group-hover:scale-150 transition-all duration-300 rounded-full z-10"></div>
                
              <span className="font-mono text-sm text-muted mr-12 w-12 text-right group-hover:text-accent transition-colors">0{i + 1}</span>
              <h3 className="font-display text-6xl md:text-9xl text-white/20 group-hover:text-white transition-colors uppercase relative z-10 group-hover:translate-x-8 duration-500">
                {step}
              </h3>
              
              {/* Hover Image Reveal Effect (Simulated) */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none">
                 <h3 className="text-[10rem] font-display text-accent leading-none uppercase">{step}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};