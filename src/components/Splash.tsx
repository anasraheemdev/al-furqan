import React from 'react';
import { motion } from 'motion/react';

interface SplashProps {
  onComplete: () => void;
}

export const Splash: React.FC<SplashProps> = ({ onComplete }) => {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-background-dark flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className="absolute inset-0 geometric-pattern opacity-20 pointer-events-none"></div>
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-8 z-10"
      >
        <div className="w-40 h-40 bg-gradient-to-br from-primary/40 to-primary flex items-center justify-center rounded-full shadow-2xl border border-white/10">
          <span className="material-symbols-outlined text-white text-6xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 200" }}>
            auto_awesome
          </span>
        </div>
        
        <div className="text-center">
          <h1 className="text-white text-5xl font-black leading-tight tracking-tight mb-2">
            AL FURQAN
          </h1>
          <p className="text-primary-light text-lg font-medium tracking-widest uppercase">
            The Premium Criterion
          </p>
        </div>
      </motion.div>

      <div className="w-full max-w-[300px] mt-12 z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="material-symbols-outlined text-primary-light animate-spin">
            progress_activity
          </span>
          <p className="text-slate-300 text-sm font-medium">
            Preparing your spiritual journey...
          </p>
        </div>
        
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <motion.div 
            className="absolute top-0 left-0 h-full rounded-full bg-primary"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex justify-between items-center px-1 mt-2">
          <p className="text-slate-500 text-xs">Authenticating access</p>
          <p className="text-primary-light text-xs font-bold">{progress}%</p>
        </div>
      </div>

      <footer className="absolute bottom-8 flex flex-col items-center gap-2 opacity-50">
        <div className="flex items-center gap-2 text-slate-400">
          <span className="material-symbols-outlined text-sm">verified_user</span>
          <span className="text-xs font-light tracking-[0.2em] uppercase">Premium Spiritual Companion</span>
        </div>
      </footer>
    </div>
  );
};
