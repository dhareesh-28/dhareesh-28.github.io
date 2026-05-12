import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Download, ArrowRight, Code, Brain, Terminal, Server, Zap } from 'lucide-react';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, boundedX: 0, boundedY: 0 });
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current || isMobile) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const boundedX = (x / rect.width - 0.5) * 2;
    const boundedY = (y / rect.height - 0.5) * 2;

    setMousePos({ x, y, boundedX, boundedY });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0, boundedX: 0, boundedY: 0 });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center pt-24 pb-12 relative overflow-hidden bg-[#0a0a0f]">

      {/* Moving Gradient Mesh Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] mix-blend-screen animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating Code Snippets */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0 overflow-hidden font-mono text-xs text-blue-400 select-none">
        {['import tensorflow as tf', 'def optimize():', 'model.compile()', 'useEffect(() => {})', 'class NeuralNet:', 'await predict()', 'return true'].map((code, i) => (
          <motion.span
            key={i}
            className="absolute whitespace-nowrap"
            initial={{ y: "110vh", x: `${Math.random() * 100}vw` }}
            animate={{ y: "-10vh" }}
            transition={{ duration: 15 + Math.random() * 15, repeat: Infinity, ease: "linear", delay: Math.random() * 10 }}
          >
            {code}
          </motion.span>
        ))}
      </div>

      <div className="container mx-auto px-6 max-w-7xl z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">

          {/* Left Text Content */}
          <motion.div
            className="w-full lg:w-[50%] text-center lg:text-left z-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-slate-300 text-sm font-medium tracking-wide mb-8 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              Open to Opportunities
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-[80px] font-bold mb-4 tracking-tighter text-white leading-[1.1]">
              Dhareesh <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">B</span>
            </h1>

            <div className="text-xl md:text-2xl text-slate-300 mb-8 font-medium h-[40px] flex items-center justify-center lg:justify-start gap-3">
              <span className="text-slate-500 font-mono">&lt;</span>
              <TypeAnimation
                sequence={[
                  'AI Engineer', 2000,
                  'Full Stack Developer', 2000,
                  'Problem Solver', 2000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400 tracking-tight"
              />
              <span className="text-slate-500 font-mono">/&gt;</span>
            </div>

            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Designing intelligent architectures and building scalable, high-performance software. I bridge the gap between advanced machine learning models and beautiful, functional user interfaces.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#projects" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-slate-900 font-semibold text-base transition-all hover:bg-slate-200 hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2">
                View Projects <ArrowRight size={18} />
              </a>
              <a href="/assets/resume.pdf" target="_blank" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-base transition-all hover:scale-105 flex items-center justify-center gap-2 backdrop-blur-md">
                <Download size={18} /> Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right Profile Image Presentation */}
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full lg:w-[50%] flex justify-center lg:justify-center relative mt-16 lg:mt-0 perspective-1000 z-10 lg:pl-10"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[550px] md:h-[550px] bg-blue-600/30 rounded-full blur-[90px] -z-20 animate-pulse"></div>

            {/* Rotating Cyberpunk Ring */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] md:w-[550px] md:h-[550px] rounded-full border border-white/5 bg-gradient-to-tr from-transparent via-blue-500/20 to-purple-500/20 -z-10"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />

            {/* Premium Translucent Card Stack (Back Layer) */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 md:w-[380px] lg:w-[420px] aspect-[4/5] rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm -z-10"
              animate={isMobile ? { y: "-50%", x: "-50%" } : {
                x: `calc(-50% + ${mousePos.boundedX * -20}px)`,
                y: `calc(-50% + ${mousePos.boundedY * -20}px)`,
                rotate: -3
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />

            {/* Main Image Container */}
            <motion.div
              className="relative w-72 md:w-[380px] lg:w-[420px] aspect-[4/5] z-10 rounded-[2rem] p-[1px] bg-gradient-to-b from-white/30 via-white/5 to-white/5 hover:from-blue-400 hover:to-purple-500 transition-all duration-700 shadow-[0_20px_80px_rgba(0,0,0,0.6)] group"
              animate={isMobile ? { y: [-10, 10, -10] } : {
                rotateX: mousePos.boundedY * -10,
                rotateY: mousePos.boundedX * 10,
                y: [-10, 10, -10]
              }}
              transition={isMobile ? { duration: 6, repeat: Infinity, ease: "easeInOut" } : {
                rotateX: { type: "spring", stiffness: 150, damping: 20 },
                rotateY: { type: "spring", stiffness: 150, damping: 20 },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Spotlight Follow */}
              {!isMobile && (
                <div
                  className="absolute inset-0 z-50 rounded-[2rem] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.15), transparent 40%)`
                  }}
                />
              )}

              {/* The Image */}
              <div className="w-full h-full rounded-[2rem] overflow-hidden bg-[#0f172a] relative">
                {/* 
                  Using object-[75%_30%] to pan the image left, centering the face which is on the right side of the original photo
                */}
                <img
                  src="/assets/images/profile2.jpeg"
                  alt="Dhareesh"
                  className="w-full h-full object-cover object-[75%_30%] transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ filter: 'contrast(1.1) brightness(1.05) saturate(0.9)' }}
                />

                {/* Gradient Anchors for Depth */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent opacity-90 pointer-events-none"></div>

                {/* Inner Border */}
                <div className="absolute inset-0 rounded-[2rem] border border-white/10 pointer-events-none z-40"></div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
