import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowRight, ExternalLink } from 'lucide-react';

const certData = [
  { file: '181-1.pdf', title: 'Certificate 181-1' },
  { file: 'AICTE B7 PD Certificate-310 (1).pdf', title: 'AICTE B7 PD Certificate' },
  { file: 'DeepLearning.TV ML0115EN Certificate _ Cognitive Class.pdf', title: 'DeepLearning.TV ML0115EN' },
  { file: 'DesignThinking-NPTEL.pdf', title: 'Design Thinking NPTEL' },
  { file: 'DigA&R Dhareesh.pdf', title: 'DigA&R Dhareesh' },
  { file: 'IBM ML0101EN Certificate _ Cognitive Class.pdf', title: 'IBM ML0101EN' },
  { file: 'IBM ML0109EN Certificate _ Cognitive Class.pdf', title: 'IBM ML0109EN' },
  { file: 'IBM ML0120EN Certificate _ Cognitive Class.pdf', title: 'IBM ML0120EN' },
  { file: 'IBM ML0122ENv3 Certificate _ Cognitive Class.pdf', title: 'IBM ML0122ENv3' },
  { file: 'IBMDesign20260221-30-x3k6oo.pdf', title: 'IBM Design Thinking 30' },
  { file: 'IBMDesign20260221-31-ydfus6.pdf', title: 'IBM Design Thinking 31' },
  { file: 'Introduction To Industry 4.0 And Industrial Internet Of Things.pdf', title: 'Industry 4.0 & IIoT' },
  { file: 'Learning Analytics Tools.pdf', title: 'Learning Analytics Tools' },
  { file: 'Simplilearn Certificate.pdf', title: 'Simplilearn Certificate' },
  { file: 'appradix.pdf', title: 'Appradix' },
  { file: 'bootcamp.pdf', title: 'Bootcamp' },
  { file: 'delloite_job_stimulation_completion_certificate.pdf', title: 'Deloitte Job Stimulation' },
  { file: 'eCertificate.pdf', title: 'eCertificate' },
  { file: 'infosys_course_cert.pdf', title: 'Infosys Course' },
  { file: 'microsoft_aiml_couse.pdf', title: 'Microsoft AI/ML Course' },
  { file: 'microsoft_azure_course.pdf', title: 'Microsoft Azure Course' },
  { file: 'microsoft_elevate_internship.pdf', title: 'Microsoft Elevate Internship' },
  { file: 'rbi_quiz.pdf', title: 'RBI Quiz' }
];

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);
  const displayedCerts = showAll ? certData : certData.slice(0, 6);

  return (
    <section id="certifications" className="py-24 relative bg-slate-900/50">
      <div className="container mx-auto px-6 max-w-6xl z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Certifications & Achievements</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg">
            Continuous learning is part of my journey. Here are some of the professional certifications I have earned.
          </p>
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {displayedCerts.map((cert, index) => (
              <motion.a
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={cert.title}
                href={`/other certs/${encodeURIComponent(cert.file)}`}
                target="_blank"
                rel="noreferrer"
                className="glass-panel p-6 rounded-2xl flex items-center gap-4 group hover:bg-slate-800/80 hover:border-blue-500/40 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <Award size={24} />
                </div>
                <div className="flex-grow">
                  <h4 className="text-white font-medium mb-1 line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-slate-400 text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    View Credential <ArrowRight size={14} />
                  </p>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div layout className="mt-12 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 rounded-full border border-slate-700 bg-slate-800 text-white font-medium hover:bg-slate-700 hover:border-slate-500 transition-all shadow-lg"
          >
            {showAll ? 'Show Less' : `View All ${certData.length} Certifications`}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
