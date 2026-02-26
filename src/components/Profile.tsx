import React from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';

interface ProfileProps {
  onLogout?: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ onLogout }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8"
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div className="relative">
          <div className="size-24 rounded-full overflow-hidden border-4 border-primary/30">
            <img 
              alt="User Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmQ0aYo312YGcDRGu9g8qzCMc1nK7SjrQUlDhufZaWU1NNlmiqLOedEGOM0E8mKjDMY7yRuB4Y1STl_JOZ4i2mx3HPeCySQU6Cr_LKpH0PHkllT3hcJqZrqsbQn0M_hFpneH0aVp-ACG1Kp0DMnYDRHS9unl-QZ46wySOhIBpO24DLl2HEg4OYvYENwFrBDkO7l8kQMwBMJwMCeR6zN60h9L57TzXmaC0HC_qcgDnI_B6ne71-ZOm0e8Q2zrQpA5CiaaKzBrIaCSA" 
            />
          </div>
          <button className="absolute bottom-0 right-0 size-8 bg-primary rounded-full border-2 border-background-dark flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-sm">edit</span>
          </button>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Ahmed Al-Farsi</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Free Member • Joined Jan 2024</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="p-6 rounded-xl border border-primary/30 bg-primary/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <span className="material-symbols-outlined text-7xl">stars</span>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <h3 className="text-primary-light text-sm font-bold uppercase tracking-widest">Premium</h3>
              <span className="bg-primary/20 text-primary-light text-[10px] px-2 py-0.5 rounded-full font-bold">SAVE 20%</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-xl font-bold">Yearly Plan</h2>
            <div className="flex items-baseline gap-1">
              <span className="text-slate-900 dark:text-white text-4xl font-black tracking-tight">$49.99</span>
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">/year</span>
            </div>
            <button className="w-full h-12 bg-primary hover:bg-primary-light text-white rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
              Upgrade Now
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest px-1">Settings</h3>
          <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border rounded-xl overflow-hidden shadow-sm">
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors border-b border-slate-100 dark:border-surface-border">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">notifications</span>
                <span className="text-slate-700 dark:text-white text-sm font-medium">Notifications</span>
              </div>
              <span className="material-symbols-outlined text-slate-400 dark:text-slate-500">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors border-b border-slate-100 dark:border-surface-border">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">language</span>
                <span className="text-slate-700 dark:text-white text-sm font-medium">Language</span>
              </div>
              <span className="text-primary-light text-xs font-bold">English</span>
            </button>
            <button 
              onClick={toggleTheme}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">
                  {theme === 'dark' ? 'dark_mode' : 'light_mode'}
                </span>
                <span className="text-slate-700 dark:text-white text-sm font-medium">
                  {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </span>
              </div>
              <div className={`w-10 h-5 rounded-full relative transition-colors duration-300 ${theme === 'dark' ? 'bg-primary' : 'bg-slate-300'}`}>
                <motion.div 
                  animate={{ x: theme === 'dark' ? 20 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute left-1 top-1 size-3 bg-white rounded-full shadow-sm"
                />
              </div>
            </button>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="w-full py-4 text-red-500 dark:text-red-400 text-sm font-bold flex items-center justify-center gap-2 hover:bg-red-500/5 rounded-xl transition-colors"
        >
          <span className="material-symbols-outlined">logout</span>
          Sign Out
        </button>
      </div>
    </motion.div>
  );
};
