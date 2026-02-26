import React from 'react';
import { motion } from 'motion/react';

export const Dashboard: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Welcome Card */}
      <div className="flex flex-col items-stretch justify-start rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-surface-border bg-white dark:bg-surface-dark relative group">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 mix-blend-overlay pointer-events-none"></div>
        <div 
          className="w-full h-40 bg-center bg-cover relative" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDWoziYRk2noNb1kuXZgYA3hDNXt_OdprJDM-rKgrtHaAju4su29dZphq_ExZ6N_5kRqA6Xi-wkflyz76-m4xRvIuXCpc1dmgdz9VBDC9uEX51X3xx4EuJ-ZjJFs5zjPq-R4zqgfVdipsxCpBrKIu_5KKx5YudY4-y6jDcsq7_ieT2ufST5zAgQvKkD2nlpAHiLSdUi06iMN76hM8yg_8OGO6GcyOGHXdg4k9hr0UEb6u7NmfVN2-8Yyhg120xQicU8Zc876Ocpr6s")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-surface-dark via-transparent to-transparent"></div>
        </div>
        <div className="flex w-full grow flex-col items-stretch justify-center gap-2 p-5 -mt-12 relative z-10">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-primary-light text-sm font-medium uppercase tracking-wider mb-1">Salam Alaykum</p>
              <h2 className="text-2xl font-bold leading-tight text-slate-900 dark:text-white">Ahmed</h2>
            </div>
            <div className="bg-white/80 dark:bg-surface-dark/80 backdrop-blur border border-slate-200 dark:border-surface-border px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <span className="material-symbols-outlined text-yellow-500 text-[18px]">wb_sunny</span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Zuhr 12:30 PM</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-surface-border flex flex-col gap-3">
            <p className="text-slate-500 dark:text-slate-400 text-sm italic font-light leading-relaxed">
              "Indeed, with hardship [will be] ease." <br/>
              <span className="text-primary-light text-xs not-italic font-medium">— Surah Ash-Sharh (94:6)</span>
            </p>
            <button 
              onClick={() => (window as any).setTab('tafseer')}
              className="mt-2 w-full flex items-center justify-center gap-2 h-10 px-4 bg-primary hover:bg-primary-light transition-colors rounded-xl text-white text-sm font-semibold shadow-lg shadow-primary/20"
            >
              <span className="material-symbols-outlined text-[20px]">book_2</span>
              <span>Continue Reading</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Access Grid */}
      <div>
        <div className="flex justify-between items-center mb-4 px-1">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quick Access</h3>
          <a className="text-xs font-medium text-primary-light hover:text-primary transition-colors" href="#">View All</a>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="group relative overflow-hidden rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border p-4 flex flex-col gap-3 hover:border-primary/50 transition-colors cursor-pointer shadow-sm">
            <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-6xl text-primary-light">menu_book</span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary-light flex items-center justify-center">
              <span className="material-symbols-outlined">format_quote</span>
            </div>
            <div>
              <p className="text-slate-900 dark:text-white font-semibold">Daily Verse</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Surah Al-Mulk</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border p-4 flex flex-col gap-3 hover:border-primary/50 transition-colors cursor-pointer shadow-sm">
            <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-6xl text-primary-light">schedule</span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary-light flex items-center justify-center">
              <span className="material-symbols-outlined">mosque</span>
            </div>
            <div>
              <p className="text-slate-900 dark:text-white font-semibold">Prayer Times</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Next: Asr 4:30 PM</p>
            </div>
          </div>
          <div 
            onClick={() => (window as any).setTab('lectures')}
            className="col-span-2 group relative overflow-hidden rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border p-4 flex items-center gap-4 hover:border-primary/50 transition-colors cursor-pointer shadow-sm"
          >
            <div 
              className="w-16 h-16 shrink-0 rounded-lg bg-cover bg-center" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCsLjZ4J6HqJPip259iABFtr2EJD7JsT8Rlb9RqjoB2PgofN1-PtsLwxs1UEukCsC7Xly320dGR4PUo2aBMHZjjRbSgXmsKlxhJev2IhkUs98SHplgNGCHKIFLwWCfJjhs4kGANX3SOb7brxsoex9sU56K6NFG8xiIlv6hfTZNeer0QOOfvKvBueiW21Zd-PCzgQTIQxQfq8-IZStKgL18EO-q8IgXYE6a8Ejsz_xkXKbkqqKrE0WVY_h8Tjs_0YFR9mZGB29mNh6o")' }}
            ></div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <p className="text-slate-900 dark:text-white font-semibold">Trending Lectures</p>
                <span className="bg-red-500/10 text-red-500 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Live</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Purification of the Heart - Sheikh Hamza Yusuf</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-surface-border flex items-center justify-center text-slate-500 dark:text-slate-300">
              <span className="material-symbols-outlined text-[20px]">play_arrow</span>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Locked Content Section */}
      <div className="relative pt-2 pb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 px-1">Exclusive Collections</h3>
        <div className="space-y-3 opacity-40 blur-[1.5px] pointer-events-none select-none">
          <div className="flex items-center gap-4 p-3 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border">
            <div className="w-12 h-12 rounded-lg bg-primary/5 dark:bg-primary/10 flex items-center justify-center text-primary-light">
              <span className="material-symbols-outlined">podcasts</span>
            </div>
            <div className="flex-1">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-1/2"></div>
            </div>
          </div>
          <div className="flex items-center gap-4 p-3 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border">
            <div className="w-12 h-12 rounded-lg bg-primary/5 dark:bg-primary/10 flex items-center justify-center text-primary-light">
              <span className="material-symbols-outlined">video_library</span>
            </div>
            <div className="flex-1">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3 mb-2"></div>
              <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-1/3"></div>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/90 dark:via-background-dark/90 to-transparent top-10">
          <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/20 mb-3 animate-pulse">
            <span className="material-symbols-outlined text-white text-[28px]">lock</span>
          </div>
          <h4 className="text-slate-900 dark:text-white font-bold text-lg">Unlock Premium Access</h4>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 mb-4 max-w-[240px]">Get unlimited access to tafsir lectures, ad-free experience, and offline mode.</p>
          <button 
            onClick={() => (window as any).setTab('premium')}
            className="bg-primary text-white hover:bg-primary-light font-bold py-2.5 px-6 rounded-full text-sm transition-transform active:scale-95 shadow-lg shadow-primary/10"
          >
            Try 7 Days Free
          </button>
        </div>
      </div>
    </motion.div>
  );
};
