import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      title: "AI & Machine Learning",
      icon: "fas fa-brain",
      color: "from-purple-500 to-pink-500",
      skills: ["Python", "Machine Learning", "Pandas/NumPy", "Deep Learning", "TensorFlow", "Scikit-Learn"]
    },
    {
      title: "Frontend Development",
      icon: "fas fa-laptop-code",
      color: "from-blue-500 to-cyan-500",
      skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "JavaScript", "Framer Motion"]
    },
    {
      title: "Backend & Database",
      icon: "fas fa-server",
      color: "from-emerald-500 to-teal-500",
      skills: ["Java", "Python", "Flask", "Node.js", "PHP", "MySQL"]
    },
    {
      title: "Tools & Platforms",
      icon: "fas fa-tools",
      color: "from-orange-500 to-red-500",
      skills: ["Git", "GitHub", "Streamlit", "VS Code", "Linux", "Ubuntu"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200, damping: 10 } }
  };

  return (
    <section id="skills" className="py-24 relative bg-slate-900/50">
      <div className="container mx-auto px-6 max-w-6xl z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Technical Arsenal</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg">
            A comprehensive overview of my technical capabilities and proficiency across different domains of software development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white text-xl shadow-lg`}>
                  <i className={category.icon}></i>
                </div>
                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
              </div>

              <motion.div 
                className="flex flex-wrap gap-3"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
              >
                {category.skills.map((skill) => (
                  <motion.span 
                    key={skill}
                    variants={itemVariants}
                    className="px-4 py-2 bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-blue-500/50 rounded-lg text-sm font-medium transition-all shadow-sm hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
