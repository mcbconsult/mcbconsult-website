
import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface HeroProps {
  accentColor: { name: string; hex: string; rgb: string };
  lang: string;
}

const Hero: React.FC<HeroProps> = ({ accentColor, lang }) => {
  const t = TRANSLATIONS[lang].hero;

  // Generate random particles for the background
  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.1
    }));
  }, []);

  const handleScrollToSolutions = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('experience');
    if (target) {
      const offset = 80; // Account for fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-40">
      <style>{`
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-30px) translateX(20px); }
          50% { transform: translateY(-50px) translateX(-10px); }
          75% { transform: translateY(-20px) translateX(-30px); }
        }
        @keyframes scan-line {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes scroll-indicator-dot {
          0% { transform: translateY(-6px); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(10px); opacity: 0; }
        }
        @keyframes primary-glow {
          0% { box-shadow: 0 0 0 0 rgba(var(--theme-primary-rgb), 0.5); }
          100% { box-shadow: 0 0 40px 20px rgba(var(--theme-primary-rgb), 0); }
        }
        .particle {
          animation: float-particle var(--duration) ease-in-out infinite;
          animation-delay: var(--delay);
        }
        .scan-line {
          animation: scan-line 8s linear infinite;
        }
        .animate-scroll-dot {
          animation: scroll-indicator-dot 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        .cta-primary-hover:hover {
          animation: primary-glow 1.5s infinite;
        }
      `}</style>

      {/* Background Layers */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Layer 1: Subtle Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]" 
          style={{ 
            backgroundImage: `radial-gradient(${accentColor.hex} 0.5px, transparent 0.5px)`, 
            backgroundSize: '40px 40px' 
          }}
        ></div>
        
        {/* Layer 2: Floating Digital Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((p) => (
            <div 
              key={p.id}
              className="particle absolute rounded-sm"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                left: p.left,
                top: p.top,
                opacity: p.opacity,
                backgroundColor: accentColor.hex,
                boxShadow: `0 0 10px ${accentColor.hex}`,
                '--duration': `${p.duration}s`,
                '--delay': `${p.delay}s`
              } as any}
            ></div>
          ))}
        </div>

        {/* Layer 3: Scanning Line */}
        <div 
          className="scan-line absolute left-0 right-0 h-[25vh] opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
          style={{ 
            background: `linear-gradient(to bottom, transparent, ${accentColor.hex}, transparent)` 
          }}
        ></div>

        {/* Layer 4: Interactive/Animated Blobs */}
        <div 
          className="absolute top-1/2 -left-20 w-80 h-80 rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-blob"
          style={{ backgroundColor: accentColor.hex }}
        ></div>
        <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-cyan-600 rounded-full mix-blend-screen filter blur-[150px] opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-10 md:mb-14 animate-fade-in hover:bg-slate-200 dark:hover:bg-white/10 transition-all cursor-default">
          <span className="flex h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor.hex }}></span>
          <span className="text-[10px] font-black text-slate-500 dark:text-gray-400 tracking-[0.3em] uppercase">{t.location}</span>
        </div>
        
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] font-black tracking-tighter mb-10 md:mb-14 leading-[1] md:leading-[0.85] uppercase text-slate-900 dark:text-white">
          {t.title1} <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 via-slate-600 to-slate-900 dark:from-violet-400 dark:via-fuchsia-300 dark:to-cyan-400">{t.title2}</span> <br/>
          {t.title3}
        </h1>
        
        <p className="text-base md:text-xl lg:text-2xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto mb-12 md:mb-20 leading-relaxed font-light">
          {t.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
          <button 
            onClick={handleScrollToSolutions}
            className="w-full sm:w-auto px-10 md:px-12 py-5 md:py-6 text-white text-[11px] font-black tracking-[0.3em] uppercase rounded-2xl hover:scale-105 hover:translate-y-[-2px] active:scale-95 transition-all duration-500 flex items-center justify-center group cta-primary-hover shadow-2xl overflow-hidden relative"
            style={{ 
              backgroundColor: accentColor.hex,
            }}
          >
            <span className="relative z-10 flex items-center">
              {t.btn1}
              <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={16} />
            </span>
          </button>
          
          <a 
            href="#/about" 
            className="w-full sm:w-auto px-10 md:px-12 py-5 md:py-6 glass text-slate-900 dark:text-white text-[11px] font-black tracking-[0.3em] uppercase rounded-2xl hover:bg-slate-200 dark:hover:bg-white/10 hover:scale-105 hover:translate-y-[-2px] active:scale-95 transition-all duration-500 border border-slate-200 dark:border-white/10 flex items-center justify-center"
          >
            {t.btn2}
          </a>
        </div>
      </div>

      {/* Pinned Scroll Indicator */}
      <div className="absolute bottom-10 left-0 right-0 pointer-events-none flex justify-center">
        <a 
          href="#about-teaser" 
          className="pointer-events-auto flex flex-col items-center group transition-all duration-500"
        >
          <div className="w-[30px] h-[52px] border-2 border-slate-300 dark:border-gray-800 rounded-full flex justify-center p-2 transition-colors group-hover:border-violet-500/40">
            <div className="w-1.5 h-1.5 bg-slate-400 dark:bg-gray-700 rounded-full animate-scroll-dot group-hover:bg-violet-500"></div>
          </div>
          <span className="mt-4 text-[9px] font-black uppercase tracking-[0.5em] text-slate-300 dark:text-gray-800 group-hover:text-violet-500/60 opacity-0 group-hover:opacity-100 transition-all duration-700">DISCOVER</span>
        </a>
      </div>
    </div>
  );
};

export default Hero;
