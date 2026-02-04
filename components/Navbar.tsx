
import React, { useState } from 'react';
import { Menu, X, Palette, Languages, Check, Sun, Moon, ArrowRight } from 'lucide-react';
import { TRANSLATIONS, SOCIAL_LINKS } from '../constants';

const THEME_COLORS = [
  { name: 'Red', hex: '#ef4444', rgb: '239, 68, 68' },
  { name: 'Yellow', hex: '#f59e0b', rgb: '245, 158, 11' },
  { name: 'Orange', hex: '#f97316', rgb: '249, 115, 22' },
  { name: 'Blue', hex: '#3b82f6', rgb: '59, 130, 246' },
  { name: 'Purple', hex: '#8b5cf6', rgb: '139, 92, 246' },
];

const LANGUAGES = [
  { code: 'EN', name: 'English' },
  { code: 'TR', name: 'Türkçe' },
  { code: 'FR', name: 'Français' },
  { code: 'NL', name: 'Nederlands' },
];

interface NavbarProps {
  onNavigate: (view: 'home' | 'about') => void;
  currentView: 'home' | 'about';
  isDarkMode: boolean;
  toggleTheme: () => void;
  accentColor: { name: string; hex: string; rgb: string };
  setAccentColor: (color: typeof THEME_COLORS[0]) => void;
  language: { code: string; name: string };
  setLanguage: (lang: typeof LANGUAGES[0]) => void;
}

const PremiumLogo = ({ accentColor }: { accentColor: string }) => (
  <div className="relative group/logo-container w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
    <style>{`
      @keyframes logo-shimmer {
        0% { transform: translateX(-150%) skewX(-20deg); }
        100% { transform: translateX(150%) skewX(-20deg); }
      }
      @keyframes core-pulse {
        0%, 100% { transform: scale(1) rotate(45deg); opacity: 1; }
        50% { transform: scale(0.85) rotate(45deg); opacity: 0.8; }
      }
      .logo-node {
        transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .group\/logo-container:hover .logo-node-1 { transform: translate(-4px, -4px) scale(0.5); }
      .group\/logo-container:hover .logo-node-2 { transform: translate(4px, -4px) scale(0.5); }
      .group\/logo-container:hover .logo-node-3 { transform: translate(4px, 4px) scale(0.5); }
      .group\/logo-container:hover .logo-node-4 { transform: translate(-4px, 4px) scale(0.5); }
      .group\/logo-container:hover .logo-core { transform: scale(1.2) rotate(225deg); }
    `}</style>
    
    <div className="absolute inset-0 rounded-xl sm:rounded-2xl border border-white/20 overflow-hidden shadow-2xl transition-all duration-500 group-hover/logo-container:shadow-[0_0_30px_rgba(var(--theme-primary-rgb),0.4)]" style={{ backgroundColor: accentColor }}>
      {/* Background Shimmer */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full animate-[logo-shimmer_3s_infinite]"></div>
      
      {/* SVG Elements */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-6 h-6 sm:w-8 sm:h-8">
          {/* Orbits */}
          <rect className="logo-node logo-node-1" x="10" y="10" width="20" height="20" fill="white" fillOpacity="0.4" rx="4" />
          <rect className="logo-node logo-node-2" x="70" y="10" width="20" height="20" fill="white" fillOpacity="0.4" rx="4" />
          <rect className="logo-node logo-node-3" x="70" y="70" width="20" height="20" fill="white" fillOpacity="0.4" rx="4" />
          <rect className="logo-node logo-node-4" x="10" y="70" width="20" height="20" fill="white" fillOpacity="0.4" rx="4" />
          
          {/* Core */}
          <rect 
            className="logo-core origin-center transition-all duration-1000 ease-in-out" 
            x="32" y="32" width="36" height="36" 
            fill="white" rx="6"
            style={{ animation: 'core-pulse 3s ease-in-out infinite' }}
          />
        </svg>
      </div>
    </div>
  </div>
);

const Navbar: React.FC<NavbarProps> = ({ 
  onNavigate, 
  currentView, 
  isDarkMode, 
  toggleTheme, 
  accentColor, 
  setAccentColor,
  language,
  setLanguage
}) => {
  const t = TRANSLATIONS[language.code].nav;
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.home, view: 'home', href: '#hero' },
    { name: t.about, view: 'about', href: '#/about' },
    { name: t.portfolio, view: 'home', href: '#projects' },
    { name: t.services, view: 'home', href: '#experience' },
  ];

  const handleLinkClick = (e: React.MouseEvent, link: any) => {
    if (link.view !== currentView) {
      onNavigate(link.view as 'home' | 'about');
    }
    
    if (link.view === 'home' && link.href.startsWith('#')) {
      const sectionId = link.href.substring(1);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-6 left-0 right-0 z-50 px-4 pointer-events-none">
        <div className={`mx-auto max-w-[1300px] w-full transition-all duration-500 pointer-events-auto ${
          isScrolled ? 'translate-y-0' : 'translate-y-2'
        }`}>
          <div className={`relative flex items-center justify-between px-5 py-2.5 sm:px-8 sm:py-4 rounded-[2rem] border transition-all duration-500 shadow-2xl ${
            isScrolled 
              ? 'glass border-white/20 dark:border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.4)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.8)]' 
              : 'glass bg-white/20 dark:bg-black/20 border-white/10 dark:border-white/10 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)]'
          }`}>
            <button 
              onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }} 
              className="flex items-center space-x-4 group transition-transform duration-300"
            >
              <PremiumLogo accentColor={accentColor.hex} />
              <span className="hidden lg:block tracking-[0.5em] text-[12px] font-black uppercase text-slate-900 dark:text-white/90 transition-all duration-500 group-hover:tracking-[0.7em] group-hover:opacity-70">
                MCB DIGITAL
              </span>
            </button>

            <div className="flex items-center space-x-1 sm:space-x-4">
              {/* Desktop Links */}
              <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={(e) => handleLinkClick(e, link)}
                    className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 relative group/link ${
                      (currentView === link.view && link.view === 'about') || (currentView === 'home' && link.view === 'home' && link.href === '#hero')
                        ? 'text-slate-900 dark:text-white' 
                        : 'text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                      ((currentView === link.view && link.view === 'about') || (currentView === 'home' && link.view === 'home' && link.href === '#hero')) ? 'w-full' : 'w-0 group-hover/link:w-full'
                    }`} style={{ backgroundColor: accentColor.hex }}></span>
                  </button>
                ))}
              </div>

              {/* Action Icons (Desktop) */}
              <div className="hidden md:flex items-center space-x-1 sm:space-x-2">
                <button onClick={toggleTheme} className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                  {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <div className="relative">
                  <button onClick={() => { setShowLanguagePicker(!showLanguagePicker); setShowColorPicker(false); }} className="px-3 h-10 rounded-full flex items-center space-x-2 text-slate-500 hover:text-slate-900 dark:hover:text-white">
                    <Languages size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">{language.code}</span>
                  </button>
                  {showLanguagePicker && (
                    <div className="absolute top-[calc(100%+12px)] right-0 glass rounded-2xl border border-slate-200 dark:border-white/10 p-1 min-w-[160px] animate-fade-in-down shadow-xl z-[100]">
                      {LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => { setLanguage(lang); setShowLanguagePicker(false); }}
                          className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all ${
                            language.code === lang.code ? 'bg-slate-100 dark:bg-white/10' : 'hover:bg-slate-50 dark:hover:bg-white/5'
                          }`}
                        >
                          <span className="text-[10px] font-black uppercase tracking-[0.2em]">{lang.name}</span>
                          {language.code === lang.code && <Check size={12} style={{ color: accentColor.hex }} />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button onClick={() => setShowColorPicker(!showColorPicker)} className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white">
                  <Palette size={18} />
                </button>
                {showColorPicker && (
                   <div className="absolute top-[calc(100%+24px)] right-0 glass rounded-full border border-slate-200 p-3 flex items-center space-x-3 animate-fade-in-down shadow-xl z-[100]">
                    {THEME_COLORS.map((color) => (
                      <button key={color.name} onClick={() => { setAccentColor(color); setShowColorPicker(false); }} className="w-6 h-6 rounded-full border border-white/20 transition-all hover:scale-125 shadow-sm" style={{ backgroundColor: color.hex }} />
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Interaction Area */}
              <div className="flex items-center">
                <button
                  onClick={() => {
                    const el = document.getElementById('contact');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hidden sm:block px-6 py-2.5 text-[9px] font-black tracking-[0.2em] rounded-full transition-all bg-slate-900 dark:bg-white text-white dark:text-black uppercase"
                >
                  {t.contact}
                </button>
                <button 
                  className="md:hidden ml-1 text-slate-900 dark:text-white p-2 w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100/50 dark:bg-white/5 active:scale-90 transition-transform"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* COMPACT MINI-MENU (Right-aligned) */}
      <div className={`fixed inset-0 z-[44] md:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/5 dark:bg-black/20 backdrop-blur-[2px]" onClick={() => setIsMobileMenuOpen(false)}></div>
      </div>

      <div 
        className={`fixed top-[88px] right-4 z-[45] md:hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] w-[260px] transform ${
          isMobileMenuOpen 
            ? 'translate-y-0 opacity-100' 
            : '-translate-y-2 opacity-0 pointer-events-none'
        }`}
      >
        <div className="glass bg-white/98 dark:bg-black/95 rounded-[2rem] border border-white/20 dark:border-white/10 p-3 shadow-2xl overflow-hidden">
          {/* Main Navigation */}
          <div className="flex flex-col mb-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={(e) => handleLinkClick(e, link)}
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 active:scale-95 transition-all text-left"
              >
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800 dark:text-white/90">
                  {link.name}
                </span>
                <ArrowRight size={14} className="opacity-30 group-hover:opacity-100" style={{ color: accentColor.hex }} />
              </button>
            ))}
          </div>

          <div className="h-px bg-slate-200 dark:bg-white/10 mb-2"></div>

          {/* Compact Settings Row */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <button 
              onClick={toggleTheme}
              className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5"
            >
              {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
              <span className="text-[9px] font-black uppercase tracking-tighter text-slate-500">{isDarkMode ? 'LIGHT' : 'DARK'}</span>
            </button>
            <div className="relative">
               <button 
                 onClick={() => setShowLanguagePicker(!showLanguagePicker)}
                 className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5"
               >
                 <Languages size={14} />
                 <span className="text-[9px] font-black uppercase tracking-tighter text-slate-500">{language.code}</span>
               </button>
               {showLanguagePicker && (
                  <div className="absolute bottom-full mb-2 right-0 left-0 glass rounded-xl border border-slate-200 dark:border-white/10 p-1 shadow-2xl animate-fade-in-down">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { setLanguage(lang); setShowLanguagePicker(false); }}
                        className={`w-full text-center py-2 rounded-lg text-[9px] font-black uppercase ${language.code === lang.code ? 'bg-slate-200 dark:bg-white/10' : ''}`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
               )}
            </div>
          </div>

          {/* Color Strips */}
          <div className="flex justify-between items-center bg-slate-50 dark:bg-white/5 p-2.5 rounded-xl border border-slate-100 dark:border-white/5 mb-2">
            {THEME_COLORS.map((color) => (
              <button
                key={color.name}
                onClick={() => setAccentColor(color)}
                className={`w-5 h-5 rounded-full transition-all active:scale-75 ${
                  accentColor.hex === color.hex ? 'scale-125 ring-2 ring-slate-900/10 dark:ring-white/20' : 'opacity-50'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>

          {/* Minimal Social Row */}
          <div className="flex items-center justify-center space-x-4 py-2">
             {SOCIAL_LINKS.map((link, idx) => (
               <a key={idx} href={link.href} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-1">
                 {React.cloneElement(link.icon as React.ReactElement, { size: 14 })}
               </a>
             ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
