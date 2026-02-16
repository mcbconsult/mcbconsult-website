
import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import ServicePage from './components/ServicePage';
import LoadingScreen from './components/LoadingScreen';
import FAQ from './components/FAQ';
import PrivacyPolicy from './components/PrivacyPolicy';
import CookiesPolicy from './components/CookiesPolicy';
import TermsConditions from './components/TermsConditions';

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

export type ViewState = 'home' | 'about' | 'service' | 'faq' | 'privacy' | 'cookies' | 'terms';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [activeServiceId, setActiveServiceId] = useState<number | null>(null);
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('mcb-theme');
    return saved !== 'light';
  });
  
  const [accentColor, setAccentColor] = useState(() => {
    const saved = localStorage.getItem('mcb-accent');
    return THEME_COLORS.find(c => c.hex === saved) || THEME_COLORS[4];
  });
  
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('mcb-lang');
    return LANGUAGES.find(l => l.code === saved) || LANGUAGES[0];
  });

  // Dynamic SEO Manager
  useEffect(() => {
    const titles: Record<ViewState, string> = {
      home: 'MCB Digital | Engineering High-Performance Digital Ecosystems',
      about: 'About MCB Digital | Collective Intelligence',
      service: 'Our Solutions | Specialized Strategic Engineering',
      faq: 'FAQ | Query Resolution Node',
      privacy: 'Privacy Protocol | Data Security',
      cookies: 'Cookie Manifest | Transparency',
      terms: 'Service Protocol | Terms & Conditions'
    };

    const suffix = language.code !== 'EN' ? ` | ${language.name}` : '';
    document.title = (titles[currentView] || titles.home) + suffix;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      const descriptions: Record<ViewState, string> = {
        home: 'MCB Digital is a premium software agency in Brussels specializing in digital architecture and AI integrations.',
        about: 'Meet the architects of the future. MCB Digital is a strategic engineering firm operating at the intersection of design and cognitive computing.',
        service: 'Explore our strategic digital solutions including AI automation, high-performance web systems, and user acquisition.',
        faq: 'Find answers to common questions about our deployment protocols, budget ranges, and AI integrations.',
        privacy: 'Our privacy protocol ensures your business entity data remains secure and encrypted.',
        cookies: 'Transparency regarding our minimal tracking and essential cookie usage.',
        terms: 'General terms and conditions for our strategic partnerships and architectural handshakes.'
      };
      metaDescription.setAttribute('content', descriptions[currentView] || descriptions.home);
    }
  }, [currentView, language]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mcb-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mcb-theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    document.documentElement.style.setProperty('--theme-primary', accentColor.hex);
    document.documentElement.style.setProperty('--theme-primary-rgb', accentColor.rgb);
    localStorage.setItem('mcb-accent', accentColor.hex);
  }, [accentColor]);

  useEffect(() => {
    localStorage.setItem('mcb-lang', language.code);
  }, [language]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/about') {
        setCurrentView('about');
      } else if (hash === '#/faq') {
        setCurrentView('faq');
      } else if (hash === '#/privacy') {
        setCurrentView('privacy');
      } else if (hash === '#/cookies') {
        setCurrentView('cookies');
      } else if (hash === '#/terms') {
        setCurrentView('terms');
      } else if (hash.startsWith('#/services/')) {
        const id = parseInt(hash.split('/').pop() || '0');
        setActiveServiceId(id);
        setCurrentView('service');
      } else {
        setCurrentView('home');
        setActiveServiceId(null);
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const observerOptions = { 
      threshold: 0.1, 
      rootMargin: '0px' 
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        } else {
          entry.target.classList.remove('active');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements.forEach((el) => observer.observe(el));
    
    return () => observer.disconnect();
  }, [currentView, activeServiceId, isLoading]);

  const navigateTo = (view: ViewState | 'home') => {
    if (view === 'home') {
      window.location.hash = '#/';
    } else {
      window.location.hash = `#/${view}`;
    }
  };

  const handleServiceSelect = (id: number) => {
    window.location.hash = `#/services/${id}`;
  };

  const marqueeText = language.code === 'TR' ? 'Bu web sitesi yakında yayında olacak! • Yüksek Performanslı Dijital Ekosistemler Mimarlığı' : language.code === 'FR' ? 'Ce site web sera bientôt lancé ! • Architecture d\'Écosystèmes Numériques Haute Performance' : language.code === 'NL' ? 'Deze website zal binnenkort gelanceerd worden! • Architectuur van Hoogwaardige Dijital Ekosistemler' : 'This website will be launching soon! • Architecting High Performance Digital Ecosystems';

  if (isLoading) {
    return <LoadingScreen accentColor={accentColor} isDarkMode={isDarkMode} />;
  }

  return (
    <div className="relative animate-[fade-in_1s_ease-out]" style={{ '--tw-selection-bg': `rgba(${accentColor.rgb}, 0.3)` } as any}>
      <style>{`
        ::selection { background-color: rgba(${accentColor.rgb}, 0.3) !important; }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
      
      <div 
        className="w-full py-3 border-b overflow-hidden relative z-[60] backdrop-blur-md"
        style={{ 
          backgroundColor: `${accentColor.hex}1a`,
          borderColor: `${accentColor.hex}1a`
        }}
      >
        <div className="animate-marquee inline-block">
          <span className="text-xs md:text-sm font-black uppercase tracking-[0.4em] mx-10" style={{ color: accentColor.hex }}>
            {marqueeText} • MCB Digital Global Deployment • 
          </span>
          <span className="text-xs md:text-sm font-black uppercase tracking-[0.4em] mx-10" style={{ color: accentColor.hex }}>
            {marqueeText} • MCB Digital Global Deployment • 
          </span>
        </div>
      </div>

      <Navbar 
        onNavigate={(view) => navigateTo(view as ViewState)} 
        currentView={currentView === 'about' ? 'about' : 'home'}
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode(!isDarkMode)}
        accentColor={accentColor}
        setAccentColor={setAccentColor}
        language={language}
        setLanguage={setLanguage}
      />
      
      <main className="transition-opacity duration-500 min-h-screen">
        {currentView === 'home' && (
          <>
            <section id="hero" className="reveal">
              <Hero accentColor={accentColor} lang={language.code} />
            </section>
            
            <section id="about-teaser" className="reveal">
              <About lang={language.code} accentColor={accentColor} />
            </section>
            
            <section id="projects" className="reveal">
              <Projects lang={language.code} accentColor={accentColor} />
            </section>
            
            <section id="experience" className="reveal">
              <Experience onServiceSelect={handleServiceSelect} lang={language.code} accentColor={accentColor} />
            </section>
            
            <section id="contact" className="reveal">
              <Contact lang={language.code} />
            </section>
          </>
        )}
        
        {currentView === 'about' && (
          <AboutPage onBack={() => navigateTo('home')} accentColor={accentColor} lang={language.code} />
        )}

        {currentView === 'service' && activeServiceId && (
          <ServicePage 
            serviceId={activeServiceId} 
            onBack={() => navigateTo('home')} 
            accentColor={accentColor} 
            lang={language.code}
          />
        )}

        {currentView === 'faq' && (
          <FAQ onBack={() => navigateTo('home')} accentColor={accentColor} lang={language.code} />
        )}

        {currentView === 'privacy' && (
          <PrivacyPolicy onBack={() => navigateTo('home')} accentColor={accentColor} lang={language.code} />
        )}

        {currentView === 'cookies' && (
          <CookiesPolicy onBack={() => navigateTo('home')} accentColor={accentColor} lang={language.code} />
        )}

        {currentView === 'terms' && (
          <TermsConditions onBack={() => navigateTo('home')} accentColor={accentColor} lang={language.code} />
        )}
      </main>

      <Footer 
        lang={language.code} 
        accentColor={accentColor} 
        onNavigate={navigateTo}
        currentView={currentView}
      />
      <Analytics />
    </div>
  );
};

export default App;
