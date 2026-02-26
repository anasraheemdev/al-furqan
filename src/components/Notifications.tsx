import React from 'react';
import { motion } from 'motion/react';

export const Notifications: React.FC = () => {
  const notifications = [
    {
      id: 1,
      title: "New Lecture Available",
      message: "Maulana Tariq Jameel just uploaded a new lecture on 'Patience in Islam'.",
      time: "10 mins ago",
      type: "lecture",
      unread: true
    },
    {
      id: 2,
      title: "Prayer Time Reminder",
      message: "Asr prayer is in 15 minutes. Don't forget to prepare for Salah.",
      time: "1 hour ago",
      type: "prayer",
      unread: true
    },
    {
      id: 3,
      title: "Scholar Answered",
      message: "Your question about 'Zakat on Gold' has been answered by a certified scholar.",
      time: "3 hours ago",
      type: "ask",
      unread: false
    },
    {
      id: 4,
      title: "Library Update",
      message: "A new book 'The Sealed Nectar' has been added to the English section.",
      time: "Yesterday",
      type: "library",
      unread: false
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'lecture': return 'play_circle';
      case 'prayer': return 'schedule';
      case 'ask': return 'chat_bubble';
      case 'library': return 'menu_book';
      default: return 'notifications';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900 dark:text-white text-3xl font-black tracking-tight">Notifications</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Stay updated with your spiritual journey.</p>
        </div>
        <button className="text-primary-light text-xs font-bold uppercase tracking-widest hover:underline">
          Mark all as read
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((notif) => (
          <div 
            key={notif.id} 
            className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 ${
              notif.unread 
                ? 'bg-primary/5 border-primary/20 dark:bg-primary/10' 
                : 'bg-white dark:bg-surface-dark border-slate-200 dark:border-surface-border'
            }`}
          >
            <div className={`size-12 rounded-xl flex items-center justify-center shrink-0 ${
              notif.unread ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-white/5 text-slate-400'
            }`}>
              <span className="material-symbols-outlined">{getIcon(notif.type)}</span>
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h3 className={`text-sm font-bold ${notif.unread ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                  {notif.title}
                </h3>
                <span className="text-[10px] text-slate-400 font-medium">{notif.time}</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {notif.message}
              </p>
            </div>
            {notif.unread && (
              <div className="size-2 rounded-full bg-primary mt-2"></div>
            )}
          </div>
        ))}
      </div>

      <div className="pt-10 text-center">
        <p className="text-slate-400 text-xs">No more notifications to show.</p>
      </div>
    </motion.div>
  );
};
