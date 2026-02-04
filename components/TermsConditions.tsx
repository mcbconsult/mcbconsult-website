
import React from 'react';
import { ArrowLeft, FileText, Scale, Zap, ShieldCheck, Wallet, Gavel } from 'lucide-react';

interface LegalProps {
  onBack: () => void;
  accentColor: { name: string; hex: string; rgb: string };
  lang: string;
}

const TermsConditions: React.FC<LegalProps> = ({ onBack, accentColor }) => {
  const sections = [
    { title: "1. Toepasselijkheid", icon: <FileText />, text: "Deze voorwaarden gelden voor alle offertes, overeenkomsten en leveringen van MCB Consult met zetel te Brussel, België." },
    { title: "2. Offertes & overeenkomst", icon: <Scale />, text: "Onze offertes zijn 30 dagen geldig. De overeenkomst komt tot stand na schriftelijke aanvaarding of na aanvang van de uitvoering." },
    { title: "3. Intellectueel eigendom", icon: <Zap />, text: "Alle concepten, code en ontwerpen blijven ons eigendom tot volledige betaling. Na betaling krijgt u een gebruiksrecht voor het afgesproken doel. Doorverkoop is niet toegestaan." },
    { title: "4. Aansprakelijkheid", icon: <ShieldCheck />, text: "Wij zijn enkel aansprakelijk voor directe schade door grove fout of opzet. Indirecte schade is uitgesloten. Aansprakelijkheid is beperkt tot het factuurbedrag (max. € 5.000)." },
    { title: "5. Betaling", icon: <Wallet />, text: "Facturen zijn betaalbaar binnen 14 dagen na factuurdatum, tenzij anders vermeld op de factuur zelf." },
    { title: "6. Toepasselijk recht", icon: <Gavel />, text: "Belgisch recht is exclusief van toepassing. Enkel de rechtbanken van het arrondissement Brussel zijn bevoegd bij geschillen." },
    { title: "7. Contact", icon: <FileText />, text: "E-mail: info.mcbconsult@gmail.com | Telefoon: +32 488598710" }
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-24 relative">
      <div className="px-4 sm:px-6 max-w-4xl mx-auto relative z-10">
        <button onClick={onBack} className="group flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all mb-12">
          <ArrowLeft size={16} /> <span>Return to Origin</span>
        </button>

        <h1 className="text-4xl md:text-6xl font-black uppercase text-slate-900 dark:text-white mb-4 tracking-tighter">
          Service <span style={{ color: accentColor.hex }}>Protocol</span>.
        </h1>
        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-16">
          MCB Consult • Laatst bijgewerkt: 4 februari 2026
        </p>

        <div className="grid grid-cols-1 gap-6">
          {sections.map((section, idx) => (
            <div key={idx} className="glass rounded-[2rem] p-8 border border-white/10 group hover:border-white/20 transition-all duration-500">
              <div className="flex items-start space-x-6">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${accentColor.hex}1a`, color: accentColor.hex }}
                >
                  {React.cloneElement(section.icon as React.ReactElement, { size: 20 })}
                </div>
                <div>
                  <h2 className="text-lg font-black uppercase tracking-tight text-slate-900 dark:text-white mb-3">{section.title}</h2>
                  <p className="text-slate-500 dark:text-gray-400 leading-relaxed text-sm md:text-base">
                    {section.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
