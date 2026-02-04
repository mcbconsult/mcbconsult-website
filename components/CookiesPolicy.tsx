
import React from 'react';
import { ArrowLeft, Cookie, Info, ToggleRight, ShieldAlert } from 'lucide-react';

interface LegalProps {
  onBack: () => void;
  accentColor: { name: string; hex: string; rgb: string };
  lang: string;
}

const CookiesPolicy: React.FC<LegalProps> = ({ onBack, accentColor }) => {
  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-24 relative">
      <div className="px-4 sm:px-6 max-w-4xl mx-auto relative z-10">
        <button onClick={onBack} className="group flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all mb-12">
          <ArrowLeft size={16} /> <span>Return to Origin</span>
        </button>

        <h1 className="text-4xl md:text-6xl font-black uppercase text-slate-900 dark:text-white mb-4 tracking-tighter">
          Cookie <span style={{ color: accentColor.hex }}>Manifest</span>.
        </h1>
        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-16">
          Laatst bijgewerkt: 4 februari 2026
        </p>

        <div className="glass rounded-[2.5rem] p-8 md:p-12 space-y-12 border border-white/10">
          <section>
            <div className="flex items-center space-x-4 mb-8">
              <Cookie style={{ color: accentColor.hex }} />
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Gebruikte Cookies</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-500">
                    <th className="pb-4">Type</th>
                    <th className="pb-4">Doel</th>
                    <th className="pb-4">Termijn</th>
                  </tr>
                </thead>
                <tbody className="text-slate-500 dark:text-gray-400">
                  <tr className="border-b border-white/5">
                    <td className="py-4 font-bold text-slate-900 dark:text-white">Strikt noodzakelijk</td>
                    <td className="py-4">Navigatie, beveiliging, formulieren</td>
                    <td className="py-4">Sessie / 1 jaar</td>
                  </tr>
                  <tr>
                    <td className="py-4 font-bold text-slate-900 dark:text-white">Statistieken</td>
                    <td className="py-4">Anoniem bezoekersinzicht (geen IP-tracking)</td>
                    <td className="py-4">Max. 12 maanden</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white/5 p-8 rounded-3xl border border-white/5">
            <div className="flex items-center space-x-4 mb-4">
              <ShieldAlert style={{ color: accentColor.hex }} size={20} />
              <h2 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">No-Tracking Garantie</h2>
            </div>
            <p className="text-sm text-slate-500 dark:text-gray-400 leading-relaxed">
              We plaatsen geen Google Analytics (tenzij lokaal gehost), Meta Pixels, LinkedIn Insight of YouTube tracking cookies. Omdat we geen toestemming vereisen voor deze strikt noodzakelijke/anonieme data, tonen we geen cookiebanner.
            </p>
          </section>

          <section>
            <div className="flex items-center space-x-4 mb-6">
              <Info style={{ color: accentColor.hex }} />
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Beheer</h2>
            </div>
            <p className="text-slate-500 dark:text-gray-400 leading-relaxed text-sm md:text-base">
              U kunt cookies blokkeren via uw browserinstellingen. Meer informatie vindt u op <a href="https://www.gegevensbeschermingsautoriteit.be" target="_blank" className="underline hover:opacity-80 transition-opacity">gegevensbeschermingsautoriteit.be</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiesPolicy;
