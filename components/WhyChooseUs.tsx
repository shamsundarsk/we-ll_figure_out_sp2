import React from 'react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="bg-accent py-20 overflow-hidden text-primary border-t border-b border-white/10">
      <div className="flex whitespace-nowrap rotate-2 scale-105 origin-center bg-accent">
         <div className="animate-marquee flex gap-12 items-center">
            {[1,2,3,4].map(i => (
                <React.Fragment key={i}>
                    <span className="font-display text-8xl md:text-[10rem] font-bold uppercase leading-none italic">Strictly Academic</span>
                    <span className="w-12 h-12 border-4 border-black rounded-full" />
                    <span className="font-display text-8xl md:text-[10rem] font-bold uppercase leading-none text-transparent stroke-black" style={{ WebkitTextStroke: '2px black' }}>Elite Execution</span>
                    <span className="w-12 h-12 bg-black rounded-none rotate-45" />
                </React.Fragment>
            ))}
         </div>
         <div className="animate-marquee flex gap-12 items-center" aria-hidden="true">
            {[1,2,3,4].map(i => (
                <React.Fragment key={i}>
                    <span className="font-display text-8xl md:text-[10rem] font-bold uppercase leading-none italic">Strictly Academic</span>
                    <span className="w-12 h-12 border-4 border-black rounded-full" />
                    <span className="font-display text-8xl md:text-[10rem] font-bold uppercase leading-none text-transparent stroke-black" style={{ WebkitTextStroke: '2px black' }}>Elite Execution</span>
                    <span className="w-12 h-12 bg-black rounded-none rotate-45" />
                </React.Fragment>
            ))}
         </div>
      </div>
      
      <style>{`
        .animate-marquee {
          animation: marquee 15s linear infinite;
          display: flex;
          align-items: center;
          padding-right: 3rem; 
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </section>
  );
};