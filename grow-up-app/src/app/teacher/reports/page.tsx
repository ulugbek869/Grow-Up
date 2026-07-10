"use client";

import { motion } from "framer-motion";
import { BarChart3, Download, TrendingUp, Users, Star, BookOpen } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import SubjectIcon from "@/components/ui/SubjectIcon";

export default function ReportsPage() {
  const { subjectProgress, leaderboard, grades } = useDataStore();

  const avgGrade = grades.length > 0
    ? (grades.reduce((s, g) => s + g.grade5, 0) / grades.length).toFixed(1)
    : "0";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-primary" />
            Hisobotlar
          </h1>
          <p className="text-sm text-slate-500 mt-1">Sinf va fan statistikasi</p>
        </div>
        <button className="btn-secondary flex items-center gap-2 text-sm !py-2">
          <Download className="w-4 h-4" /> Excel yuklash
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "O'rtacha baho", value: avgGrade, icon: Star, color: "#F59E0B", bg: "bg-amber-50" },
          { label: "Jami baholar", value: grades.length, icon: BookOpen, color: "#3B82F6", bg: "bg-blue-50" },
          { label: "Top o'quvchi", value: leaderboard[0]?.studentName.split(" ")[0] || "—", icon: TrendingUp, color: "#22C55E", bg: "bg-emerald-50" },
          { label: "Fanlar soni", value: subjectProgress.length, icon: BookOpen, color: "#8B5CF6", bg: "bg-purple-50" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
            className="stat-card">
            <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-2`}>
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </div>
            <p className="text-xl font-bold text-secondary">{stat.value}</p>
            <p className="text-xs text-slate-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Subject Performance */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h2 className="text-base font-bold text-secondary mb-4">Fan bo&apos;yicha natijalar</h2>
        <div className="space-y-3">
          {subjectProgress.map((sp, i) => (
            <motion.div key={sp.subjectId} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.05 }}
              className="flex items-center gap-3">
              <span className="w-8 flex items-center justify-center">
                <SubjectIcon subjectId={sp.subjectId} size={18} color={sp.subjectColor} />
              </span>
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-semibold text-secondary">{sp.subjectName}</span>
                  <span className="font-bold" style={{ color: sp.subjectColor }}>{sp.percentage}%</span>
                </div>
                <div className="progress-bar-container !h-2">
                  <motion.div className="progress-bar-fill" initial={{ width: 0 }}
                    animate={{ width: `${sp.percentage}%` }} transition={{ duration: 1, delay: 0.5 + i * 0.08 }}
                    style={{ background: sp.subjectColor }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
