
import React, { useState } from 'react';
import { 
  Terminal, 
  Send, 
  Check, 
  ShieldCheck, 
  ArrowRight, 
  ChevronLeft, 
  Globe, 
  Megaphone, 
  Languages, 
  TrendingUp, 
  Rocket, 
  BrainCircuit, 
  ChevronDown 
} from 'lucide-react';
import { TRANSLATIONS } from '../constants';

const SERVICE_OPTIONS = [
  { id: 'web', label: 'Websites & Platforms', icon: <Globe size={18} /> },
  { id: 'branding', label: 'Branding & Social', icon: <Megaphone size={18} /> },
  { id: 'translation', label: 'Translation & Local.', icon: <Languages size={18} /> },
  { id: 'ads', label: 'Performance Marketing', icon: <TrendingUp size={18} /> },
  { id: 'growth', label: 'Growth & Acquisition', icon: <Rocket size={18} /> },
  { id: 'ai', label: 'AI & Automation', icon: <BrainCircuit size={18} /> },
];

const BUDGET_RANGES = [
  '500 - 1.000 €',
  '1.000 - 1.500 €',
  'Project Based'
];

interface ContactProps {
  lang: string;
}

const Contact: React.FC<ContactProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].contact;
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    fullName: '',
    email: '',
    goals: '',
    budget: '',
    selectedServices: [] as string[]
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch("https://formspree.io/f/mnjzkekw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          email: formData.email,
          message: `
            Business Entity: ${formData.businessName}
            Full Name: ${formData.fullName}
            Budget Range: ${formData.budget}
            Selected Services: ${formData.selectedServices.join(", ")}
            Strategic Goals: ${formData.goals}
          `,
          _subject: `New Strategic Inquiry from ${formData.businessName}`,
          // Including individual fields for better Formspree dashboard visibility
          businessName: formData.businessName,
          fullName: formData.fullName,
          budget: formData.budget,
          services: formData.selectedServices.join(", "),
          goals: formData.goals
        })
      });

      if (response.ok) {
        setStatus('sent');
      } else {
        throw new Error("Handshake failed");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus('idle');
      alert("Transmission failed. Please check your connection or contact us directly at info.mcbconsult@gmail.com");
    }
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBudgetSelect = (range: string) => {
    setFormData(prev => ({ ...prev, budget: range }));
  };

  const toggleService = (label: string) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(label)
        ? prev.selectedServices.filter(s => s !== label)
        : [...prev.selectedServices, label]
    }));
  };

  const isStep1Valid = formData.email && formData.fullName;
  const isStep2Valid = formData.selectedServices.length > 0 && formData.budget;
  const isStep3Valid = formData.businessName && formData.goals;

  const getGlowStyles = () => {
    const baseGlow = "transition-all duration-700 shadow-2xl ";
    if (status === 'sending') return baseGlow + "shadow-[0_0_60px_rgba(139,92,246,0.4)] border-violet-500/60";
    if (status === 'sent') return baseGlow + "shadow-[0_0_60px_rgba(34,197,94,0.4)] border-green-500/60";

    const active = isFocused || isHovered;
    const opacity = active ? '0.35' : '0.1';
    const borderOpacity = active ? '0.5' : '0.1';

    switch(step) {
      case 1: return baseGlow + `shadow-[0_0_60px_rgba(var(--theme-primary-rgb),${opacity})] border-violet-500/${borderOpacity}`;
      case 2: return baseGlow + `shadow-[0_0_60px_rgba(var(--theme-primary-rgb),${opacity})] border-fuchsia-500/${borderOpacity}`;
      case 3: return baseGlow + `shadow-[0_0_60px_rgba(var(--theme-primary-rgb),${opacity})] border-cyan-500/${borderOpacity}`;
      default: return baseGlow + "shadow-black/50 border-white/10";
    }
  };

  return (
    <div id="contact" className="py-16 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="mb-12 md:mb-20 reveal text-center lg:text-left">
        <h2 className="text-[10px] font-black tracking-[0.4em] text-violet-500 uppercase mb-4">{t.tag}</h2>
        <h3 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase text-slate-900 dark:text-white leading-none">
          {t.title}
        </h3>
      </div>

      <div 
        className={`glass rounded-[2rem] sm:rounded-[3rem] overflow-hidden border relative group/form ${getGlowStyles()}`}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ borderColor: 'var(--glass-border)' }}
      >
        <div className={`absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none transition-opacity duration-1000 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>

        <div className="bg-white/5 border-b border-slate-200 dark:border-white/10 px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between relative z-10">
          <div className="flex items-center space-x-3">
            <div className="flex space-x-1.5">
              <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-500/40"></div>
              <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-500/40"></div>
              <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-500/40"></div>
            </div>
            <div className="h-4 w-px bg-slate-200 dark:bg-white/10 mx-1.5 sm:mx-2"></div>
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-500 uppercase tracking-widest flex items-center group-hover/form:text-gray-300 transition-colors">
              <Terminal size={12} className="mr-2" /> DISCOVERY_PHASE_{step.toString().padStart(2, '0')}
            </span>
          </div>
          <div className="flex items-center space-x-4 sm:space-x-6">
            <div className="hidden sm:flex items-center text-[9px] text-violet-500/70 font-mono tracking-[0.2em] uppercase">
              Step {step} of 3
            </div>
            <div className="flex items-center text-[9px] sm:text-[10px] font-mono tracking-widest transition-colors duration-700">
              <ShieldCheck size={12} className={`mr-2 ${isHovered ? 'text-violet-500 animate-pulse' : 'text-green-500 opacity-40'}`} /> 
              <span className={isHovered ? 'text-violet-400' : 'text-green-500/50'}>
                {isHovered ? 'ACTIVE' : 'SECURE'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px] md:min-h-[600px] relative z-10">
          <div className="lg:col-span-5 p-8 md:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 bg-white/[0.01]">
            <div className="h-full flex flex-col justify-between">
              <div>
                <h3 className="text-3xl sm:text-4xl font-black mb-6 md:mb-8 leading-none tracking-tighter uppercase transition-all duration-500">
                  {step === 1 && <>Establish <br/><span className="text-violet-500">Connection</span>.</>}
                  {step === 2 && <>Select <br/><span className="text-fuchsia-500">Service Stack</span>.</>}
                  {step === 3 && <>Finalize <br/><span className="text-cyan-500">Vision</span>.</>}
                </h3>
                <p className="text-gray-400 mb-8 md:mb-12 text-base md:text-lg leading-relaxed max-w-sm group-hover/form:text-gray-300 transition-colors duration-700">
                  {step === 1 && "Start the handshake. Who are we partnering with on this journey?"}
                  {step === 2 && "Configure your requirements and budget range to synchronize our strategy."}
                  {step === 3 && "The final layer. Tell us about the entity and the ultimate objectives."}
                </p>
              </div>
              <div className="space-y-4 md:space-y-6 text-[10px] font-mono">
                <div className="flex items-center space-x-4">
                  <span className="text-violet-500 font-bold uppercase tracking-widest w-20 md:w-24">Sequence</span>
                  <div className="flex space-x-2">
                    <div className={`h-1 w-6 sm:w-8 rounded-full transition-all duration-500 ${step >= 1 ? 'bg-violet-500 shadow-[0_0_10px_rgba(var(--theme-primary-rgb),0.5)]' : 'bg-white/10'}`}></div>
                    <div className={`h-1 w-6 sm:w-8 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.5)]' : 'bg-white/10'}`}></div>
                    <div className={`h-1 w-6 sm:w-8 rounded-full transition-all duration-500 ${step >= 3 ? 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'bg-white/10'}`}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 md:p-12 lg:p-16 bg-black/40 relative overflow-hidden flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="h-full flex flex-col justify-center">
              {/* Step 1: Identity */}
              <div className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                step === 1 ? 'translate-x-0 opacity-100 relative z-10' : '-translate-x-full opacity-0 absolute pointer-events-none'
              }`}>
                <div className="space-y-8 md:space-y-10">
                  <div className="group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3 md:mb-4 group-focus-within:text-violet-500 transition-colors">{t.emailNode}</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. hello@mcbdigital.dev"
                      className="w-full bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-4 md:py-5 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.08] transition-all placeholder:text-gray-500"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3 md:mb-4 group-focus-within:text-violet-500 transition-colors">{t.fullName}</label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Alexander Sterling"
                      className="w-full bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-4 md:py-5 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.08] transition-all placeholder:text-gray-500"
                    />
                  </div>
                  <button 
                    type="button" 
                    onClick={nextStep}
                    disabled={!isStep1Valid}
                    className="group flex items-center justify-between w-full py-4 md:py-5 px-6 md:px-8 bg-white text-black rounded-xl md:rounded-2xl font-black text-xs tracking-[0.3em] uppercase hover:bg-violet-500 hover:text-white transition-all duration-500 disabled:opacity-30 disabled:pointer-events-none"
                  >
                    {t.nextConfig}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Step 2: Services & Budget */}
              <div className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                step === 2 ? 'translate-x-0 opacity-100 relative z-10' : (step < 2 ? 'translate-x-full opacity-0 absolute pointer-events-none' : '-translate-x-full opacity-0 absolute pointer-events-none')
              }`}>
                <div className="space-y-6 md:space-y-8">
                  <button type="button" onClick={prevStep} className="flex items-center text-[10px] font-black text-gray-500 hover:text-white transition-colors uppercase tracking-[0.2em] mb-2">
                    <ChevronLeft size={14} className="mr-1" /> {t.backIdentity}
                  </button>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                    {SERVICE_OPTIONS.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => toggleService(svc.label)}
                        className={`group p-4 md:p-5 rounded-xl md:rounded-2xl border transition-all duration-500 text-left flex flex-col justify-between min-h-[100px] ${
                          formData.selectedServices.includes(svc.label)
                            ? 'bg-fuchsia-500/10 border-fuchsia-500/50 shadow-[0_0_20px_rgba(217,70,239,0.1)]'
                            : 'bg-white/5 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                        }`}
                      >
                        <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center mb-3 transition-all duration-500 ${
                          formData.selectedServices.includes(svc.label) 
                            ? 'bg-fuchsia-500 text-white shadow-[0_0_15px_rgba(217,70,239,0.5)]' 
                            : 'bg-white/5 text-gray-500'
                        }`}>
                          {svc.icon}
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest leading-tight">{svc.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Budget Selector */}
                  <div className="group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3 group-focus-within:text-fuchsia-500 transition-colors">{t.budget}</label>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {BUDGET_RANGES.map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => handleBudgetSelect(range)}
                          className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-xl border text-[9px] sm:text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                            formData.budget === range
                              ? 'bg-fuchsia-500 text-white border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.3)]'
                              : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/20 hover:text-gray-300'
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    type="button" 
                    onClick={nextStep}
                    disabled={!isStep2Valid}
                    className="group flex items-center justify-between w-full py-4 md:py-5 px-6 md:px-8 bg-white text-black rounded-xl md:rounded-2xl font-black text-xs tracking-[0.3em] uppercase hover:bg-fuchsia-500 hover:text-white transition-all duration-500 disabled:opacity-30 disabled:pointer-events-none"
                  >
                    {t.nextFinal}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Step 3: Finalize Vision */}
              <div className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                step === 3 ? 'translate-x-0 opacity-100 relative z-10' : 'translate-x-full opacity-0 absolute pointer-events-none'
              }`}>
                <div className="space-y-5 md:space-y-6">
                  <button type="button" onClick={prevStep} className="flex items-center text-[10px] font-black text-gray-500 hover:text-white transition-colors uppercase tracking-[0.2em] mb-1">
                    <ChevronLeft size={14} className="mr-1" /> {t.backServices}
                  </button>
                  <div className="group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3 md:mb-4 group-focus-within:text-cyan-500 transition-colors">{t.entity}</label>
                    <input 
                      type="text" 
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Nexus Dynamics Inc."
                      className="w-full bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-4 md:py-5 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.08] transition-all placeholder:text-gray-500"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3 md:mb-4 group-focus-within:text-cyan-500 transition-colors">{t.goals}</label>
                    <textarea 
                      name="goals"
                      value={formData.goals}
                      onChange={handleInputChange}
                      required
                      placeholder="What is the ultimate success criteria?"
                      rows={4}
                      className="w-full bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-4 md:py-5 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.08] transition-all resize-none placeholder:text-gray-500"
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={status !== 'idle' || !isStep3Valid}
                    className={`w-full py-5 md:py-6 rounded-xl md:rounded-2xl font-black text-xs tracking-[0.3em] uppercase transition-all duration-700 ${
                      status === 'sent' ? 'bg-green-600 text-white shadow-[0_0_40px_rgba(34,197,94,0.3)]' : 'bg-violet-600 text-white hover:bg-violet-500 hover:scale-[1.02] active:scale-[0.98]'
                    }`}
                  >
                    {status === 'idle' ? t.transmit : status === 'sending' ? t.syncing : t.transmitted}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
