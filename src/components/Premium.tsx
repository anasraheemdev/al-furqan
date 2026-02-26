import React from 'react';
import { motion } from 'motion/react';

export const Premium: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-500 text-[10px] font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-sm">stars</span>
          Premium Experience
        </div>
        <h1 className="text-slate-900 dark:text-white text-3xl font-black leading-tight tracking-tight">Support Al Furqan</h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xs mx-auto">Elevate your spiritual journey with exclusive features and high-quality audio.</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Monthly Plan */}
        <div className="flex flex-col gap-6 rounded-xl border border-slate-200 dark:border-surface-border bg-white dark:bg-surface-dark p-6 relative overflow-hidden group transition-all hover:border-primary/50 shadow-sm">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-7xl text-slate-900 dark:text-white">auto_awesome</span>
          </div>
          <div className="flex flex-col gap-1 relative">
            <h3 className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest">Starter</h3>
            <h2 className="text-slate-900 dark:text-white text-xl font-bold">Monthly Plan</h2>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-slate-900 dark:text-white text-4xl font-black tracking-tight">$4.99</span>
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">/mo</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 py-4 border-y border-slate-100 dark:border-surface-border">
            {[
              "Complete ad-free experience",
              "Studio quality audio recitations",
              "Offline access to all content",
              "Standard dark theme options"
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                <span className="material-symbols-outlined text-primary-light text-sm">check_circle</span>
                <span className="text-xs">{feature}</span>
              </div>
            ))}
          </div>
          <button className="w-full h-12 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-bold text-sm transition-colors">
            Choose Monthly
          </button>
        </div>

        {/* Yearly Plan */}
        <div className="flex flex-col gap-6 rounded-xl border border-yellow-500/30 bg-white dark:bg-surface-dark p-6 relative overflow-hidden group transition-all hover:border-yellow-500/60 shadow-2xl shadow-primary/10">
          <div className="absolute top-0 right-0">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white dark:text-background-dark font-bold text-[8px] uppercase tracking-tighter px-6 py-1 rotate-45 translate-x-4 translate-y-1 w-24 text-center">
              Best Value
            </div>
          </div>
          <div className="flex flex-col gap-1 relative">
            <div className="flex items-center gap-2">
              <h3 className="text-yellow-600 dark:text-yellow-500 text-[10px] font-bold uppercase tracking-widest">Premium</h3>
              <span className="bg-primary/10 dark:bg-primary/20 text-primary-light text-[8px] px-2 py-0.5 rounded-full font-bold">SAVE 20%</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-xl font-bold">Yearly Plan</h2>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-slate-900 dark:text-white text-4xl font-black tracking-tight">$49.99</span>
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">/year</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 py-4 border-y border-slate-100 dark:border-surface-border">
            {[
              "All Monthly Plan features",
              "2 months for free",
              "Exclusive geometric gold themes",
              "Early access to new features",
              "Verified scholarly resources"
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-slate-700 dark:text-white">
                <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-500 text-sm">verified</span>
                <span className="text-xs font-medium">{feature}</span>
              </div>
            ))}
          </div>
          <button className="w-full h-12 bg-primary hover:bg-primary-light text-white rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
            Subscribe Now
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: 'palette', title: 'Deep Blue', desc: 'Elegant dark mode' },
          { icon: 'flare', title: 'Gold Accents', desc: 'Metallic finish' },
          { icon: 'grid_view', title: 'Geometric', desc: 'Islamic patterns' },
          { icon: 'menu_book', title: 'Sacred', desc: 'Verified resources' },
        ].map((item) => (
          <div key={item.title} className="p-4 rounded-xl bg-white dark:bg-surface-dark/50 border border-slate-200 dark:border-surface-border flex flex-col gap-2 shadow-sm">
            <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-500 text-xl">{item.icon}</span>
            <div>
              <h4 className="text-slate-900 dark:text-white font-bold text-xs">{item.title}</h4>
              <p className="text-slate-500 text-[10px]">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
