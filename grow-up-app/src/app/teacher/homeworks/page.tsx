"use client";

import { motion } from "framer-motion";
import { Plus, FileText, Clock, Upload } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import { useAuthStore } from "@/stores/auth-store";
import { formatDate } from "@/lib/utils";
import type { Teacher } from "@/types";

export default function TeacherHomeworksPage() {
  const user = useAuthStore((s) => s.user) as Teacher | null;
  const { homeworks } = useDataStore();

  if (!user) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <FileText className="w-7 h-7 text-primary" />
            Uy vazifalari
          </h1>
          <p className="text-sm text-slate-500 mt-1">Vazifalar yaratish va boshqarish</p>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          Yangi vazifa
        </button>
      </div>

      <div className="space-y-3">
        {homeworks.map((hw, i) => (
          <motion.div key={hw.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-md transition-all">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${hw.status === "active" ? "bg-amber-50" : "bg-slate-50"}`}>
                  <FileText className={`w-5 h-5 ${hw.status === "active" ? "text-amber-600" : "text-slate-400"}`} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-secondary">{hw.title}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">{hw.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                    <span>{hw.subjectName}</span>
                    <span>•</span>
                    <span>{hw.className}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDate(hw.deadline)}</span>
                  </div>
                </div>
              </div>
              <span className={`badge ${hw.status === "active" ? "badge-success" : "badge-error"}`}>
                {hw.status === "active" ? "Faol" : "O'tgan"}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
