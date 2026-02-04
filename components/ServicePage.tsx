
import React, { useEffect } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Globe, 
  Megaphone, 
  Languages, 
  TrendingUp, 
  Rocket, 
  BrainCircuit,
  LucideIcon,
  Layers,
  Code2,
  Cpu,
  Workflow,
  Zap,
  Target,
  Maximize,
  Clock,
  CheckCircle,
  Share2
} from 'lucide-react';
import { getServices, TRANSLATIONS, ServiceDetail } from '../constants';

const ICON_MAP: Record<string, LucideIcon> = {
  Globe,
  Megaphone,
  Languages,
  TrendingUp,
  Rocket,
  BrainCircuit
};

// Custom ShieldCheck placeholder if not imported correctly from lucide
// Defined before usage in IMPACT_ICON_MAP to prevent block-scoped variable hoisting issues
const ShieldCheck = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>;

const IMPACT_ICON_MAP: Record<string, LucideIcon> = {
  resilience: ShieldCheck,
  optimization: Zap,
  speed: Clock,
  accuracy: CheckCircle,
  growth: Maximize,
  reach: Share2
};

interface ServicePageProps {
  serviceId: number;
  onBack: () => void;
  accentColor: { name: string; hex: string; rgb: string };
  lang: string;
}

const ServicePage: React.FC<ServicePageProps> = ({ serviceId, onBack, accentColor, lang }) => {
  const services = getServices(lang);
  const service = services.find(s => s.id === serviceId) as ServiceDetail;
  const t = TRANSLATIONS[lang].services;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) return null;

  const IconComponent = ICON_MAP[service.iconName || 'Globe'];

  return (
    <div className="min-h-screen pt-32 pb-24 overflow-hidden" style={{ '--tw-selection-bg': `rgba(${accentColor.rgb}, 0.3)` } as any}>
      {/* Background Ambience Patterns */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-[0.05] dark:opacity-[0.03]">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke={accentColor.hex} strokeWidth="0.1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] dark:opacity-[0.05] -z-20"
        style={{ 
          background: `radial-gradient(circle at 50% 50%, ${accentColor.hex} 0%, transparent 70%)` 
        }}
      ></div>

      <div className="px-6 max-w-7xl mx-auto">
        {/* Navigation */}
        <button 
          onClick={onBack}
          className="group flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all mb-16"
        >
          <div className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center transition-all group-hover:scale-110" style={{ borderColor: 'var(--glass-border)' }}>
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          </div>
          <span>{t.return}</span>
        </button>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center space-x-4 mb-8">
              <div 
                className="w-16 h-16 rounded-[1.5rem] flex items-center justify-center border transition-all duration-700 shadow-xl"
                style={{ 
                  backgroundColor: `${accentColor.hex}1a`,
                  borderColor: `${accentColor.hex}33`,
                  boxShadow: `0 0 30px rgba(${accentColor.rgb}, 0.1)`
                }}
              >
                <IconComponent size={32} style={{ color: accentColor.hex }} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 dark:text-gray-500">{service.company}</span>
                <span className="text-[10px] font-mono" style={{ color: accentColor.hex }}>{service.period}</span>
              </div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none uppercase text-slate-900 dark:text-white mb-10 reveal">
              {service.role.split(' ').map((word, i) => (
                <React.Fragment key={i}>
                  {i === 1 ? <span style={{ color: accentColor.hex }}>{word}</span> : word}{' '}
                </React.Fragment>
              ))}
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-400 leading-relaxed font-light reveal delay-100 max-w-2xl mb-12">
              {service.strategicGoal}
            </p>

            <div className="flex flex-wrap gap-3 reveal delay-200">
              {service.stack.map((tech) => (
                <div key={tech} className="px-5 py-2.5 glass rounded-xl border border-slate-200 dark:border-white/5 flex items-center space-x-2 group transition-all cursor-default" style={{ borderColor: 'var(--glass-border)' }}>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor.hex }}></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-gray-400 group-hover:text-slate-900 dark:group-hover:text-white">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="glass rounded-[3rem] p-10 border border-slate-200 dark:border-white/10 relative z-10 overflow-hidden group shadow-xl">
               <div className="absolute inset-0 opacity-10" style={{ background: `linear-gradient(to bottom right, ${accentColor.hex}, transparent)` }}></div>
               <div className="relative z-10 space-y-8">
                  <div className="space-y-4">
                     <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 block">{t.analysis}</span>
                     {service.metrics.map(metric => (
                       <div key={metric.label} className="flex justify-between items-center bg-white/40 dark:bg-white/5 rounded-2xl px-6 py-5 border border-slate-200 dark:border-white/5 transition-all">
                          <span className="text-xs text-slate-500 dark:text-gray-400 font-medium uppercase tracking-tighter">{metric.label}</span>
                          <span className="text-xs font-black" style={{ color: metric.color }}>{metric.val}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
            {/* Ambient Background Glow */}
            <div 
              className="absolute -top-10 -right-10 w-64 h-64 blur-[100px] opacity-10 dark:opacity-20 rounded-full pointer-events-none"
              style={{ backgroundColor: accentColor.hex }}
            ></div>
          </div>
        </div>

        {/* Process & Methodology */}
        <div className="mb-32">
          <div className="mb-16 flex items-center space-x-6">
            <div className="h-px bg-slate-200 dark:bg-white/10 flex-1"></div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 dark:text-gray-500 whitespace-nowrap">{t.protocol}</h2>
            <div className="h-px bg-slate-200 dark:bg-white/10 flex-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {service.process.map((step, idx) => (
              <div 
                key={step.step} 
                className="glass rounded-[2rem] p-8 border border-slate-200 dark:border-white/5 group transition-all reveal"
                style={{ 
                  transitionDelay: `${idx * 150}ms`,
                  borderColor: 'var(--glass-border)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 30px rgba(${accentColor.rgb}, 0.15)`;
                  e.currentTarget.style.borderColor = `${accentColor.hex}66`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'var(--glass-border)';
                }}
              >
                <div className="text-4xl font-black mb-6 opacity-10 group-hover:opacity-100 transition-opacity duration-700" style={{ color: accentColor.hex }}>{step.step}</div>
                <h4 className="text-lg font-black uppercase tracking-tight mb-3 text-slate-900 dark:text-white transition-colors" style={{ color: 'var(--text-main)' }}>{step.label}</h4>
                <p className="text-sm text-slate-500 dark:text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Deep Dive */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
           <div 
              className="glass rounded-[2.5rem] p-12 border border-slate-200 dark:border-white/10 reveal relative overflow-hidden transition-all"
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 40px rgba(${accentColor.rgb}, 0.15)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
              }}
           >
              <div className="absolute top-0 left-0 w-2 h-full" style={{ backgroundColor: accentColor.hex }}></div>
              <h3 className="text-3xl font-black mb-10 uppercase tracking-tight text-slate-900 dark:text-white flex items-center">
                <Code2 className="mr-4" style={{ color: accentColor.hex }} />
                {t.coreStack}
              </h3>
              <div className="space-y-8">
                {service.description.map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-6 group">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all"
                      style={{ 
                        backgroundColor: `${accentColor.hex}1a`,
                        border: `1px solid ${accentColor.hex}1a`
                      }}
                    >
                      <CheckCircle2 size={18} style={{ color: accentColor.hex }} />
                    </div>
                    <p className="text-slate-600 dark:text-gray-400 leading-relaxed pt-1 text-sm">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
           </div>

           <div 
              className="glass rounded-[2.5rem] p-12 border border-slate-200 dark:border-white/10 reveal delay-100 transition-all"
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 40px rgba(${accentColor.rgb}, 0.15)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
              }}
           >
              <h3 className="text-3xl font-black mb-10 uppercase tracking-tight text-slate-900 dark:text-white flex items-center">
                <Workflow className="mr-4" style={{ color: accentColor.hex }} />
                {t.impact}
              </h3>
              <p className="text-slate-500 dark:text-gray-500 mb-10 leading-relaxed">
                {service.strategicGoal}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.impactPoints.map((point, idx) => {
                  const ImpactIcon = IMPACT_ICON_MAP[point.icon] || Layers;
                  return (
                    <div key={idx} className="p-8 bg-white/40 dark:bg-white/5 rounded-[2rem] border border-slate-200 dark:border-white/5 group">
                       <ImpactIcon size={24} className="mb-4 transition-transform group-hover:scale-110" style={{ color: accentColor.hex }} />
                       <h4 className="text-xs font-black uppercase text-slate-900 dark:text-white mb-2">{point.label}</h4>
                       <p className="text-[10px] text-slate-500 dark:text-gray-500 leading-relaxed uppercase tracking-widest">{point.desc}</p>
                    </div>
                  );
                })}
              </div>
           </div>
        </div>

        {/* Call to Action */}
        <section className="text-center reveal">
          <div 
            className="glass rounded-[4rem] p-20 border max-w-5xl mx-auto relative overflow-hidden group shadow-2xl"
            style={{ 
              borderColor: `${accentColor.hex}33`,
              boxShadow: `0 30px 100px rgba(0,0,0,0.1)`
            }}
          >
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-1000" style={{ backgroundColor: accentColor.hex }}></div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-slate-900 dark:text-white mb-10 relative z-10">
              {t.cta}
            </h2>
            <button 
              onClick={() => {
                const el = document.getElementById('contact');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-14 py-7 text-white dark:text-black rounded-full font-black text-xs tracking-[0.4em] uppercase hover:scale-105 active:scale-95 transition-all shadow-2xl relative z-10"
              style={{ 
                backgroundColor: accentColor.hex,
                boxShadow: `0 20px 40px rgba(${accentColor.rgb}, 0.3)`
              }}
            >
              {t.ctaBtn}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServicePage;
