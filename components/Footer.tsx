
import React, { useState } from 'react';
import { SOCIAL_LINKS, TRANSLATIONS } from '../constants';
import { 
  ArrowUp, 
  ArrowRight
} from 'lucide-react';
import { ViewState } from '../App';

interface FooterProps {
  lang: string;
  accentColor: { name: string; hex: string; rgb: string };
  onNavigate: (view: any) => void;
  currentView: ViewState;
}

const PremiumLogoFooter = ({ accentColor }: { accentColor: string }) => (
  <div className="relative group/footer-logo w-16 h-16 sm:w-24 sm:h-24 flex items-center justify-center">
    <div className="absolute inset-0 rounded-[1.8rem] sm:rounded-[2.2rem] border border-white/20 overflow-hidden shadow-2xl transition-all duration-700 group-hover/footer-logo:shadow-[0_0_50px_rgba(var(--theme-primary-rgb),0.3)]" style={{ backgroundColor: accentColor }}>
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover/footer-logo:translate-x-full transition-transform duration-1000"></div>
      
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-10 h-10 sm:w-16 sm:h-16">
          <style>{`
            .f-logo-node { transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1); }
            .group\/footer-logo:hover .f-node-1 { transform: translate(-8px, -8px) scale(0.6); }
            .group\/footer-logo:hover .f-node-2 { transform: translate(8px, -8px) scale(0.6); }
            .group\/footer-logo:hover .f-node-3 { transform: translate(8px, 8px) scale(0.6); }
            .group\/footer-logo:hover .f-node-4 { transform: translate(-8px, 8px) scale(0.6); }
            .group\/footer-logo:hover .f-logo-core { transform: scale(1.15) rotate(225deg); }
          `}</style>
          <rect className="f-logo-node f-node-1" x="10" y="10" width="20" height="20" fill="white" fillOpacity="0.4" rx="4" />
          <rect className="f-logo-node f-node-2" x="70" y="10" width="20" height="20" fill="white" fillOpacity="0.4" rx="4" />
          <rect className="f-logo-node f-node-3" x="70" y="70" width="20" height="20" fill="white" fillOpacity="0.4" rx="4" />
          <rect className="f-logo-node f-node-4" x="10" y="70" width="20" height="20" fill="white" fillOpacity="0.4" rx="4" />
          <rect 
            className="f-logo-core origin-center transition-all duration-1000 ease-in-out" 
            x="32" y="32" width="36" height="36" 
            fill="white" rx="6"
            style={{ animation: 'core-pulse 3s ease-in-out infinite' }}
          />
        </svg>
      </div>
    </div>
  </div>
);

const Footer: React.FC<FooterProps> = ({ lang, accentColor, onNavigate, currentView }) => {
  const currentYear = new Date().getFullYear();
  const [isNavigating, setIsNavigating] = useState(false);
  const t = TRANSLATIONS[lang].footer;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent, href: string, view: ViewState) => {
    e.preventDefault();
    if (view !== currentView) {
      onNavigate(view);
    }
    
    if (href.startsWith('#') && !href.startsWith('#/')) {
      const sectionId = href.substring(1);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else if (view === 'home') {
          // If we just navigated to home, the element might not be there yet
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const pagesLinks = [
    { name: TRANSLATIONS[lang].nav.home, href: '#hero', view: 'home' as ViewState },
    { name: TRANSLATIONS[lang].nav.about, href: '#/about', view: 'about' as ViewState },
    { name: TRANSLATIONS[lang].nav.portfolio, href: '#projects', view: 'home' as ViewState },
    { name: TRANSLATIONS[lang].nav.services, href: '#experience', view: 'home' as ViewState },
  ];

  const communicationLinks = [
    { name: t.links.aboutBrand, href: '#/about', view: 'about' as ViewState },
    { name: t.links.insights, href: '#hero', view: 'home' as ViewState },
    { name: t.links.faq, href: '#/faq', view: 'faq' as ViewState },
    { name: TRANSLATIONS[lang].nav.contact, href: '#contact', view: 'home' as ViewState },
  ];

  const legalLinks = [
    { name: t.links.privacy, href: '#/privacy', view: 'privacy' as ViewState },
    { name: t.links.cookies, href: '#/cookies', view: 'cookies' as ViewState },
    { name: t.links.terms, href: '#/terms', view: 'terms' as ViewState },
  ];

  return (
    <footer 
      className="relative mt-20 md:mt-32 pb-16 px-4 sm:px-6 overflow-hidden"
      onMouseEnter={() => setIsNavigating(true)}
      onMouseLeave={() => setIsNavigating(false)}
    >
      {/* Background ambient glow matching the accent color */}
      <div 
        className={`absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[90%] h-[300px] md:h-[500px] blur-[160px] rounded-full pointer-events-none -z-10 transition-all duration-1000 ${
          isNavigating ? 'opacity-30 scale-110' : 'opacity-10 scale-100'
        }`}
        style={{ backgroundColor: accentColor.hex }}
      ></div>
      
      {/* Main Large Glassmorphic Card */}
      <div className={`max-w-7xl mx-auto glass rounded-[2.5rem] sm:rounded-[4rem] p-8 sm:p-12 md:p-20 border transition-all duration-1000 relative overflow-hidden group/main shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)]`}
      style={{ 
        borderColor: isNavigating ? `${accentColor.hex}88` : 'var(--glass-border)',
        boxShadow: isNavigating ? `0 0 60px rgba(${accentColor.rgb}, 0.15)` : 'none'
      }}>
        {/* Futuristic glowing border overlay */}
        <div className={`absolute inset-0 rounded-[2.5rem] sm:rounded-[4rem] border transition-opacity duration-1000 pointer-events-none ${isNavigating ? 'opacity-100' : 'opacity-30'}`}
             style={{ borderColor: `${accentColor.hex}44`, boxShadow: isNavigating ? `inset 0 0 20px ${accentColor.hex}11` : 'none' }}></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10">
          
          {/* Column 1: Brand & Identity */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col justify-between">
            <div>
              <button 
                onClick={(e) => handleLinkClick(e, '#hero', 'home')}
                className="flex items-center space-x-6 sm:space-x-8 mb-8 md:mb-10 group/logo w-fit text-left"
              >
                <PremiumLogoFooter accentColor={accentColor.hex} />

                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl lg:text-4xl font-black tracking-tighter uppercase text-slate-900 dark:text-white transition-all duration-500 group-hover/logo:opacity-80 group-hover/logo:tracking-widest">
                    MCB DIGITAL
                  </span>
                  <span className="text-[10px] font-mono text-gray-500 dark:text-gray-600 uppercase tracking-[0.4em]">
                    {t.engineering}
                  </span>
                </div>
              </button>
              
              <div className="flex items-center space-x-4 sm:space-x-6">
                {SOCIAL_LINKS.map((link, idx) => (
                  <a 
                    key={idx} 
                    href={link.href} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all duration-500 group/social"
                    aria-label={link.label}
                  >
                    <div 
                      className="absolute inset-0 scale-50 group-hover/social:scale-100 opacity-0 group-hover/social:opacity-100 transition-all duration-500 rounded-xl sm:rounded-2xl"
                      style={{ backgroundColor: `${accentColor.hex}22` }}
                    ></div>
                    <div className="relative z-10 transform transition-all duration-500 group-hover/social:scale-110">
                      {link.icon}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: General */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-900/40 dark:text-white/40 mb-8 sm:mb-10 flex items-center">
              General
            </h4>
            <ul className="space-y-4 sm:space-y-5">
              {pagesLinks.map((item) => (
                <li key={item.name}>
                  <button 
                    onClick={(e) => handleLinkClick(e, item.href, item.view)}
                    className="group flex items-center text-sm text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all duration-300 w-fit text-left"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{item.name}</span>
                    <ArrowRight 
                      size={14} 
                      className="ml-0 w-0 opacity-0 -translate-x-2 group-hover:w-4 group-hover:ml-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" 
                      style={{ color: accentColor.hex }}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-900/40 dark:text-white/40 mb-8 sm:mb-10 flex items-center">
              Company
            </h4>
            <ul className="space-y-4 sm:space-y-5">
              {communicationLinks.map((item) => (
                <li key={item.name}>
                  <button 
                    onClick={(e) => handleLinkClick(e, item.href, item.view)}
                    className="group flex items-center text-sm text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all duration-300 w-fit text-left"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{item.name}</span>
                    <ArrowRight 
                      size={14} 
                      className="ml-0 w-0 opacity-0 -translate-x-2 group-hover:w-4 group-hover:ml-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" 
                      style={{ color: accentColor.hex }}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-900/40 dark:text-white/40 mb-8 sm:mb-10 flex items-center">
              Legal
            </h4>
            <ul className="space-y-4 sm:space-y-5">
              {legalLinks.map((item) => (
                <li key={item.name}>
                  <button 
                    onClick={(e) => handleLinkClick(e, item.href, item.view)}
                    className="group flex items-center text-sm text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all duration-300 w-fit text-left"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{item.name}</span>
                    <ArrowRight 
                      size={14} 
                      className="ml-0 w-0 opacity-0 -translate-x-2 group-hover:w-4 group-hover:ml-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" 
                      style={{ color: accentColor.hex }}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Separator and Bottom Bar */}
        <div className="mt-16 sm:mt-24 pt-8 sm:pt-10 border-t border-slate-900/10 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-10 relative z-10 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-10 text-[10px] sm:text-[11px] font-mono text-gray-500 uppercase tracking-[0.3em]">
            <span>© {currentYear} MCB Digital Global</span>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-slate-900/20 dark:bg-white/20"></span>
            <span>All Nodes Operational</span>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center text-[10px] sm:text-[11px] font-black uppercase tracking-[0.5em] text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all"
          >
            {t.backToTop} 
            <div className="ml-4 sm:ml-6 w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-slate-900/10 dark:border-white/5 flex items-center justify-center group-hover:scale-110 transition-all duration-700 shadow-2xl relative overflow-hidden"
              style={{ 
                borderColor: isNavigating ? `${accentColor.hex}55` : 'rgba(255,255,255,0.05)',
                backgroundColor: isNavigating ? `${accentColor.hex}11` : 'transparent'
              }}>
              <ArrowUp size={20} className="sm:size-[22px] transition-all duration-500 group-hover:-translate-y-2" style={{ color: isNavigating ? accentColor.hex : 'inherit' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000"></div>
            </div>
          </button>
        </div>
      </div>
      
      {/* Massive Background Text Effect */}
      <div className={`mt-16 sm:mt-24 text-center transition-all duration-1000 select-none pointer-events-none transform ${
        isNavigating ? 'opacity-[0.08] translate-y-[-15px]' : 'opacity-[0.02]'
      }`}>
        <span className="text-[14vw] lg:text-[12vw] font-black tracking-tighter uppercase leading-none text-slate-900 dark:text-white block">MCB DIGITAL</span>
      </div>
    </footer>
  );
};

export default Footer;
