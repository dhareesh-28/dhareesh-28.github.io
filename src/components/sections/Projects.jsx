import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, ChevronRight } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: 'Medication Reminder System',
    category: 'Backend',
    image: '/assets/images/medication.png',
    shortDesc: 'An intelligent system to help patients manage medication schedules.',
    longDesc: 'A comprehensive healthcare application designed to improve patient adherence to medication schedules. It features a robust backend for managing complex dosages, scheduling notifications, and tracking patient history. The system reduces missed doses and significantly improves health outcomes by ensuring timely medication intake.',
    tech: ['Python', 'Flask', 'MySQL', 'REST API'],
    features: ['Automated scheduling algorithms', 'Real-time notifications', 'Patient history tracking', 'Secure database management'],
    github: '#',
    demo: '#'
  },
  {
    id: 2,
    title: 'House Price Prediction',
    category: 'AI/ML',
    image: '/assets/images/house.png',
    shortDesc: 'Advanced machine learning model for accurate property valuation.',
    longDesc: 'An end-to-end machine learning project that analyzes multiple property features (location, size, amenities, market trends) to predict house prices with high accuracy. The project involves extensive data preprocessing, feature engineering, and the implementation of advanced regression techniques.',
    tech: ['Python', 'Pandas', 'Scikit-Learn', 'Jupyter'],
    features: ['Exploratory Data Analysis (EDA)', 'Feature selection & engineering', 'Multiple regression models comparison', 'High prediction accuracy'],
    github: '#',
    demo: '#'
  },
  {
    id: 3,
    title: 'RFID Audio Guidance System',
    category: 'Hardware/IoT',
    image: '/assets/images/rfid.png',
    shortDesc: 'Assistive technology solution for visually impaired navigation.',
    longDesc: 'An innovative assistive system integrating hardware and software to help visually impaired individuals navigate indoor environments. By scanning strategically placed RFID tags, the system triggers contextual audio guidance via a connected processing unit, providing directions and environmental awareness.',
    tech: ['Hardware', 'Python', 'Audio Processing', 'Raspberry Pi/ESP32'],
    features: ['Real-time RFID tag detection', 'Dynamic audio playback', 'Low-latency processing', 'Portable hardware design'],
    github: '#',
    demo: '#'
  }
];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'AI/ML', 'Backend', 'Hardware/IoT'];
  
  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="glass-panel rounded-2xl overflow-hidden group flex flex-col hover:border-blue-500/50 hover:shadow-[0_10px_30px_rgba(59,130,246,0.2)] transition-all cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="h-48 overflow-hidden relative">
                  {/* Default fallback if image is missing */}
                  <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                    <span className="text-slate-600 font-medium">Project Image</span>
                  </div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-20"></div>
                  <span className="absolute top-4 right-4 z-30 bg-blue-500/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 flex-grow">{project.shortDesc}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.slice(0, 3).map(t => (
                      <span key={t} className="text-xs font-medium bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded-md border border-blue-500/20">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && <span className="text-xs font-medium bg-slate-800 text-slate-400 px-2.5 py-1 rounded-md">+{project.tech.length - 3}</span>}
                  </div>
                  
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5">
                    <span className="text-sm font-medium text-blue-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Details <ChevronRight size={16} />
                    </span>
                    <div className="flex gap-3">
                      <a href={project.github} onClick={(e) => e.stopPropagation()} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors"><i className="fab fa-github text-lg"></i></a>
                      <a href={project.demo} onClick={(e) => e.stopPropagation()} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors"><ExternalLink size={18} /></a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />
            
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 shadow-2xl rounded-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-blue-500 transition-colors"
              >
                <X size={18} />
              </button>
              
              <div className="h-48 sm:h-64 relative shrink-0">
                <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                  <span className="text-slate-600 font-medium">Project Image</span>
                </div>
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover relative z-10"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-20"></div>
                <div className="absolute bottom-6 left-6 z-30">
                  <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 inline-block">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">{selectedProject.title}</h3>
                </div>
              </div>
              
              <div className="p-6 sm:p-8 overflow-y-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.tech.map(t => (
                    <span key={t} className="text-sm font-medium bg-blue-500/10 text-blue-400 px-3 py-1.5 rounded-md border border-blue-500/20">
                      {t}
                    </span>
                  ))}
                </div>
                
                <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span> About
                </h4>
                <p className="text-slate-300 leading-relaxed mb-8">
                  {selectedProject.longDesc}
                </p>
                
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-purple-500 rounded-full"></span> Key Features
                </h4>
                <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-300">
                      <span className="text-blue-400 mt-1"><ChevronRight size={16} /></span>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex gap-4 pt-6 border-t border-slate-800">
                  <a href={selectedProject.github} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors">
                    <i className="fab fa-github text-lg"></i> View Source
                  </a>
                  <a href={selectedProject.demo} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors">
                    <ExternalLink size={18} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
