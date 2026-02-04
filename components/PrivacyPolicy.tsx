
import React from 'react';
import { ArrowLeft, ShieldCheck, Lock, EyeOff, Scale, Clock, UserCheck } from 'lucide-react';

interface LegalProps {
  onBack: () => void;
  accentColor: { name: string; hex: string; rgb: string };
  lang: string;
}

const PrivacyPolicy: React.FC<LegalProps> = ({ onBack, accentColor }) => {
  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-24 relative">
      <div className="px-4 sm:px-6 max-w-4xl mx-auto relative z-10">
        <button onClick={onBack} className="group flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all mb-12">
          <ArrowLeft size={16} /> <span>Return to Origin</span>
        </button>

        <h1 className="text-4xl md:text-6xl font-black uppercase text-slate-900 dark:text-white mb-4 tracking-tighter">
          Privacy <span style={{ color: accentColor.hex }}>Protocol</span>.
        </h1>
        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-16">
          Laatst bijgewerkt: 4 februari 2026 • MCB Consult, Brussel
        </p>

        <div className="glass rounded-[2.5rem] p-8 md:p-12 space-y-12 border border-white/10">
          <section>
            <div className="flex items-center space-x-4 mb-6">
              <ShieldCheck style={{ color: accentColor.hex }} />
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Persoonsgegevens</h2>
            </div>
            <div className="text-slate-500 dark:text-gray-400 leading-relaxed space-y-4 text-sm md:text-base">
              <p>We verzamelen enkel wat strikt noodzakelijk is:</p>
              <ul className="list-disc ml-5 space-y-2">
                <li><strong>Technische gegevens:</strong> geanonimiseerd IP-adres, browsertype, apparaat, bezochte pagina’s, tijdstip.</li>
                <li><strong>Contactgegevens:</strong> naam, e-mailadres, telefoonnummer, bericht via contactformulier of offerte-aanvraag.</li>
                <li><strong>Projectgegevens:</strong> enkel na overeenkomst (bedrijf, functie, projectinfo).</li>
              </ul>
              <p className="text-xs font-mono opacity-60">We gebruiken geen trackingtools, pixels of advertentiecookies die gegevens doorsturen naar derden.</p>
            </div>
          </section>

          <section>
            <div className="flex items-center space-x-4 mb-6">
              <Lock style={{ color: accentColor.hex }} />
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Verwerkingsdoelen</h2>
            </div>
            <p className="text-slate-500 dark:text-gray-400 leading-relaxed text-sm md:text-base">
              We verwerken deze gegevens om de website veilig en gebruiksvriendelijk te houden, anonieme statistieken bij te houden en om uw vragen of offertes te behandelen op basis van gerechtvaardigd belang of toestemming.
            </p>
          </section>

          <section>
            <div className="flex items-center space-x-4 mb-6">
              <EyeOff style={{ color: accentColor.hex }} />
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Delen & Bewaren</h2>
            </div>
            <div className="text-slate-500 dark:text-gray-400 leading-relaxed text-sm md:text-base space-y-4">
              <p>We delen geen gegevens met derden. Onze hostingprovider in de EU treedt enkel op als verwerker. Gegevens worden bewaard zolang nodig (logs 12 maanden, aanvragen 18 maanden, lopende opdrachten volgens wettelijke termijnen).</p>
            </div>
          </section>

          <section>
            <div className="flex items-center space-x-4 mb-6">
              <UserCheck style={{ color: accentColor.hex }} />
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Uw Rechten</h2>
            </div>
            <p className="text-slate-500 dark:text-gray-400 leading-relaxed text-sm md:text-base">
              U heeft recht op inzage, correctie, verwijdering en bezwaar. Stuur een mail naar <span className="font-mono" style={{ color: accentColor.hex }}>info.mcbconsult@gmail.com</span> – we reageren binnen 30 dagen.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
