import React from 'react';
import { motion } from 'motion/react';

export const Tafseer: React.FC = () => {
  const lessons = [
    { id: 1, title: "Lesson 1: Introduction to Tafseer", duration: "45:30", scholar: "Maulana Tariq Jameel", date: "2 days ago", premium: true, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2W_ycH11xxvy6-WneJ5Rs62K-iiNVnZC097ZHKTMQutOGIlRe4F8yXmF_zi2hCVj8bDUnt-pjy2tPpWWymcldSjZkGQl3yt79nBAK9nLLTjAOXkg5n9ch1gDpseYC-5iZ5rPSRqjY82dOV_O3bejnEd_tfcu0Orl5XQXakanXvmQN_LkdEHApbSpYLEfIiBhzsnuhM1brCpWBjOrxdXruaU3_iWyvTcw1K3VfW52ceSZuLOPcgcZb9zuXlsuqKYARFaHCFqZmZqo" },
    { id: 2, title: "Lesson 2: Surah Al-Baqarah (Part 1)", duration: "52:15", scholar: "Maulana Tariq Jameel", date: "4 days ago", premium: true, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTgTGUWBNNenuzar9sPISwpeVZM3AMwpgS_PMkemduxD2fJ2Yuca-pqri22WECCSFylAVccFQWIU83_InMIQ_qq48_qDHACipNb9dsNB56zEnc0LYAUQSiKNp9OzwGLfGmGY-tOmXfFNlKr_NOEM03yF7C6DOX3CVDZzwT1TuMYAS-Cf2XUiqUtoo8LNYH_mqOwgHlU5kYUVjcoARHMBd2mvjoYhBkjDDHD_OO-cVh8zN2WJXUzLE-fZNbH8oFiVMAMCSd3cgKErY" },
    { id: 3, title: "Lesson 3: Surah Al-Baqarah (Part 2)", duration: "48:10", scholar: "Maulana Tariq Jameel", date: "1 week ago", premium: true, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAowgwaLtKQ-IKjgafPwFIrobcpqE9OhEjS2jfaRUZbLt6dzZ6KRnW2x0Y6PBlfkEHJcxJMlOXqT7kVKZgMLoUo1QBkEk7ja3Hu0fB3xohwFX5nRuQYVYWdZKaADfPMrDbQ58pFfHUAcIY9XSZqNgDneQOM3YhwUmNZCSiYXsZOKqrSAOXardsMxNjDSPilECI5ipB9HZHMm13O8vvfG05PIq447g489uBA0Uo3FSamkZomi30EHzqxainKGrQPwPLS3CSpH_uwwE8" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-[10px] font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-sm">verified</span> Premium Series
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Dora-e-Tafseer</h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          An intensive journey through the meanings and wisdom of the Holy Quran, presented by world-renowned scholars.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        <button className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-white text-sm font-bold shadow-sm">
          All Para
        </button>
        <button className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-white dark:bg-surface-dark px-6 text-slate-600 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-surface-border shadow-sm">
          Para 1-10
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="group flex flex-col bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border rounded-xl overflow-hidden hover:border-primary/30 transition-all cursor-pointer shadow-sm">
            <div className="relative w-full aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <img 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                src={lesson.img} 
                alt={lesson.title}
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-primary p-4 rounded-full text-white shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </div>
              </div>
              <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
                {lesson.duration}
              </div>
              {lesson.premium && (
                <div className="absolute top-3 left-3 bg-amber-500 text-black text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px] font-black">lock</span> PREMIUM
                </div>
              )}
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-slate-900 dark:text-white font-bold group-hover:text-primary-light transition-colors">{lesson.title}</h3>
              <div className="flex items-center justify-between text-slate-500 text-[10px]">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{lesson.scholar}</span>
                </div>
                <span>{lesson.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
