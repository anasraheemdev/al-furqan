import React from 'react';
import { motion } from 'motion/react';

export const AskQuestion: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary-light">
            <span className="material-symbols-outlined">edit_note</span>
          </div>
          <span className="text-primary-light text-sm font-semibold tracking-wider uppercase">Submit Inquiry</span>
        </div>
        <h1 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight">Ask a Question</h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Submit your religious inquiry to our certified scholars. We ensure confidentiality and accuracy in every Fatwa.
        </p>
      </div>

      <form className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-slate-700 dark:text-slate-200 text-sm font-medium">Full Name</label>
          <div className="relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-light transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>person</span>
            </span>
            <input 
              className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border rounded-xl py-3.5 pl-12 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm" 
              placeholder="Enter your full name" 
              type="text"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-slate-700 dark:text-slate-200 text-sm font-medium">Topic</label>
          <div className="relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-light transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>category</span>
            </span>
            <select className="w-full appearance-none bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border rounded-xl py-3.5 pl-12 pr-10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer shadow-sm">
              <option>General Fiqh</option>
              <option>Family & Marriage</option>
              <option>Business & Finance</option>
              <option>Worship (Ibadah)</option>
            </select>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
              <span className="material-symbols-outlined">arrow_drop_down</span>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-slate-700 dark:text-slate-200 text-sm font-medium">Your Question</label>
          <textarea 
            className="w-full min-h-[160px] bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border rounded-xl p-4 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none shadow-sm" 
            placeholder="Please describe your situation in detail..."
          ></textarea>
          <p className="text-xs text-slate-500 text-right">0/2000 characters</p>
        </div>

        <div className="bg-gradient-to-br from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent border border-primary/10 dark:border-primary/20 rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-full text-primary-light">
              <span className="material-symbols-outlined fill-current" style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}>timer</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-900 dark:text-white text-sm font-bold">Estimated Response</span>
              <span className="text-slate-500 text-xs">Within 24 hours</span>
            </div>
          </div>
          <div className="font-mono text-primary-light font-bold text-lg bg-primary/5 dark:bg-primary/10 px-3 py-1 rounded-lg">
            23:59:59
          </div>
        </div>

        <button className="w-full bg-primary hover:bg-primary-light active:bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2" type="button">
          <span>Submit Question</span>
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>send</span>
        </button>
      </form>
    </motion.div>
  );
};
