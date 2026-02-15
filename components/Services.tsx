import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Zap } from 'lucide-react';

const services = [
  {
    title: "Quiz Architecture",
    tags: ["Buzzer Systems", "Content Research", "Hosting"],
    desc: "Building the stage for intellectual combat.",
    color: "group-hover:text-accent"
  },
  {
    title: "Hackathon Ops",
    tags: ["Network Infrastructure", "24h Support", "Judging"],
    desc: "Sustaining innovation marathons.",
    color: "group-hover:text-highlight"
  },
  {
    title: "Symposiums",
    tags: ["Panel Management", "Keynote", "Logistics"],
    desc: "Elevating academic discourse.",
    color: "group-hover:text-cyan-400"
  },
  {
    title: "Tech Contests",
    tags: ["Robotics", "Coding", "Engineering"],
    desc: "Where theory meets execution.",
    color: "group-hover:text-yellow-400"
  }
];

export const Services: React.FC = () => {
  return (
    <section id="expertise" className="bg-primary py-24 px-6 border-b border-white/10 relative overflow-hidden">
        {/* Background Grid Accent */}
        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />

      <div className="container mx-auto">
        <div className="mb-16 flex items-end justify-between">
            <h2 className="font-display text-4xl text-white uppercase"><span className="text-accent">//</span> Expertise</h2>
            <div className="hidden md:block w-64 h-[1px] bg-white/20"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
            <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-secondary border border-white/10 p-12 h-[400px] flex flex-col justify-between hover:border-accent hover:shadow-[8px_8px_0px_rgba(204,255,0,0.5)] transition-all duration-300 overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-150 duration-500">
                    <Zap size={100} />
                </div>

                <div className="flex justify-between items-start relative z-10">
                    <span className="font-mono text-accent text-sm border border-accent/20 px-2 py-1 rounded">0{index + 1}</span>
                    <ArrowDownRight className="text-white/20 group-hover:text-accent group-hover:rotate-[-90deg] transition-all duration-300 w-8 h-8" />
                </div>
                
                <div className="relative z-10">
                <h3 className={`font-display text-5xl text-white uppercase mb-6 leading-[0.9] ${service.color} transition-colors duration-300`}>
                    {service.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                    {service.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 text-xs text-gray-400 uppercase tracking-wider group-hover:border-white/30 group-hover:text-white transition-colors">
                        {tag}
                    </span>
                    ))}
                </div>
                <p className="text-muted font-sans text-sm group-hover:text-white transition-colors duration-300 border-l-2 border-white/10 pl-4">
                    {service.desc}
                </p>
                </div>
            </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};