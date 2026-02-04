import React from 'react';
import { Users, Target } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface AboutProps {
  lang: string;
  accentColor: { name: string; hex: string; rgb: string };
}

const About: React.FC<AboutProps> = ({ lang, accentColor }) => {
  const t = TRANSLATIONS[lang].aboutTeaser;

  const cardHoverStyle = {
    '--hover-glow': `0 20px 40px rgba(${accentColor.rgb}, 0.15)`,
    '--card-border-hover': `${accentColor.hex}4d`
  } as React.CSSProperties;

  return (
    <div className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-20 reveal text-center lg:text-left">
        <h2 className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: accentColor.hex }}>{t.tag}</h2>
        <h3 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-slate-900 dark:text-white leading-none">
          {t.title}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Main Philosophy Card */}
        <div 
          className="md:col-span-8 glass rounded-[2.5rem] p-12 flex flex-col justify-between group overflow-hidden relative reveal-left border border-slate-200 dark:border-white/10 transition-all duration-700 hover:-translate-y-1"
          style={{ 
            ...cardHoverStyle,
            borderColor: 'var(--glass-border)' 
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 0 50px rgba(${accentColor.rgb}, 0.2)`;
            e.currentTarget.style.borderColor = `${accentColor.hex}66`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = 'var(--glass-border)';
          }}
        >
          <div className="relative z-10">
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-all duration-500 shadow-sm"
              style={{ 
                backgroundColor: `${accentColor.hex}1a`,
                boxShadow: `0 0 25px rgba(${accentColor.rgb}, 0.2)`
              }}
            >
              <Users style={{ color: accentColor.hex }} />
            </div>
            <h4 className="text-3xl font-black mb-6 uppercase tracking-tight transition-colors duration-500 text-slate-900 dark:text-white group-hover:opacity-80">
              {t.mindset}
            </h4>
            <p className="text-slate-600 dark:text-gray-400 leading-relaxed text-xl max-w-xl group-hover:text-slate-900 dark:group-hover:text-gray-300 transition-colors duration-500">
              {t.mindsetDesc}
            </p>
          </div>
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{ 
              background: `radial-gradient(circle at top right, rgba(${accentColor.rgb}, 0.1), transparent 70%)`,
            }}
          ></div>
        </div>

        {/* Core Value Card */}
        <div 
          className="md:col-span-4 glass rounded-[2.5rem] p-10 flex flex-col justify-center items-center text-center group relative overflow-hidden border border-slate-200 dark:border-white/10 transition-all duration-700 reveal-right hover:-translate-y-1"
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 0 50px rgba(${accentColor.rgb}, 0.2)`;
            e.currentTarget.style.borderColor = `${accentColor.hex}66`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = 'var(--glass-border)';
          }}
        >
          <div className="relative z-10">
            <div 
              className="w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500"
              style={{ backgroundColor: `${accentColor.hex}0d` }}
            >
              <Target style={{ color: accentColor.hex }} size={40} />
            </div>
            <h4 className="text-xl font-black mb-4 uppercase tracking-widest transition-colors duration-500 text-slate-900 dark:text-white">{t.focus}</h4>
            <p className="text-sm text-slate-500 dark:text-gray-500 leading-relaxed group-hover:text-slate-900 dark:group-hover:text-gray-400 transition-colors duration-500">
              {t.focusDesc}
            </p>
          </div>
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{ 
              background: `radial-gradient(circle at center, rgba(${accentColor.rgb}, 0.1), transparent 70%)`
            }}
          ></div>
        </div>

        {/* Infrastructure Card */}
        <div 
          className="md:col-span-4 glass rounded-[2.5rem] p-10 border border-slate-200 dark:border-white/10 transition-all duration-700 group relative overflow-hidden reveal-left hover:-translate-y-1"
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 0 50px rgba(${accentColor.rgb}, 0.2)`;
            e.currentTarget.style.borderColor = `${accentColor.hex}66`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = 'var(--glass-border)';
          }}
        >
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-8">
               <div 
                 className="w-2 h-2 rounded-full"
                 style={{ backgroundColor: accentColor.hex, boxShadow: `0 0 10px ${accentColor.hex}` }}
               ></div>
               <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-gray-500 group-hover:opacity-100 transition-opacity" style={{ color: accentColor.hex }}>{t.infra}</span>
            </div>
            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-8 group-hover:text-slate-900 dark:group-hover:text-gray-300 transition-colors duration-500">
              {t.infraDesc}
            </p>
            <div className="flex flex-wrap gap-2">
              {['Edge Computing', 'ZK-Rollups', 'Vector Search'].map(tech => (
                <span key={tech} className="px-3 py-1.5 bg-slate-100 dark:bg-white/5 rounded-lg text-[10px] font-mono text-slate-500 dark:text-gray-400 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300 cursor-default">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{ 
              background: `radial-gradient(circle at bottom left, rgba(${accentColor.rgb}, 0.1), transparent 70%)`
            }}
          ></div>
        </div>

        {/* Rapid Deployment Card */}
        <div 
          className="md:col-span-8 glass rounded-[2.5rem] p-10 flex items-center justify-between border border-slate-200 dark:border-white/10 transition-all duration-700 group relative overflow-hidden reveal-right hover:-translate-y-1"
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 0 50px rgba(${accentColor.rgb}, 0.2)`;
            e.currentTarget.style.borderColor = `${accentColor.hex}66`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = 'var(--glass-border)';
          }}
        >
           <div className="max-w-lg relative z-10">
              <h4 className="text-2xl font-black mb-4 uppercase tracking-tight transition-colors duration-500 text-slate-900 dark:text-white">{t.rapid}</h4>
              <p className="text-slate-600 dark:text-gray-400 text-sm group-hover:text-slate-900 dark:group-hover:text-gray-300 transition-colors duration-500">
                {t.rapidDesc}
              </p>
           </div>
           <div className="hidden sm:flex space-x-3 relative z-10">
              {[1,2,3,4].map(i => (
                <div 
                  key={i} 
                  className="w-1.5 h-16 rounded-full animate-pulse transition-all duration-500" 
                  style={{ 
                    backgroundColor: i % 2 === 0 ? accentColor.hex : `${accentColor.hex}4d`,
                    animationDelay: `${i*0.2}s` 
                  }}
                ></div>
              ))}
           </div>
           <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{ 
              background: `radial-gradient(circle at center right, rgba(${accentColor.rgb}, 0.1), transparent 70%)`
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default About;