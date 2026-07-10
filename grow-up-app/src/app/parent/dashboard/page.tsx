"use client";

import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  CheckCircle2,
  Clock,
  Award,
  ChevronRight,
  BookOpen,
  Star,
  CalendarDays,
  AlertCircle,
  Eye,
} from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { useDataStore } from "@/stores/data-store";
import { mockUsers } from "@/stores/auth-store";
import { getInitials } from "@/lib/utils";
import SubjectIcon from "@/components/ui/SubjectIcon";
import type { Parent, Student } from "@/types";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ParentDashboard() {
  const user = useAuthStore((s) => s.user) as Parent | null;
  const { subjectProgress, grades, attendance, homeworks } = useDataStore();

  if (!user) return null;

  const initials = getInitials(user.firstName, user.lastName);

  // Find children data
  const children = user.childrenIds
    .map((id) => Object.values(mockUsers).find((u) => u.id === id))
    .filter(Boolean) as Student[];

  const child = children[0]; // Primary child

  const childGrades = child
    ? grades.filter((g) => g.studentId === child.id)
    : [];
  const childAttendance = child
    ? attendance.filter((a) => a.studentId === child.id)
    : [];

  const avg5 = childGrades.length > 0
    ? (childGrades.reduce((s, g) => s + g.grade5, 0) / childGrades.length).toFixed(1)
    : "0";

  const presentDays = childAttendance.filter((a) => a.status === "present").length;
  const totalDays = childAttendance.length;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-20 lg:pb-6"
    >
      {/* Hero */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 p-6 sm:p-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold text-white">
            {initials}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Salom, {user.firstName}! 👋
            </h1>
            <p className="text-amber-100 text-sm mt-0.5">
              Ota-Ona paneli • {user.childrenNames.length} farzand
            </p>
          </div>
        </div>
      </motion.div>

      {/* Children Selector */}
      {children.length > 0 && (
        <motion.div variants={itemVariants}>
          <h2 className="text-base font-bold text-secondary mb-3 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-500" />
            Farzandlarim
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {children.map((ch) => (
              <div
                key={ch.id}
                className="bg-white rounded-2xl border-2 border-amber-200 p-4 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-lg font-bold text-white">
                  {ch.firstName.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-secondary">
                    {ch.firstName} {ch.lastName}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {ch.className} • {ch.school}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="badge badge-primary text-[10px]">Lv. {ch.level}</span>
                    <span className="badge badge-warning text-[10px]">{ch.xp} XP</span>
                    <span className="badge badge-error text-[10px]">{ch.streak}🔥</span>
                  </div>
                </div>
                <Eye className="w-5 h-5 text-slate-300" />
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Stats for primary child */}
      {child && (
        <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "O'rtacha baho", value: avg5, icon: Star, color: "#F59E0B", bg: "bg-amber-50" },
            { label: "Davomat", value: totalDays > 0 ? `${Math.round((presentDays / totalDays) * 100)}%` : "—", icon: CheckCircle2, color: "#22C55E", bg: "bg-emerald-50" },
            { label: "Level", value: child.level, icon: TrendingUp, color: "#8B5CF6", bg: "bg-purple-50" },
            { label: "Streak", value: `${child.streak}🔥`, icon: CalendarDays, color: "#EF4444", bg: "bg-red-50" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="stat-card flex items-center gap-3"
            >
              <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-xs text-slate-500">{stat.label}</p>
                <p className="text-lg font-bold text-secondary">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Subject Progress */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-500" />
              Fan progressi
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-3.5">
            {subjectProgress.slice(0, 5).map((sp, i) => (
              <div key={sp.subjectId} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${sp.subjectColor}15` }}>
                  <SubjectIcon subjectId={sp.subjectId} size={18} color={sp.subjectColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-secondary truncate">{sp.subjectName}</span>
                    <span className="font-bold" style={{ color: sp.subjectColor }}>{sp.percentage}%</span>
                  </div>
                  <div className="progress-bar-container !h-2">
                    <motion.div
                      className="progress-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${sp.percentage}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      style={{ background: `linear-gradient(90deg, ${sp.subjectColor}, ${sp.subjectColor}aa)` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Grades */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              So&apos;nggi baholar
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-2.5">
            {childGrades.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-6">
                Hali baholar yo&apos;q
              </p>
            ) : (
              childGrades.map((grade) => (
                <div key={grade.id} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm ${
                      grade.grade5 >= 4 ? "bg-emerald-100 text-emerald-700" :
                      grade.grade5 >= 3 ? "bg-amber-100 text-amber-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {grade.grade5}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-secondary">{grade.subjectName}</p>
                      <p className="text-[11px] text-slate-400">{grade.teacherName}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-secondary">{grade.grade100}%</span>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Info Banner */}
      <motion.div variants={itemVariants} className="bg-blue-50 rounded-2xl border border-blue-100 p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-blue-700">Faqat ko&apos;rish rejimi</p>
          <p className="text-xs text-blue-500 mt-0.5">
            Ota-ona sifatida farzandingiz progressini, baholarini va davomatini ko&apos;rishingiz mumkin.
            Test ishlash, baho qo&apos;yish yoki vazifa yaratish imkoniyati yo&apos;q.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
