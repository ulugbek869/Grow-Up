"use client";

import { motion } from "framer-motion";
import { Bell, CheckCircle2, AlertCircle, Info, Megaphone, Trash2 } from "lucide-react";
import { useDataStore } from "@/stores/data-store";

export default function ParentNotificationsPage() {
  const { notifications } = useDataStore();

  const typeConfig = {
    info: { icon: Info, color: "text-blue-500", bg: "bg-blue-50", border: "border-blue-100" },
    success: { icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50", border: "border-emerald-100" },
    warning: { icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-50", border: "border-amber-100" },
    announcement: { icon: Megaphone, color: "text-purple-500", bg: "bg-purple-50", border: "border-purple-100" },
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <Bell className="w-7 h-7 text-primary" />
            Bildirishnomalar
          </h1>
          <p className="text-sm text-slate-500 mt-1">Barcha bildirishnomalar</p>
        </div>
        <button className="text-sm font-semibold text-primary hover:text-primary-dark">
          Hammasini o&apos;qilgan deb belgilash
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((notif, i) => {
          const cfg = typeConfig[notif.type as keyof typeof typeConfig] || typeConfig.info;
          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`bg-white rounded-2xl border p-4 flex items-start gap-4 transition-all ${
                notif.isRead ? "border-slate-100" : `${cfg.border} ${cfg.bg}`
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                <cfg.icon className={`w-5 h-5 ${cfg.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`text-sm font-bold ${notif.isRead ? "text-slate-500" : "text-secondary"}`}>{notif.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{notif.message}</p>
                <p className="text-[10px] text-slate-300 mt-1">{notif.createdAt}</p>
              </div>
              {!notif.isRead && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />}
              <button className="p-1.5 rounded-lg hover:bg-red-50 text-slate-300 hover:text-red-400 transition-colors flex-shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
