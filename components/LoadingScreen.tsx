
import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  accentColor: { name: string; hex: string; rgb: string };
  isDarkMode: boolean;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ accentColor, isDarkMode }) => {
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState('INITIALIZING SYSTEMS');

  const statusMessages = [
    'INITIALIZING SYSTEMS',
    'SYNCHRONIZING NODES',
    'ARCHITECTING INTERFACE',
    'ESTABLISHING HANDSHAKE',
    'DEPLOYMENT READY'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    const statusInterval = setInterval(() => {
      setStatus(prev => {
        const currentIndex = statusMessages.indexOf(prev);
        const nextIndex = (currentIndex + 1) % statusMessages.length;
        return statusMessages[nextIndex];
      });
    }, 600);

    return () => {
      clearInterval(interval);
      clearInterval(statusInterval);
    };
  }, []);

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-all duration-1000 ${isDarkMode ? 'bg-[#030303]' : 'bg-[#f1f5f9]'}`}>
      <div className="relative group scale-110 sm:scale-125">
        {/* Deep Ambient Glow */}
        <div 
          className="absolute inset-[-40px] blur-[80px] opacity-40 animate-pulse rounded-full transition-all duration-1000"
          style={{ backgroundColor: accentColor.hex }}
        ></div>
        
        {/* Enhanced Multi-Layer Logo */}
        <div 
          className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-[2.5rem] flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden transition-all duration-700 animate-fade-in border border-white/20"
          style={{ backgroundColor: accentColor.hex }}
        >
          {/* Animated Background Mesh */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`, backgroundSize: '12px 12px' }}></div>
          
          {/* Rotating Outer Frame */}
          <div className="absolute inset-4 border border-white/30 rounded-2xl animate-[spin_10s_linear_infinite] opacity-40"></div>
          
          {/* Core Geometric Emblem */}
          <div className="relative z-10 flex items-center justify-center">
             <svg width="60" height="60" viewBox="0 0 100 100" className="drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">
                <rect x="25" y="25" width="50" height="50" fill="white" className="rotate-45 origin-center animate-[logo-morph_4s_ease-in-out_infinite]" />
                <rect x="35" y="35" width="30" height="30" fill="none" stroke={accentColor.hex} strokeWidth="4" className="rotate-45 origin-center animate-[logo-morph_4s_ease-in-out_infinite_reverse]" />
                <circle cx="50" cy="50" r="4" fill={accentColor.hex} className="animate-pulse" />
             </svg>
          </div>

          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]"></div>
        </div>
        
        {/* Orbital Rings */}
        <div className="absolute inset-[-20px] border border-dashed border-white/10 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none"></div>
        <div className="absolute inset-[-40px] border border-dotted border-white/5 rounded-full animate-[spin_30s_linear_infinite_reverse] pointer-events-none"></div>
      </div>

      <div className="mt-20 text-center space-y-6 max-w-[280px] sm:max-w-none">
        <h2 className="text-[11px] sm:text-[12px] font-black uppercase tracking-[0.6em] text-slate-900 dark:text-white transition-all duration-500 animate-pulse">
          MCB DIGITAL GLOBAL
        </h2>
        
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-mono text-slate-400 dark:text-gray-500 uppercase tracking-[0.4em] mb-5 h-4">
            {status}
          </span>
          
          <div className="w-56 sm:w-72 h-[3px] bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden relative shadow-inner">
            <div 
              className="absolute left-0 top-0 h-full transition-all duration-300 ease-out shadow-[0_0_15px_currentColor]"
              style={{ 
                width: `${percent}%`, 
                backgroundColor: accentColor.hex,
                color: accentColor.hex
              }}
            ></div>
          </div>
          
          <div className="mt-5 text-[11px] font-mono font-bold" style={{ color: accentColor.hex }}>
            {percent.toString().padStart(3, '0')}%
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-150%) skewX(-20deg); }
          100% { transform: translateX(150%) skewX(-20deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes logo-morph {
          0%, 100% { transform: rotate(45deg) scale(1); border-radius: 4px; }
          50% { transform: rotate(225deg) scale(0.8); border-radius: 20px; }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
