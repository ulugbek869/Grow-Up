"use client";

import { motion } from "framer-motion";
import { BarChart3, Users, TrendingUp, TrendingDown, Activity, BookOpen, Target } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import { mockUsers } from "@/stores/auth-store";
import SubjectIcon from "@/components/ui/SubjectIcon";

export default function AdminAnalyticsPage() {
  const { subjectProgress, leaderboard } = useDataStore();
  const allUsers = Object.values(mockUsers);

  const chartData = [
    { month: "Yan", students: 8200, active: 7100 },
    { month: "Fev", students: 9100, active: 7800 },
    { month: "Mar", students: 9800, active: 8500 },
    { month: "Apr", students: 10500, active: 9200 },
    { month: "May", students: 11200, active: 9800 },
    { month: "Iyn", students: 12000, active: 10500 },
    { month: "Iyl", students: 12540, active: 11200 },
  ];

  const maxStudents = Math.max(...chartData.map((d) => d.students));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <BarChart3 className="w-7 h-7 text-primary" />
          Analitika
        </h1>
        <p className="text-sm text-slate-500 mt-1">Platforma statistikasi va tahlillari</p>
      </div>

      {/* Growth Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Oylik o'sish", value: "+12%", icon: TrendingUp, color: "#22C55E", bg: "bg-emerald-50" },
          { label: "Faol foydalanuvchilar", value: "89%", icon: Activity, color: "#3B82F6", bg: "bg-blue-50" },
          { label: "O'rtacha XP", value: "3,490", icon: Target, color: "#F59E0B", bg: "bg-amber-50" },
          { label: "Fanlar soni", value: "27", icon: BookOpen, color: "#8B5CF6", bg: "bg-purple-50" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
            className="stat-card">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
            </div>
            <p className="text-xl font-bold text-secondary">{stat.value}</p>
            <p className="text-xs text-slate-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h2 className="text-base font-bold text-secondary mb-4">O&apos;quvchilar o&apos;sishi</h2>
        <div className="flex items-end gap-3 h-48">
          {chartData.map((d, i) => (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(d.students / maxStudents) * 100}%` }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.08 }}
                className="w-full rounded-t-lg bg-gradient-to-t from-primary to-primary-light relative group"
              >
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-secondary text-white text-[10px] px-2 py-0.5 rounded-md font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {d.students.toLocaleString()}
                </div>
              </motion.div>
              <span className="text-[10px] text-slate-400 font-medium">{d.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subject Difficulty */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <h2 className="text-base font-bold text-secondary mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            Eng yuqori progress
          </h2>
          <div className="space-y-3">
            {subjectProgress.sort((a, b) => b.percentage - a.percentage).slice(0, 5).map((sp) => (
              <div key={sp.subjectId} className="flex items-center gap-3">
                <span className="w-6 flex items-center justify-center">
                  <SubjectIcon subjectId={sp.subjectId} size={18} color={sp.subjectColor} />
                </span>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-secondary">{sp.subjectName}</span>
                    <span className="font-bold" style={{ color: sp.subjectColor }}>{sp.percentage}%</span>
                  </div>
                  <div className="progress-bar-container !h-2">
                    <div className="progress-bar-fill" style={{ width: `${sp.percentage}%`, background: sp.subjectColor }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <h2 className="text-base font-bold text-secondary mb-4 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-red-500" />
            Eng past progress
          </h2>
          <div className="space-y-3">
            {subjectProgress.sort((a, b) => a.percentage - b.percentage).slice(0, 5).map((sp) => (
              <div key={sp.subjectId} className="flex items-center gap-3">
                <span className="w-6 flex items-center justify-center">
                  <SubjectIcon subjectId={sp.subjectId} size={18} color={sp.subjectColor || "#EF4444"} />
                </span>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-secondary">{sp.subjectName}</span>
                    <span className="font-bold text-red-500">{sp.percentage}%</span>
                  </div>
                  <div className="progress-bar-container !h-2">
                    <div className="progress-bar-fill" style={{ width: `${sp.percentage}%`, background: "#EF4444" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
