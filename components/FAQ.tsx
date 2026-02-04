
import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, HelpCircle, MessageCircle, Zap } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface FAQProps {
  onBack: () => void;
  accentColor: { name: string; hex: string; rgb: string };
  lang: string;
}

const FAQ_ITEMS = [
  {
    q: "How does the deployment protocol work?",
    a: "We operate on a rapid deployment framework. Once the architectural handshake is complete, we move through prototyping, development, and scaling in 4-week sprints, ensuring high-fidelity delivery at every node."
  },
  {
    q: "Do you offer full-cycle AI integration?",
    a: "Yes. From vector database setup to LLM fine-tuning and agentic workflow automation, we architect entire cognitive ecosystems tailored to your business entity."
  },
  {
    q: "What is your typical project budget?",
    a: "Our strategic partnerships typically start at 1.000€. We provide custom quotes based on the complexity of the digital infrastructure required for your specific goals."
  },
  {
    q: "How do you handle maintenance?",
    a: "We offer 'Operational Resilience' packages which include 24/7 monitoring, security patches, and periodic performance audits to ensure your ecosystem remains high-performance."
  }
];

const FAQ: React.FC<FAQProps> = ({ onBack, accentColor, lang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = TRANSLATIONS[lang].footer;

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-24 relative">
      <div className="px-4 sm:px-6 max-w-4xl mx-auto relative z-10">
        <button 
          onClick={onBack}
          className="group flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all mb-12"
        >
          <div className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center transition-all group-hover:scale-110">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          </div>
          <span>Return to Origin</span>
        </button>

        <div className="text-center mb-16 md:mb-20">
           <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase text-slate-900 dark:text-white leading-none mb-6">
            Query <span style={{ color: accentColor.hex }}>Resolution</span>.
           </h1>
           <p className="text-slate-500 dark:text-gray-400 text-lg md:text-xl font-light">
             Standard operational inquiries and strategic insights.
           </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => (
            <div 
              key={idx}
              className={`glass rounded-[2rem] border transition-all duration-500 overflow-hidden ${
                openIndex === idx ? 'bg-white/5 border-white/20' : 'bg-transparent border-white/5 hover:border-white/10'
              }`}
              style={{ borderColor: openIndex === idx ? `${accentColor.hex}44` : 'var(--glass-border)' }}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-6 md:p-8 flex items-center justify-between text-left group"
              >
                <div className="flex items-center space-x-4">
                  <div 
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
                      openIndex === idx ? 'bg-violet-500 text-white shadow-lg' : 'bg-white/5 text-gray-500'
                    }`}
                    style={openIndex === idx ? { backgroundColor: accentColor.hex } : {}}
                  >
                    <HelpCircle size={18} />
                  </div>
                  <span className={`text-sm md:text-lg font-black uppercase tracking-tight transition-colors ${
                    openIndex === idx ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-gray-400'
                  }`}>
                    {item.q}
                  </span>
                </div>
                <ChevronDown 
                  size={20} 
                  className={`transition-transform duration-500 ${openIndex === idx ? 'rotate-180' : ''}`}
                  style={{ color: openIndex === idx ? accentColor.hex : 'currentColor' }}
                />
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out ${
                  openIndex === idx ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-8 pb-8 pt-0 border-t border-white/5">
                  <div className="mt-8 text-slate-600 dark:text-gray-400 leading-relaxed text-sm md:text-base">
                    {item.a}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Teaser */}
        <div className="mt-20 p-8 md:p-12 glass rounded-[2.5rem] border border-white/5 text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-violet-500 to-transparent" style={{ backgroundColor: accentColor.hex }}></div>
          <MessageCircle className="mx-auto mb-6 opacity-20 group-hover:scale-110 transition-transform" size={48} style={{ color: accentColor.hex }} />
          <h3 className="text-2xl font-black uppercase text-slate-900 dark:text-white mb-4">Still have a query?</h3>
          <button 
            onClick={() => { window.location.hash = '#contact'; }}
            className="text-xs font-black uppercase tracking-[0.4em] py-4 px-10 rounded-full border border-white/10 hover:bg-white/5 transition-all"
            style={{ color: accentColor.hex }}
          >
            Direct Handshake
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
