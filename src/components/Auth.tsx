import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';

interface AuthProps {
  onLogin: () => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const { theme } = useTheme();

  const toggleAuthMode = () => setIsLogin(!isLogin);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-background-light dark:bg-background-dark transition-colors duration-300">
      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0 geometric-pattern opacity-100"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        {/* Logo Section */}
        <div className="flex flex-col items-center gap-4 mb-10">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white shadow-xl shadow-primary/30">
            <span className="material-symbols-outlined text-4xl">menu_book</span>
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Al Furqan</h1>
            <p className="text-primary-light font-medium text-sm uppercase tracking-widest mt-1">Sacred Knowledge</p>
          </div>
        </div>

        {/* Auth Card */}
        <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border rounded-3xl p-8 shadow-2xl transition-colors duration-300">
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
                {isLogin 
                  ? 'Sign in to continue your spiritual journey.' 
                  : 'Join our community of seekers and scholars.'}
              </p>

              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                {!isLogin && (
                  <div className="space-y-2">
                    <label className="text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider ml-1">Full Name</label>
                    <div className="relative group">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-light transition-colors">
                        <span className="material-symbols-outlined text-[20px]">person</span>
                      </span>
                      <input 
                        required
                        type="text"
                        placeholder="Ahmed Al-Farsi"
                        className="w-full bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-surface-border rounded-xl py-3.5 pl-12 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider ml-1">Email Address</label>
                  <div className="relative group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-light transition-colors">
                      <span className="material-symbols-outlined text-[20px]">mail</span>
                    </span>
                    <input 
                      required
                      type="email"
                      placeholder="ahmed@example.com"
                      className="w-full bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-surface-border rounded-xl py-3.5 pl-12 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center ml-1">
                    <label className="text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider">Password</label>
                    {isLogin && (
                      <button type="button" className="text-primary-light text-[10px] font-bold uppercase hover:underline">Forgot?</button>
                    )}
                  </div>
                  <div className="relative group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-light transition-colors">
                      <span className="material-symbols-outlined text-[20px]">lock</span>
                    </span>
                    <input 
                      required
                      type="password"
                      placeholder="••••••••"
                      className="w-full bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-surface-border rounded-xl py-3.5 pl-12 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full h-14 bg-primary hover:bg-primary-light text-white rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 mt-4 active:scale-[0.98]"
                >
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </form>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-surface-border text-center">
            <p className="text-slate-500 dark:text-slate-400 text-xs">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={toggleAuthMode}
                className="ml-2 text-primary-light font-bold hover:underline"
              >
                {isLogin ? 'Register Now' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-10 flex justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          <a href="#" className="hover:text-primary-light transition-colors">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-primary-light transition-colors">Terms of Service</a>
        </div>
      </motion.div>
    </div>
  );
};
