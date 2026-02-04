
import React from 'react';
import { 
  ArrowLeft, 
  Cpu, 
  Globe, 
  Shield, 
  Zap, 
  Github, 
  Linkedin, 
  Twitter,
  TrendingUp,
  User,
  LucideIcon,
  ShieldCheck,
  Rocket
} from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface AboutPageProps {
  onBack: () => void;
  accentColor: { name: string; hex: string; rgb: string };
  lang: string;
}

const TEAM_MEMBERS = [
  {
    name: "Cem B.",
    role: "Founder",
    bio: "Strategic architect and visionary lead, orchestrating the intersection of business intelligence and high-fidelity digital infrastructure.",
    icon: ShieldCheck,
    socials: { twitter: "#", linkedin: "#", github: "#" }
  },
  {
    name: "Kylian V. D. M.",
    role: "Co-founder + Marketing responsable",
    bio: "Growth engineering specialist focused on algorithmic resonance, global brand positioning, and tactical market expansion.",
    icon: Rocket,
    socials: { twitter: "#", linkedin: "#", github: "#" }
  }
];

const AboutPage: React.FC<AboutPageProps> = ({ onBack, accentColor, lang }) => {
  const t = TRANSLATIONS[lang].aboutPage;

  const handleStartDiscovery = () => {
    onBack();
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-16 md:pb-24 relative">
      {/* Background Ambience */}
      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] dark:opacity-[0.05] -z-10"
        style={{ 
          background: `radial-gradient(circle at 50% 50%, ${accentColor.hex} 0%, transparent 70%)` 
        }}
      ></div>

      <div className="px-4 sm:px-6 max-w-7xl mx-auto mb-20 md:mb-32 relative z-10">
        <button 
          onClick={onBack}
          className="group flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all mb-10 md:mb-12 relative z-20"
        >
          <div 
            className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center transition-all group-hover:scale-110" 
            style={{ borderColor: 'var(--glass-border)' }}
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          </div>
          <span>{t.return}</span>
        </button>

        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10vw] font-black tracking-tighter leading-[0.9] md:leading-[0.85] uppercase text-slate-900 dark:text-white mb-8 md:mb-10 reveal">
          {t.title1} <br/>
          <span className="text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, ${accentColor.hex}, #f472b6, #10b981)` }}>{t.titleAccent}</span> <br/>
          {t.title2}
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-end">
          <p className="text-lg md:text-2xl lg:text-3xl text-slate-600 dark:text-gray-400 leading-relaxed font-light reveal delay-100">
            {t.desc}
          </p>
          <div className="flex flex-col space-y-4 text-[9px] sm:text-[10px] font-mono tracking-widest text-slate-400 dark:text-gray-600 uppercase reveal delay-200">
             <div className="flex justify-between border-b border-slate-200 dark:border-white/5 pb-2">
                <span>{t.stats.established}</span>
                <span>2021.MMXXI</span>
             </div>
             <div className="flex justify-between border-b border-slate-200 dark:border-white/5 pb-2">
                <span>{t.stats.hq}</span>
                <span>{t.stats.hqVal}</span>
             </div>
             <div className="flex justify-between border-b border-slate-200 dark:border-white/5 pb-2">
                <span>{t.stats.modality}</span>
                <span>{t.stats.modalityVal}</span>
             </div>
          </div>
        </div>
      </div>

      {/* Philosophy / Vision Segment */}
      <section className="py-24 md:py-40 px-4 sm:px-6 bg-slate-900 dark:bg-black/60 border-y border-slate-200/5 dark:border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          <div className="reveal">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] mb-8 md:mb-12" style={{ color: accentColor.hex }}>{t.vision.tag}</h2>
            <div className="space-y-12 md:space-y-16">
              <div>
                <span className="text-4xl sm:text-6xl font-black text-white/5 block mb-4 select-none uppercase">{t.vision.visionTitle}</span>
                <p className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase leading-tight">
                  {t.vision.visionText}
                </p>
              </div>
              <div className="h-px w-24 md:w-32 bg-white/10"></div>
              <div>
                <span className="text-4xl sm:text-6xl font-black text-white/5 block mb-4 select-none uppercase">{t.vision.missionTitle}</span>
                <p className="text-lg md:text-xl lg:text-2xl text-slate-300 leading-relaxed font-medium">
                  {t.vision.missionText}
                </p>
              </div>
            </div>
          </div>
          <div className="relative hidden lg:flex items-center justify-center reveal delay-200">
             <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent blur-3xl rounded-full pointer-events-none"></div>
             <div className="relative w-full aspect-square glass bg-white/5 rounded-[4rem] border border-white/10 flex items-center justify-center group overflow-hidden shadow-2xl">
                <Zap size={120} style={{ color: accentColor.hex }} className="animate-pulse" />
             </div>
          </div>
        </div>
      </section>

      {/* Team Collective - ACTION CARD DESIGN */}
      <section className="py-20 md:py-32 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
             <div className="reveal">
                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] mb-4" style={{ color: accentColor.hex }}>{t.collective.tag}</h2>
                <h3 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-none mb-6">{t.collective.title}</h3>
             </div>
             <p className="text-slate-500 dark:text-gray-500 text-base md:text-lg reveal delay-100 px-4">
               {t.collective.desc}
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {TEAM_MEMBERS.map((member, idx) => {
              const Icon = member.icon;
              return (
                <div 
                  key={idx} 
                  className="group relative glass rounded-[2.5rem] border border-slate-200 dark:border-white/5 transition-all duration-700 reveal hover:shadow-2xl overflow-hidden" 
                  style={{ transitionDelay: `${idx * 150}ms`, borderColor: 'var(--glass-border)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 40px 100px rgba(${accentColor.rgb}, 0.15)`;
                    e.currentTarget.style.borderColor = `${accentColor.hex}44`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = 'var(--glass-border)';
                  }}
                >
                  {/* Card Background Glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-1000" style={{ backgroundColor: accentColor.hex }}></div>
                  
                  <div className="p-8 md:p-12 relative z-10">
                    <div className="flex items-start justify-between mb-10">
                      <div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg border border-white/10"
                        style={{ backgroundColor: `${accentColor.hex}1a`, color: accentColor.hex }}
                      >
                         <Icon size={32} />
                      </div>
                      
                      <div className="flex space-x-2">
                        <a href={member.socials.linkedin} className="w-10 h-10 rounded-full glass border border-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-all hover:scale-110">
                          <Linkedin size={16} />
                        </a>
                        <a href={member.socials.twitter} className="w-10 h-10 rounded-full glass border border-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-all hover:scale-110">
                          <Twitter size={16} />
                        </a>
                      </div>
                    </div>

                    <div className="mb-8">
                       <h4 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none mb-3">
                        {member.name}
                       </h4>
                       <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: accentColor.hex }}>
                          {member.role}
                        </span>
                       </div>
                    </div>

                    <p className="text-slate-600 dark:text-gray-400 text-base leading-relaxed font-light">
                      {member.bio}
                    </p>
                  </div>

                  {/* Bottom Accents */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 transition-all duration-700 w-0 group-hover:w-full" style={{ backgroundColor: accentColor.hex }}></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 py-24 md:py-32 text-center reveal">
        <div 
          className="glass rounded-[2.5rem] sm:rounded-[4rem] p-10 sm:p-16 md:p-20 border border-slate-200 dark:border-white/10 max-w-5xl mx-auto relative overflow-hidden group shadow-2xl"
          style={{ borderColor: `${accentColor.hex}33` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter uppercase text-slate-900 dark:text-white mb-8 md:mb-10 relative z-10 leading-none">
            {t.cta.title} <span style={{ color: accentColor.hex }}>{t.cta.titleAccent}</span> {t.cta.title2}
          </h2>
          <button 
            onClick={handleStartDiscovery}
            className="px-10 md:px-12 py-5 md:py-6 text-white dark:text-black rounded-full font-black text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase hover:scale-105 active:scale-95 transition-all shadow-2xl relative z-10"
            style={{ 
              backgroundColor: accentColor.hex,
              boxShadow: `0 20px 40px rgba(${accentColor.rgb}, 0.3)`
            }}
          >
            {t.cta.btn}
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
