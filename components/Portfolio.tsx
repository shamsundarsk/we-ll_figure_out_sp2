import React, { useRef, useState } from 'react';
import { motion, useTransform, useScroll, AnimatePresence } from 'framer-motion';
import { X, Twitter, Linkedin, Link as LinkIcon, Plus, Check, ArrowUpRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  loc: string;
  year: string;
  img: string;
  description: string;
  challenges: string;
  outcomes: string;
}

const allProjects: Project[] = [
  {
    id: 1,
    title: "National Science Summit",
    category: "Symposiums",
    loc: "Boston, MA",
    year: "2023",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    description: "A premier gathering of the nation's top scientific minds, fostering collaboration and innovation.",
    challenges: "Coordinating 50+ keynote speakers and managing simultaneous breakout sessions for 2000+ attendees.",
    outcomes: "Record-breaking attendance and the launch of three new inter-university research initiatives."
  },
  {
    id: 2,
    title: "Ivy League Debate",
    category: "Competitions",
    loc: "New Haven, CT",
    year: "2023",
    img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop",
    description: "An intense intellectual battleground for the brightest debaters from Ivy League institutions.",
    challenges: "Ensuring impartial judging panels and managing real-time scoring systems with zero latency.",
    outcomes: "Seamless execution of 120 rounds of debate over 3 days, praised for its logistical precision."
  },
  {
    id: 3,
    title: "Global TechFlow",
    category: "Hackathons",
    loc: "London, UK",
    year: "2024",
    img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop",
    description: "A 48-hour coding marathon bringing together developers to solve global sustainability challenges.",
    challenges: "Providing robust, high-bandwidth network infrastructure and 24/7 technical support for 500 teams.",
    outcomes: "Over 50 viable prototypes developed, with 5 projects receiving immediate seed funding."
  },
  {
    id: 4,
    title: "Future Medics",
    category: "Symposiums",
    loc: "Berlin, DE",
    year: "2023",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2028&auto=format&fit=crop",
    description: "Exploring the frontiers of medical technology and ethics with future healthcare leaders.",
    challenges: "Integrating live surgical feeds into the symposium schedule without technical hiccups.",
    outcomes: "Rated as the most immersive medical educational event in Europe for 2023."
  },
  {
    id: 5,
    title: "Codebreakers 2024",
    category: "Hackathons",
    loc: "San Francisco, CA",
    year: "2024",
    img: "https://images.unsplash.com/photo-1504384308090-c54be3855833?q=80&w=1974&auto=format&fit=crop",
    description: "An elite security hackathon focused on cybersecurity and ethical hacking.",
    challenges: "Creating a secure, isolated sandbox environment for penetration testing.",
    outcomes: "Identified critical vulnerabilities in open-source software, contributing to global digital safety."
  }
];

const categories = ["All", "Symposiums", "Hackathons", "Competitions"];

export const Portfolio: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const filteredProjects = allProjects.filter(p => filter === "All" || p.category === filter);

  // Scroll animation for desktop
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const dynamicHeight = filteredProjects.length > 1 ? `${100 + (filteredProjects.length * 40)}vh` : '150vh';
  const x = useTransform(scrollYProgress, [0, 1], filteredProjects.length > 1 ? ["1%", "-80%"] : ["0%", "0%"]);
  
  // Velocity-like skew effect approximation based on scroll
  const skew = useTransform(scrollYProgress, [0, 1], [0, -10]);

  return (
    <section 
      ref={targetRef} 
      id="work" 
      className="relative bg-primary min-h-screen"
      style={{ height: typeof window !== 'undefined' && window.innerWidth >= 768 ? dynamicHeight : 'auto' }}
    >
      
      {/* Sticky Container for Desktop */}
      <div className="md:sticky md:top-0 md:h-screen md:overflow-hidden flex flex-col">
        
        {/* Header & Filter */}
        <div className="px-6 md:px-12 py-8 md:absolute md:top-0 md:left-0 md:z-20 w-full flex flex-col md:flex-row justify-between md:items-end gap-6 bg-primary/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-none z-30 pointer-events-none">
          <div className="pointer-events-auto">
            <span className="text-accent font-mono text-sm uppercase tracking-widest mb-2 block">// PORTFOLIO</span>
            <h2 className="font-display text-5xl md:text-6xl text-white uppercase leading-none">
              Selected <span className="text-stroke-accent text-transparent">Works</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 pointer-events-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border-2 transition-all duration-300 transform hover:-translate-y-1 ${
                  filter === cat 
                    ? 'bg-accent border-accent text-primary shadow-[4px_4px_0px_#FF0099]' 
                    : 'bg-transparent border-white/20 text-muted hover:border-accent hover:text-accent hover:shadow-[4px_4px_0px_#ccff00]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex md:items-center w-full">
          
          {/* Mobile Vertical Layout */}
          <div className="md:hidden flex flex-col gap-12 px-6 pt-48 pb-20 w-full">
             <AnimatePresence>
               {filteredProjects.map((project) => (
                 <motion.div
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                 >
                   <ProjectCard 
                      project={project} 
                      onClick={() => setSelectedProject(project)} 
                   />
                 </motion.div>
               ))}
             </AnimatePresence>
          </div>

          {/* Desktop Horizontal Scroll Layout */}
          <motion.div 
            style={{ x }} 
            className="hidden md:flex gap-16 pl-12 md:pl-[30vw] pr-24 items-center h-full w-full"
          >
            <AnimatePresence mode='popLayout'>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
                  transition={{ duration: 0.5, type: "spring" }}
                  style={{ skewX: skew }}
                  className="h-[65vh] min-w-[500px] flex-shrink-0 perspective-1000"
                >
                  <ProjectCard 
                    project={project} 
                    onClick={() => setSelectedProject(project)} 
                  />
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* End of list CTA */}
            {filteredProjects.length > 0 && (
                <div className="flex flex-col justify-center min-w-[400px] border-l-2 border-dashed border-white/10 pl-12 h-[60vh] hover:bg-white/5 transition-colors group cursor-pointer">
                    <span className="font-mono text-accent text-sm mb-4">00 // ARCHIVE</span>
                    <a href="#" className="font-display text-7xl text-white group-hover:text-accent transition-colors uppercase leading-[0.8]">
                        View <br/> <span className="text-stroke-hover">All</span>
                    </a>
                    <ArrowUpRight className="text-white w-24 h-24 mt-8 group-hover:rotate-45 transition-transform duration-300" />
                </div>
            )}
          </motion.div>

        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 100, rotateX: 10, opacity: 0 }}
              animate={{ y: 0, rotateX: 0, opacity: 1 }}
              exit={{ y: 100, rotateX: 10, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="bg-secondary border-2 border-accent w-full max-w-6xl overflow-hidden relative shadow-[20px_20px_0px_rgba(204,255,0,0.1)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-0 right-0 z-20 bg-accent text-primary p-4 hover:bg-white transition-colors"
              >
                <X size={32} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-[400px] md:h-auto relative overflow-hidden group">
                   <img 
                      src={selectedProject.img} 
                      alt={selectedProject.title} 
                      className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
                   />
                   <div className="absolute inset-0 bg-accent/20 mix-blend-multiply" />
                   <div className="absolute bottom-6 left-6 bg-black/80 text-accent px-4 py-2 font-mono text-xs border border-accent">
                      // {selectedProject.loc}
                   </div>
                </div>
                
                <div className="p-8 md:p-12 flex flex-col justify-between bg-secondary">
                  <div>
                    <div className="flex flex-col items-start mb-8">
                      <span className="bg-accent text-black text-xs font-bold uppercase tracking-[0.2em] px-2 py-1 mb-4">{selectedProject.category}</span>
                      <h3 className="font-display text-5xl md:text-7xl text-white uppercase leading-[0.85]">{selectedProject.title}</h3>
                      <span className="font-mono text-muted text-sm mt-4 border-b border-white/20 pb-1">EST. {selectedProject.year}</span>
                    </div>
                    
                    <p className="text-xl text-gray-300 mb-12 leading-relaxed font-sans">{selectedProject.description}</p>
                    
                    <div className="grid grid-cols-1 gap-8">
                      <div className="bg-primary/50 p-6 border border-white/5 hover:border-accent/50 transition-colors">
                        <h4 className="text-accent text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><div className="w-2 h-2 bg-accent rounded-full"/> Challenge</h4>
                        <p className="text-muted text-sm leading-relaxed">{selectedProject.challenges}</p>
                      </div>
                      <div className="bg-primary/50 p-6 border border-white/5 hover:border-highlight/50 transition-colors">
                        <h4 className="text-highlight text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><div className="w-2 h-2 bg-highlight rounded-full"/> Outcome</h4>
                        <p className="text-muted text-sm leading-relaxed">{selectedProject.outcomes}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between">
                     <button className="flex items-center gap-2 px-8 py-4 bg-white text-black text-sm uppercase tracking-widest font-bold hover:bg-accent hover:translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0px_#fff] transition-all">
                        View Case Study
                     </button>
                     <div className="flex gap-4">
                         <ShareButton icon={Twitter} color="hover:text-[#1DA1F2]" />
                         <ShareButton icon={Linkedin} color="hover:text-[#0A66C2]" />
                         <CopyLinkButton />
                     </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

const ShareButton: React.FC<{icon: any, color: string}> = ({ icon: Icon, color }) => (
    <button className={`bg-primary border border-white/10 p-3 text-white hover:border-accent ${color} transition-all hover:-translate-y-1`}>
        <Icon size={20} />
    </button>
)

const CopyLinkButton = () => {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
    return (
        <button onClick={handleCopy} className="bg-primary border border-white/10 p-3 text-white hover:border-accent hover:text-accent transition-all hover:-translate-y-1">
            {copied ? <Check size={20} /> : <LinkIcon size={20} />}
        </button>
    )
}

const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative w-full h-full bg-secondary border border-white/10 overflow-hidden cursor-pointer hover:border-accent transition-colors duration-500"
    >
       {/* Image with zoom effect */}
       <div className="absolute inset-0 overflow-hidden">
         <img 
           src={project.img} 
           alt={project.title} 
           className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0 contrast-125"
         />
         <div className="absolute inset-0 bg-primary/60 group-hover:bg-accent/20 mix-blend-hard-light transition-colors duration-500" />
       </div>

       {/* Overlay Content */}
       <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
          <div className="flex justify-between items-start">
             <span className="bg-accent text-black text-[10px] uppercase tracking-widest px-3 py-1 font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-y-2 group-hover:translate-y-0 shadow-[4px_4px_0px_#000]">{project.category}</span>
             
             {/* Social Shares on Card Hover */}
             <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 transform -translate-y-2 group-hover:translate-y-0" onClick={(e) => e.stopPropagation()}>
               <div className="p-2 bg-black text-white hover:text-accent border border-white/20 hover:border-accent transition-colors"><Twitter size={16} /></div>
               <div className="p-2 bg-black text-white hover:text-accent border border-white/20 hover:border-accent transition-colors"><Linkedin size={16} /></div>
             </div>
          </div>

          <div className="transform translate-y-4 md:translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex items-center gap-2 mb-2">
                <span className="w-8 h-[1px] bg-accent"></span>
                <span className="text-accent font-mono text-xs uppercase">{project.loc}</span>
            </div>
            <h3 className="font-display text-4xl md:text-6xl text-white uppercase leading-[0.85] drop-shadow-lg group-hover:text-white transition-colors">
                {project.title}
            </h3>
            
            <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
               <div className="bg-accent text-black p-1"><Plus size={14} /></div> Explore Project
            </div>
          </div>
       </div>
    </div>
  );
};