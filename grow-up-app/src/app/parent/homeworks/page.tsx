"use client";

import { motion } from "framer-motion";
import { FileText, Clock } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import { formatDate } from "@/lib/utils";

export default function ParentHomeworksPage() {
  const { homeworks } = useDataStore();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <FileText className="w-7 h-7 text-primary" />
          Uy vazifalari
        </h1>
        <p className="text-sm text-slate-500 mt-1">Farzandingizga berilgan vazifalar</p>
      </div>

      <div className="space-y-3">
        {homeworks.map((hw, i) => (
          <motion.div key={hw.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className={`bg-white rounded-2xl border p-4 flex items-center gap-4 ${
              hw.status === "active" ? "border-amber-200 bg-amber-50/30" : "border-slate-100"
            }`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
              hw.status === "active" ? "bg-amber-100" : "bg-slate-100"
            }`}>
              <FileText className={`w-5 h-5 ${hw.status === "active" ? "text-amber-600" : "text-slate-400"}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-secondary truncate">{hw.title}</h3>
              <p className="text-xs text-slate-400">{hw.subjectName} • {hw.teacherName}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <span className={`badge ${hw.status === "active" ? "badge-success" : "badge-error"}`}>
                {hw.status === "active" ? "Faol" : "O'tgan"}
              </span>
              <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 justify-end">
                <Clock className="w-3 h-3" />{formatDate(hw.deadline)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
