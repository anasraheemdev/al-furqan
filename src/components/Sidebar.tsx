import React from 'react';
import { motion } from 'motion/react';

type Tab = 'home' | 'quran' | 'ask' | 'lectures' | 'profile' | 'tafseer' | 'premium' | 'notifications';

interface SidebarProps {
  currentTab: Tab;
  setCurrentTab: (tab: Tab) => void;
  onLogout?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, onLogout }) => {
  const navItems = [
    { id: 'home', label: 'Dashboard', icon: 'home' },
    { id: 'quran', label: 'E-Library', icon: 'menu_book' },
    { id: 'ask', label: 'Ask Scholar', icon: 'chat_bubble' },
    { id: 'lectures', label: 'Video Lectures', icon: 'play_circle' },
    { id: 'tafseer', label: 'Dora-e-Tafseer', icon: 'book_2' },
    { id: 'notifications', label: 'Notifications', icon: 'notifications' },
    { id: 'profile', label: 'My Profile', icon: 'person' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 bg-white dark:bg-surface-dark border-r border-slate-200 dark:border-surface-border z-30 transition-colors duration-300">
      <div className="p-6 flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined">menu_book</span>
        </div>
        <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">Al Furqan</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentTab(item.id as Tab)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group ${
              currentTab === item.id 
                ? 'bg-primary/10 text-primary-light border border-primary/20' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span className={`material-symbols-outlined text-[22px] ${currentTab === item.id ? 'text-primary-light' : 'group-hover:text-primary-light'}`}>
              {item.icon}
            </span>
            <span className="text-sm font-bold tracking-wide">{item.label}</span>
            {currentTab === item.id && (
              <motion.div 
                layoutId="active-pill"
                className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-light"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto space-y-4">
        <button 
          onClick={() => setCurrentTab('premium')}
          className="w-full p-4 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-amber-600/10 dark:from-yellow-500/20 dark:to-amber-600/20 border border-yellow-500/20 dark:border-yellow-500/30 group hover:border-yellow-500/50 transition-all"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-500">stars</span>
            <span className="text-xs font-black text-yellow-600 dark:text-yellow-500 uppercase tracking-widest">Premium</span>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 text-left leading-relaxed">Unlock exclusive tafseer series and ad-free experience.</p>
        </button>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-surface-border">
          <img 
            alt="User" 
            className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-surface-border" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmQ0aYo312YGcDRGu9g8qzCMc1nK7SjrQUlDhufZaWU1NNlmiqLOedEGOM0E8mKjDMY7yRuB4Y1STl_JOZ4i2mx3HPeCySQU6Cr_LKpH0PHkllT3hcJqZrqsbQn0M_hFpneH0aVp-ACG1Kp0DMnYDRHS9unl-QZ46wySOhIBpO24DLl2HEg4OYvYENwFrBDkO7l8kQMwBMJwMCeR6zN60h9L57TzXmaC0HC_qcgDnI_B6ne71-ZOm0e8Q2zrQpA5CiaaKzBrIaCSA" 
          />
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs font-bold text-slate-900 dark:text-white truncate">Abdullah Khan</span>
            <span className="text-[10px] text-slate-500 truncate">Premium Member</span>
          </div>
          <button 
            onClick={onLogout}
            className="ml-auto text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
