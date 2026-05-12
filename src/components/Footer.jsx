import { Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-white/10 pt-16 pb-8 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <a href="#hero" className="text-3xl font-heading font-bold text-white tracking-tight">
              Dhareesh<span className="text-blue-500">.</span>
            </a>
            <p className="text-slate-400 mt-2 max-w-md">
              Building practical AI and software projects. Open to internships and full-time opportunities.
            </p>
          </div>
          
          <div className="flex space-x-4">
            <a href="https://github.com/dhareesh-28" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-blue-500 text-slate-300 hover:text-white transition-all transform hover:-translate-y-1">
              <i className="fab fa-github text-xl"></i>
            </a>
            <a href="#" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-blue-500 text-slate-300 hover:text-white transition-all transform hover:-translate-y-1">
              <i className="fab fa-linkedin-in text-xl"></i>
            </a>
            <a href="mailto:dhareeshb2005@gmail.com" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-blue-500 text-slate-300 hover:text-white transition-all transform hover:-translate-y-1">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Dhareesh B. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center">
            Designed with <span className="text-red-500 mx-1">♥</span> & React
          </p>
        </div>
      </div>

      <button 
        onClick={scrollToTop}
        className="absolute bottom-8 right-8 w-12 h-12 bg-blue-500/20 backdrop-blur-md border border-blue-500/50 text-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] z-50"
        aria-label="Back to top"
      >
        <ArrowUp size={24} />
      </button>
    </footer>
  );
}
