import React from 'react';
import { motion } from 'motion/react';

export const Library: React.FC = () => {
  const books = [
    { id: 1, title: "The Sealed Nectar", lang: "English", cat: "Biography", free: true, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOWuG7IeIGL7HERv3SlqyQNZ3zo4N8YtNSXILX302t4dxxP1OM7MoZqncAUpVkZNo5f91FO0Tws7rzgFAoMZyoW76wIjGV_YYXfb02UNYFZecb1eOc3are-LKuJ1VSxIV_rRtG4BxJ6nQ2KnXGVjkGmNAJ7k-05C01CAM1-WAc7wQyvu9-FC_bvSbU-WWTKZ3rfjNs_e72jHpBzVm-EorN0NAAvpqgq4OZVaWST5uNYZ5tqO-6_j7RkvuScL3l05L2_colaEzLnTs" },
    { id: 2, title: "Noble Quran (Premium)", lang: "Multilingual", cat: "Tafsir", free: false, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxX171IufTnb0Pq_k201nz6pYykW5YSbqLWNQ_7du9_Vb_tJzSUZtLQkYUKR5Y4SXmNOCibrHtAPo7ZUa_x_s8S25raOV4eOMbGciKJyUKqgFgyyfoJWpiSHn3MU3yayvnemeiRLGk8SNPhFrUNiwVxXwYfIKUtUWnTDhIDtiPN_NNRuTvcBfYlmb60Q8tWkxDa_QyrBC7UKx7s_SodPw15fDuKiBCuDGcOQ-HtpL9QEPxrR1zPbYUw9IDAWW4RhlNCvBbypgCBKw" },
    { id: 3, title: "Riyad as-Salihin", lang: "Arabic", cat: "Hadith", free: true, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSoov3Wj8JIG3inYJyf-9N0gZ3PRuu5KEl4QauoCNW57LYefjCGc7EsTalToijyyM3_ExbTck-_cyFXQ6mhQh70CEHrIWKYXFYIEwqSRVPiA4NwbYw1kPMazr520K56hf4ZpxYoZ7LgGg1jCahvNnhjWU3VnAecQSYtPE-x4E0vdF4EOHfIj0HTwvBLG1TLLJNfVeA-0RNILrKAeFjTTh5XyHBP0cpe54UI9oXZyZasB0by9miVC3UGs7oCDzCmiWzBb987cJkVPo" },
    { id: 4, title: "Fortress of the Muslim", lang: "English", cat: "Dua", free: true, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsG_N1n3N-HBkyAlxlK6tUQL7-L8buO3Y84dcKR6l8I7d9Luzob6PU5FA5l0oZom8XswmoH9gUF2mH00ZescLYYIGlmJ1Bni22rndmTPFPAy7RenZCzKnbFUHS2zEihWzJtPHCBAphb6DVlkq-OeYPEAapZcgKhAhVTOMrn4reDCJvw75LozQt35xtKkEULcBPDfEdilEQEhT8Up27YhDjaQRCYaZ8H2pNfq5N_3KJDiLUlmPMPPmc5dKrPLZx-Mf3IuiDb7rFSr8" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-2">
        <h1 className="text-slate-900 dark:text-white text-3xl font-black tracking-tight">Islamic E-Library</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Access thousands of authentic Islamic books and scholarly works.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-primary text-white px-5 text-sm font-semibold shadow-sm">
          <span>All</span>
          <span className="material-symbols-outlined text-[18px]">expand_more</span>
        </button>
        <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 px-5 text-sm font-medium border border-slate-200 dark:border-surface-border shadow-sm">
          <span>Arabic</span>
        </button>
        <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 px-5 text-sm font-medium border border-slate-200 dark:border-surface-border shadow-sm">
          <span>English</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {books.map((book) => (
          <div key={book.id} className="flex flex-col gap-3 group relative">
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-xl shadow-lg border border-slate-200 dark:border-surface-border">
              <div 
                className={`absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105 ${!book.free ? 'blur-sm scale-110' : ''}`}
                style={{ backgroundImage: `url("${book.img}")` }}
              ></div>
              {book.free ? (
                <div className="absolute top-2 right-2 bg-primary-light text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">FREE</div>
              ) : (
                <div className="absolute inset-0 bg-slate-900/60 dark:bg-background-dark/60 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center">
                  <div className="size-10 bg-primary rounded-full flex items-center justify-center text-white mb-2 shadow-lg">
                    <span className="material-symbols-outlined text-xl">lock</span>
                  </div>
                  <p className="text-white text-[10px] font-bold">Premium</p>
                </div>
              )}
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-white text-sm font-bold leading-tight line-clamp-1">{book.title}</h3>
              <p className="text-slate-500 text-[10px] font-medium mt-1 uppercase tracking-wider">{book.lang} • {book.cat}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-1 rounded-2xl bg-gradient-to-r from-primary via-primary-light to-primary mt-8">
        <div className="bg-white/90 dark:bg-surface-dark/95 backdrop-blur-sm rounded-xl p-6 relative overflow-hidden">
          <div className="relative z-10 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary-light rounded-full text-[10px] font-bold uppercase tracking-widest border border-primary/30 w-fit">
              Premium Membership
            </div>
            <h2 className="text-slate-900 dark:text-white text-xl font-black leading-tight">Elevate Your Knowledge</h2>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
              Get unlimited access to our entire library, including rare historical manuscripts.
            </p>
            <button className="w-full bg-primary text-white text-sm font-bold py-3 rounded-xl shadow-xl shadow-primary/40 hover:scale-[1.02] transition-all">
              Upgrade for $4.99/mo
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
