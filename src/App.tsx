/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Splash } from './components/Splash';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Library } from './components/Library';
import { AskQuestion } from './components/AskQuestion';
import { Profile } from './components/Profile';
import { Lectures } from './components/Lectures';
import { Tafseer } from './components/Tafseer';
import { Premium } from './components/Premium';
import { Notifications } from './components/Notifications';
import { Sidebar } from './components/Sidebar';
import { motion, AnimatePresence } from 'motion/react';

type Tab = 'home' | 'quran' | 'ask' | 'lectures' | 'profile' | 'tafseer' | 'premium' | 'notifications';

export default function App() {
  const [isSplashComplete, setIsSplashComplete] = React.useState(false);
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [currentTab, setCurrentTab] = React.useState<Tab>('home');

  React.useEffect(() => {
    (window as any).setTab = setCurrentTab;
    // Check if user was previously "logged in" (simulated)
    const savedAuth = localStorage.getItem('al_furqan_auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('al_furqan_auth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('al_furqan_auth');
    setCurrentTab('home');
  };

  if (!isSplashComplete) {
    return <Splash onComplete={() => setIsSplashComplete(true)} />;
  }

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return <Dashboard />;
      case 'quran':
        return <Library />;
      case 'ask':
        return <AskQuestion />;
      case 'lectures':
        return <Lectures />;
      case 'profile':
        return <Profile onLogout={handleLogout} />;
      case 'tafseer':
        return <Tafseer />;
      case 'premium':
        return <Premium />;
      case 'notifications':
        return <Notifications />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="relative flex h-screen bg-background-light dark:bg-background-dark overflow-hidden transition-colors duration-300">
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0 geometric-pattern opacity-100"></div>

      {/* Desktop Sidebar */}
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} onLogout={handleLogout} />

      {/* Main Content Wrapper */}
      <div className="relative flex flex-col flex-1 h-full w-full z-10 overflow-hidden">
        
        {/* Mobile Header (Hidden on Desktop) */}
        <header className="md:hidden sticky top-0 z-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-surface-border px-4 py-3 flex items-center justify-between transition-colors duration-300">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setCurrentTab('home')}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border text-primary-light shadow-sm"
            >
              <span className="material-symbols-outlined">menu_book</span>
            </button>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Al Furqan</h1>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentTab('notifications')}
              className="relative flex items-center justify-center w-10 h-10 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            >
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-background-dark"></span>
            </button>
            <button 
              onClick={() => setCurrentTab('profile')}
              className="relative flex items-center justify-center w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-surface-border"
            >
              <img 
                alt="User Profile" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmQ0aYo312YGcDRGu9g8qzCMc1nK7SjrQUlDhufZaWU1NNlmiqLOedEGOM0E8mKjDMY7yRuB4Y1STl_JOZ4i2mx3HPeCySQU6Cr_LKpH0PHkllT3hcJqZrqsbQn0M_hFpneH0aVp-ACG1Kp0DMnYDRHS9unl-QZ46wySOhIBpO24DLl2HEg4OYvYENwFrBDkO7l8kQMwBMJwMCeR6zN60h9L57TzXmaC0HC_qcgDnI_B6ne71-ZOm0e8Q2zrQpA5CiaaKzBrIaCSA" 
              />
            </button>
          </div>
        </header>

        {/* Desktop Header (Optional, for search or breadcrumbs) */}
        <header className="hidden md:flex sticky top-0 z-20 bg-background-light/50 dark:bg-background-dark/50 backdrop-blur-md border-b border-slate-200 dark:border-surface-border px-8 py-4 items-center justify-between transition-colors duration-300">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest">
              {currentTab === 'home' ? 'Dashboard' : currentTab.charAt(0).toUpperCase() + currentTab.slice(1)}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-sm">search</span>
              <input 
                type="text" 
                placeholder="Search Quran, Hadith..." 
                className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border rounded-xl py-2 pl-10 pr-4 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-primary/50 w-64 transition-all shadow-sm"
              />
            </div>
            <button 
              onClick={() => setCurrentTab('notifications')}
              className={`relative text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors ${currentTab === 'notifications' ? 'text-primary-light' : ''}`}
            >
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-background-dark"></span>
            </button>
          </div>
        </header>

        {/* Main Scrollable Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar">
          <div className="max-w-5xl mx-auto w-full p-4 md:p-8 pb-32 md:pb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Bottom Navigation Bar (Hidden on Desktop) */}
        <nav className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-surface-border pb-safe pt-2 z-50 transition-colors duration-300">
          <div className="flex justify-around items-center px-2 pb-4 pt-1">
            <button 
              onClick={() => setCurrentTab('home')}
              className={`flex flex-col items-center justify-center gap-1 min-w-[64px] group transition-all ${currentTab === 'home' ? 'text-primary-light' : 'text-slate-500 dark:text-slate-400'}`}
            >
              <div className={`flex items-center justify-center w-12 h-8 rounded-full transition-all ${currentTab === 'home' ? 'bg-primary/10 dark:bg-primary/20 text-primary-light' : 'group-hover:bg-primary/5 dark:group-hover:bg-primary/10'}`}>
                <span className="material-symbols-outlined text-[24px]">home</span>
              </div>
              <span className="text-[10px] font-medium">Home</span>
            </button>

            <button 
              onClick={() => setCurrentTab('quran')}
              className={`flex flex-col items-center justify-center gap-1 min-w-[64px] group transition-all ${currentTab === 'quran' ? 'text-primary-light' : 'text-slate-500 dark:text-slate-400'}`}
            >
              <div className={`flex items-center justify-center w-12 h-8 rounded-full transition-all ${currentTab === 'quran' ? 'bg-primary/10 dark:bg-primary/20 text-primary-light' : 'group-hover:bg-primary/5 dark:group-hover:bg-primary/10'}`}>
                <span className="material-symbols-outlined text-[24px]">menu_book</span>
              </div>
              <span className="text-[10px] font-medium">Library</span>
            </button>

            <div className="relative -top-5">
              <button 
                onClick={() => setCurrentTab('ask')}
                className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg border-4 border-white dark:border-background-dark transition-transform active:scale-95 ${currentTab === 'ask' ? 'bg-primary-light text-white shadow-primary/40' : 'bg-primary text-white shadow-primary/40'}`}
              >
                <span className="material-symbols-outlined text-[28px]">chat_bubble</span>
              </button>
            </div>

            <button 
              onClick={() => setCurrentTab('lectures')}
              className={`flex flex-col items-center justify-center gap-1 min-w-[64px] group transition-all ${currentTab === 'lectures' ? 'text-primary-light' : 'text-slate-500 dark:text-slate-400'}`}
            >
              <div className={`flex items-center justify-center w-12 h-8 rounded-full transition-all ${currentTab === 'lectures' ? 'bg-primary/10 dark:bg-primary/20 text-primary-light' : 'group-hover:bg-primary/5 dark:group-hover:bg-primary/10'}`}>
                <span className="material-symbols-outlined text-[24px]">play_circle</span>
              </div>
              <span className="text-[10px] font-medium">Lectures</span>
            </button>

            <button 
              onClick={() => setCurrentTab('profile')}
              className={`flex flex-col items-center justify-center gap-1 min-w-[64px] group transition-all ${currentTab === 'profile' ? 'text-primary-light' : 'text-slate-500 dark:text-slate-400'}`}
            >
              <div className={`flex items-center justify-center w-12 h-8 rounded-full transition-all ${currentTab === 'profile' ? 'bg-primary/10 dark:bg-primary/20 text-primary-light' : 'group-hover:bg-primary/5 dark:group-hover:bg-primary/10'}`}>
                <span className="material-symbols-outlined text-[24px]">person</span>
              </div>
              <span className="text-[10px] font-medium">Profile</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
