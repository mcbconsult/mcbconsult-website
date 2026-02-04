
import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, User, Zap } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { TRANSLATIONS } from '../constants';

interface AIAssistantProps {
  lang: string;
  accentColor: { name: string; hex: string; rgb: string };
}

const AIAssistant: React.FC<AIAssistantProps> = ({ lang, accentColor }) => {
  const t = TRANSLATIONS[lang].ai;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: t.welcome }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Update initial message when language changes
  useEffect(() => {
    setMessages([{ role: 'assistant', content: t.welcome }]);
  }, [lang, t.welcome]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await getGeminiResponse(userMsg);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[60]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 sm:w-16 sm:h-16 text-white rounded-2xl flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-500 group"
        style={{ 
          backgroundColor: accentColor.hex,
          boxShadow: `0 0 25px rgba(${accentColor.rgb}, 0.4)`
        }}
      >
        {isOpen ? <X size={24} /> : <Zap size={24} className="group-hover:rotate-12 transition-transform" />}
      </button>

      {isOpen && (
        <div className="absolute bottom-20 sm:bottom-24 right-0 w-[calc(100vw-3rem)] sm:w-[450px] max-w-[450px] h-[70vh] sm:h-[600px] glass rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl animate-fade-in-up border border-white/10">
          <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div 
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shadow-lg"
                style={{ backgroundColor: accentColor.hex }}
              >
                <Bot size={16} className="text-white" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black tracking-widest uppercase">MCB Advisor</h4>
                <div className="flex items-center text-[9px] sm:text-[10px] text-green-500 uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  {t.label}
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors sm:hidden">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[90%] sm:max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    msg.role === 'user' ? 'bg-cyan-600/20 ml-2 sm:ml-3' : 'bg-opacity-20 mr-2 sm:mr-3'
                  }`} style={msg.role !== 'user' ? { backgroundColor: `${accentColor.hex}33` } : {}}>
                    {msg.role === 'user' ? <User size={12} className="text-cyan-400" /> : <Bot size={12} style={{ color: accentColor.hex }} />}
                  </div>
                  <div className={`p-4 sm:p-5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user' ? 'bg-cyan-600/10 text-white font-medium' : 'bg-white/5 text-gray-400'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 sm:p-5 rounded-2xl flex space-x-1.5">
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full animate-bounce" style={{ backgroundColor: accentColor.hex }}></div>
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full animate-bounce [animation-delay:0.2s]" style={{ backgroundColor: accentColor.hex }}></div>
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full animate-bounce [animation-delay:0.4s]" style={{ backgroundColor: accentColor.hex }}></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 sm:p-6 border-t border-white/10 bg-white/[0.02]">
            <div className="flex items-center space-x-2 sm:space-x-3 bg-black/40 border border-white/10 rounded-2xl px-4 py-2 sm:px-5 sm:py-3 transition-all focus-within:border-opacity-50" style={{ focusWithinBorderColor: accentColor.hex }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t.placeholder}
                className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm py-1 placeholder:text-gray-700"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="hover:text-white transition-colors disabled:opacity-50"
                style={{ color: accentColor.hex }}
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-[9px] sm:text-[10px] text-center text-gray-600 mt-4 uppercase tracking-[0.2em]">{t.version}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
