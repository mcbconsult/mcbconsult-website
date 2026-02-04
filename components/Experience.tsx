
import React from 'react';
import { getServices, TRANSLATIONS } from '../constants';
import { 
  ChevronRight, 
  Globe, 
  Megaphone, 
  Languages, 
  TrendingUp, 
  Rocket, 
  BrainCircuit,
  LucideIcon
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Globe,
  Megaphone,
  Languages,
  TrendingUp,
  Rocket,
  BrainCircuit
};

interface ExperienceProps {
  onServiceSelect: (id: number) => void;
  lang: string;
  accentColor: { name: string; hex: string; rgb: string };
}

const Experience: React.FC<ExperienceProps> = ({ onServiceSelect, lang, accentColor }) => {
  const services = getServices(lang);
  const t = TRANSLATIONS[lang].services;

  return (
    <div className="py-32 px-6 max-w-[1400px] mx-auto">
      <div className="mb-20 reveal text-center lg:text-left">
        <h2 className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: accentColor.hex }}>{t.tag}</h2>
        <h3 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-slate-900 dark:text-white leading-none">
          {t.title}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, idx) => {
          const IconComponent = ICON_MAP[service.iconName || 'Globe'];
          
          return (
            <div 
              key={service.id} 
              className={`group relative p-8 glass rounded-[2.5rem] hover:bg-white/[0.02] hover:translate-y-[-10px] transition-all duration-700 border border-slate-200 dark:border-white/10 overflow-hidden reveal`}
              style={{ 
                transitionDelay: `${idx * 100}ms`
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
              {/* Card Header: Icon & Arrow */}
              <div className="flex items-center justify-between mb-8 relative z-10">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-sm"
                  style={{ 
                    backgroundColor: `${accentColor.hex}1a`,
                    color: accentColor.hex
                  }}
                >
                  <IconComponent size={24} />
                </div>
                
                {/* Arrow Button - EXCLUSIVE NAVIGATION TRIGGER */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onServiceSelect(service.id);
                  }}
                  className="w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center transition-all duration-700 hover:scale-125 bg-transparent hover:bg-white/5 active:scale-95 z-20"
                  style={{ 
                    borderColor: 'var(--glass-border)',
                  }}
                  aria-label="View Service Details"
                >
                  <ChevronRight 
                    size={22} 
                    className="text-slate-400 dark:text-gray-500 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-45" 
                    style={{ color: accentColor.hex, opacity: 0.8 }}
                  />
                </button>
              </div>

              {/* Card Content: Titles */}
              <div className="mb-8 relative z-10">
                <h4 className="text-xl md:text-2xl font-black tracking-tight mb-1 transition-colors uppercase text-slate-900 dark:text-white group-hover:opacity-80">
                  {service.role}
                </h4>
                <div className="text-[9px] font-black text-slate-500 dark:text-gray-500 tracking-[0.2em] uppercase">
                  {service.company} • {service.period}
                </div>
              </div>
              
              {/* Bullet Points */}
              <ul className="space-y-3 border-t border-slate-200 dark:border-white/5 pt-8 relative z-10">
                {service.description.map((item, i) => (
                  <li key={i} className="flex items-start text-slate-600 dark:text-gray-400 text-[13px] leading-relaxed group-hover:text-slate-900 dark:group-hover:text-gray-300 transition-colors">
                    <div 
                      className="w-1.5 h-1.5 rounded-full mt-1.5 mr-3 shrink-0 transition-all"
                      style={{ 
                        backgroundColor: accentColor.hex,
                        boxShadow: `0 0 8px rgba(${accentColor.rgb}, 0.6)`
                      }}
                    ></div>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Neon glow effect on card hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[2.5rem]"
                style={{ 
                  background: `radial-gradient(circle at top right, rgba(${accentColor.rgb}, 0.1), transparent 70%)`,
                }}
              ></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
