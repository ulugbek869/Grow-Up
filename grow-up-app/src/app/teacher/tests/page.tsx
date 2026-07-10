"use client";

import { motion } from "framer-motion";
import { Plus, ClipboardCheck, Timer, Star, Calendar } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import { formatDate } from "@/lib/utils";

export default function TeacherTestsPage() {
  const { tests } = useDataStore();

  const statusStyles = {
    active: { label: "Faol", badge: "badge-success" },
    upcoming: { label: "Kutilmoqda", badge: "badge-warning" },
    completed: { label: "Tugatilgan", badge: "badge-info" },
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <ClipboardCheck className="w-7 h-7 text-primary" />
            Testlar
          </h1>
          <p className="text-sm text-slate-500 mt-1">Test yaratish va boshqarish</p>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          Yangi test
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tests.map((test, i) => {
          const style = statusStyles[test.status];
          return (
            <motion.div key={test.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-base font-bold text-secondary">{test.title}</h3>
                <span className={`badge ${style.badge}`}>{style.label}</span>
              </div>
              <p className="text-sm text-slate-500 mb-3">{test.description}</p>
              <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Timer className="w-3.5 h-3.5" />{test.duration} daqiqa</span>
                <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5" />{test.totalPoints} ball</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{formatDate(test.startDate)}</span>
                <span>{test.subjectName} • {test.className}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
