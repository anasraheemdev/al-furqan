import React from 'react';
import { motion } from 'motion/react';

export const Lectures: React.FC = () => {
  const categories = ['All', 'Juz 1', 'Juz 2', 'Juz 3', 'Favorites'];
  
  const lectures = [
    {
      id: 1,
      title: "Understanding Taqwa & Its Benefits",
      scholar: "Mufti Menk",
      duration: "28:15",
      tag: "Juz 1",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEnELQ0-55nQLGn1zdrzf296Bsd6r9BErXeQvVEE5vokNHIZaLnolVRtVtFeVURydNT9W6PO_z3huILUS8TR_oyDb_yf4Mt1B-2cYqQ9nDMp7zXoXhjLBfbPO3h9-HdMxJVGpMSOKONixW1dYRkLgSjg7BhDr4ZLA-iD_CYQ_A6iVJSjwEgh1T5R0-EsBMcvwowMsWQ31AX9m_XzjtTHsP2qwIuE2P7tk9SFq_o1E73CJ7zwNU74tar-FN6vcr1Vp12HmGymo6rBA"
    },
    {
      id: 2,
      title: "Stories of the Prophets: Adam (AS)",
      scholar: "Dr. Omar Suleiman",
      duration: "52:00",
      tag: "History",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJf4ZoI5NDZgeTSZhvkGTXh4aGX-oJN8OGIjm4bMU5YS1t53nG9DVMN8JcL2zDgx6Ouek1TZcUpY9HLHrQwEaeOfLtTHmPPPM1HCNdhM6x6xDZTjUAAwowjW-FoUDIKY7qaAUJox1LzjpJJ4EhqWaON2Vm8T58rsrvkt7YOBPDl8DUDHmuRtJR0M0Lagto6of02D_vKj-8hVPLyb7jxmr1n5kpdVbeYN9Ko3PCNNzJkGOlyABjY0LZ_hK4Lz7uvoocwZMS-138Ru8"
    },
    {
      id: 3,
      title: "Deep Dive: Surah Al-Kahf",
      scholar: "Nouman Ali Khan",
      duration: "1:12:00",
      tag: "Premium",
      locked: true,
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLB2WWrGHz3VydndJ_MAy9TUZ1b54abU3cBmTurSXL6mnD4um4I7kps5kcIAk4k6svxhwBbvRaRf9KdlAAoWyVtkLFNaGMJL3ib1tcOV11vSiOyIKDa2Blsp2hc4soztzTWL5kfM0jmTzpGMoIfU-atCbz9faCfl7M1WN4prE1UjFPVOyDT8AIMCyi2vkcl09b9EN4gpiPiav4o9cKlO5cTinOGFjBNFHMy4VWkPqrpiIZJah7iicrEWEI50G7YszS0HPKupV6JMc"
    },
    {
      id: 4,
      title: "The Mercy of Allah",
      scholar: "Yasmin Mogahed",
      duration: "34:10",
      tag: "Heart Softener",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHPqmQmOw26i_Mlzzln41yVWPXx__aZqiiPq8Y4RmzJzYVALtJKNmGERNsqDwXuI7TPxujQs4Bh_R_aQL2EdJLUxhOoAN_mQN9KKiuPngfW5XPF7i7YzKRjQOTPLhATuPOoCy_ZFQFmakhULy2ZH174fHCgOf0DNLhYOhN43bZrHzYLOeKllGcdxgMPTsGgrs7IVFv_xmttptN_sqJ4rrLIqxzMC5S0X1ovyJWdiWx1nWTMQ-aU3hSoxizxk0gXWuWjxdgZn2yeME"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight font-display">Video Lectures</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Deepen your understanding with scholarly insights.</p>
      </div>

      {/* Filter Tags */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {categories.map((cat, i) => (
          <button 
            key={cat}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all shrink-0 ${
              i === 0 
                ? 'bg-primary text-white border-primary' 
                : 'bg-white dark:bg-transparent text-slate-500 dark:text-slate-400 border-slate-200 dark:border-surface-border hover:border-primary-light hover:text-primary-light'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Card */}
      <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border shadow-lg cursor-pointer">
        <div className="aspect-video w-full relative">
          <img 
            alt="Featured Lecture" 
            className="w-full h-full object-cover opacity-90 dark:opacity-80 group-hover:scale-105 transition-transform duration-500" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGUwkCG3dtfnwdxDcPCgP3TAgyu2KqOu6tjqG9A3jK8EHN2W3W-yLMTSSsmetbAJcI_1-162-ZwEmYo3CbOAZ5GyDnNjGd8zwMmpBUHFBu-Pw9vXSbZzBJ86He6Zioty7v3LhK-ltcT8FhTVl6d_iIQ25ipXqQZu_NXt-C7kt6orAX_ud8q7YCxo9HGotp96Kh7z5JhyJNREDDiIxBneUbg4wAIm5IXQkaA6u-WgfjncJQladQ1Aqas1OKxLWqvSjq9FQ_F2HcJLk" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
              <span className="material-symbols-outlined text-white text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
            </div>
          </div>
          <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs font-bold text-white border border-white/10">
            45:20
          </div>
          <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md">
            Featured
          </div>
        </div>
        <div className="p-5">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-1 leading-tight">Surah Al-Baqarah (Ayat 1-5)</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Introduction to the qualities of the believers</p>
            </div>
            <button className="text-slate-400 hover:text-primary-light transition-colors">
              <span className="material-symbols-outlined">bookmark_add</span>
            </button>
          </div>
          <div className="mt-4 flex items-center gap-3 border-t border-slate-100 dark:border-surface-border pt-4">
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex-shrink-0">
              <img 
                alt="Scholar" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6h6gnqzW5lUt_S3hjhudXbcZwwB6S-qjQKhRN9eH1UxPJ_muxYQy8TvG8TraN-y0ahGGBbXl1XnwPV69Lvaf0-MjyYkTkTx5nSOy-L-viwVQcUHNP7O8iJPLsffqny_IhetseVhOr-ED7VyacVJRvVsUZqs_NHcaQIIlYhPegoHBTKZR8fcvzZfnv8hb62kin9q6nvohlxeIoSB-wzuSy4h5iBSeHgV9C9WxafIyvQz1LZq7V65C2Usd2KX9juMt88owmpRDpcUk" 
              />
            </div>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Sheikh Sudais</span>
            <span className="text-xs text-slate-400 dark:text-slate-500">•</span>
            <span className="text-xs text-slate-400 dark:text-slate-500">2 days ago</span>
          </div>
        </div>
      </div>

      {/* Lecture List */}
      <div className="space-y-4">
        {lectures.map((lecture) => (
          <div 
            key={lecture.id} 
            className="flex gap-4 p-3 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border hover:border-primary/30 transition-all cursor-pointer relative group overflow-hidden shadow-sm"
          >
            {lecture.locked && (
              <div className="absolute inset-0 bg-slate-100/60 dark:bg-background-dark/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
                <div className="bg-white dark:bg-surface-dark p-2 rounded-full shadow-lg border border-primary/30">
                  <span className="material-symbols-outlined text-primary-light">lock</span>
                </div>
              </div>
            )}
            <div className="relative w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden">
              <img alt={lecture.title} className="w-full h-full object-cover" src={lecture.img} />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-3xl drop-shadow-lg">play_circle</span>
              </div>
              <div className="absolute bottom-1.5 right-1.5 bg-black/70 px-1.5 py-0.5 rounded text-[10px] font-bold text-white">
                {lecture.duration}
              </div>
            </div>
            <div className="flex flex-col justify-between flex-1 py-1">
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug line-clamp-2">{lecture.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{lecture.scholar}</p>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                  lecture.tag === 'Premium' ? 'bg-primary/10 text-primary-light' : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                }`}>
                  {lecture.tag}
                </span>
                <span className="material-symbols-outlined text-slate-400 dark:text-slate-500 text-lg">more_vert</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mini Player (Floating) */}
      <div className="fixed bottom-[80px] md:bottom-8 left-4 right-4 md:left-auto md:right-8 md:w-80 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-3 shadow-2xl z-40 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex-shrink-0 overflow-hidden">
            <img 
              alt="Playing" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi8lPbpmM1uIvlebknLi_b-X8SsUbzRLuM2k10WblKdVyb2d1jP9fVz6bF3FGxT0uz1dIbC4bMsdTOYM8YA-S-fkF8LrLAd1MPHBEVoYs3aCCKbxeHzhqRLGh692ZbgaG_6ro-_eBlPLM8mRFob0KUwhn7SGiOTcuovQF0BJ5pgp8XkgoPRQaiwCbbBlOlIsH6S6ex-KyPhVrQQPzbSP6IDHQZC1usjhx2aa3kFD-bLB6oe7kw8meciC5jd0X5uyjkshX7lDSxTzY" 
            />
          </div>
          <div className="flex flex-col min-w-0">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">Surah Al-Baqarah (Ayat 1-5)</h4>
            <p className="text-[10px] text-slate-500 truncate">Sheikh Sudais</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 text-slate-700 dark:text-white hover:text-primary-light transition-colors">
            <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>pause_circle</span>
          </button>
          <button className="p-2 text-slate-700 dark:text-white hover:text-primary-light transition-colors">
            <span className="material-symbols-outlined text-xl">skip_next</span>
          </button>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-1/3"></div>
        </div>
      </div>
    </motion.div>
  );
};
