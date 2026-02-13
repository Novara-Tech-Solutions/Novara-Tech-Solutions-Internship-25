import React, { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';

export const Loader: React.FC<{ onFinish?: () => void }> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          if (onFinish) setTimeout(onFinish, 500);
          return 100;
        }
        // Random increment for realistic "loading" feel
        return prev + Math.floor(Math.random() * 10) + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[100] bg-brand-dark flex flex-col items-center justify-center pointer-events-auto">
       <div className="relative mb-8">
         <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-brand-cyan to-brand-deep flex items-center justify-center animate-pulse">
            <Activity className="w-8 h-8 text-white" />
         </div>
         <div className="absolute inset-0 bg-brand-cyan/20 blur-xl rounded-full animate-pulse-slow"></div>
       </div>
       
       <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-2 tracking-tighter animate-float">
         NovaraTech<span className="text-brand-cyan">.</span>
       </h1>
       <div className="text-brand-cyan font-mono text-xs uppercase tracking-[0.2em] mb-8 opacity-80">
         System Initializing
       </div>

       <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
         <div 
            className="h-full bg-brand-cyan shadow-[0_0_10px_#00D4FF] transition-all duration-300 ease-out"
            style={{ width: `${Math.min(100, progress)}%` }}
         />
       </div>
       <div className="mt-2 text-gray-500 font-mono text-[10px]">
         {Math.min(100, progress)}%
       </div>
    </div>
  );
};