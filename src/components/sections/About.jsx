import { motion } from 'framer-motion';
import { BookOpen, Code2, BrainCircuit, Target } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <Code2 size={24} />, value: '10+', label: 'Technologies Mastered', color: 'text-blue-400' },
    { icon: <BookOpen size={24} />, value: '23', label: 'Certifications', color: 'text-purple-400' },
    { icon: <BrainCircuit size={24} />, value: 'AIML', label: 'Core Focus', color: 'text-indigo-400' },
    { icon: <Target size={24} />, value: '100%', label: 'Problem Solving Passion', color: 'text-emerald-400' },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel p-8 md:p-10 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-[100px] -z-10"></div>
            
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
              <span className="bg-blue-500/20 p-2 rounded-lg text-blue-400">
                <BrainCircuit size={24} />
              </span>
              My Journey
            </h3>
            
            <div className="space-y-5 text-slate-300 leading-relaxed text-lg">
              <p>
                I am a final-year Computer Science student specializing in <strong className="text-white">Artificial Intelligence and Machine Learning</strong>. My journey in technology is driven by an intense curiosity and a deep-seated passion for building software that solves complex problems.
              </p>
              <p>
                What excites me most about tech is the ability to take abstract concepts and transform them into <strong className="text-white">clean, efficient, and user-friendly applications</strong>. Whether it's training a machine learning model to predict outcomes or designing a sleek, responsive frontend dashboard, I thrive on the challenge of bringing ideas to life.
              </p>
              <p>
                As I approach graduation, I am actively seeking internships and full-time opportunities where I can contribute my skills, collaborate with brilliant minds, and continue growing as an industry-level developer.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-blue-500/30 hover:bg-slate-800/80 transition-all"
              >
                <div className={`w-14 h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${stat.color}`}>
                  {stat.icon}
                </div>
                <h4 className="text-3xl font-bold text-white mb-2 font-heading">{stat.value}</h4>
                <p className="text-slate-400 font-medium text-sm tracking-wide uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
