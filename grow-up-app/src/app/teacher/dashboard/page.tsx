"use client";

import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  ClipboardCheck,
  FileText,
  TrendingUp,
  Calendar,
  Clock,
  Plus,
  ChevronRight,
  BarChart3,
  Star,
  UserCheck,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { useDataStore } from "@/stores/data-store";
import { getInitials, formatDate } from "@/lib/utils";
import type { Teacher } from "@/types";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function TeacherDashboard() {
  const user = useAuthStore((s) => s.user) as Teacher | null;
  const { homeworks, tests, attendance, grades } = useDataStore();

  if (!user) return null;

  const initials = getInitials(user.firstName, user.lastName);
  const todayAttendance = attendance.filter((a) => a.date === "2026-07-09");
  const presentCount = todayAttendance.filter((a) => a.status === "present").length;
  const absentCount = todayAttendance.filter((a) => a.status === "absent").length;
  const activeHw = homeworks.filter((h) => h.status === "active" && h.teacherId === user.id);
  const activeTests = tests.filter((t) => t.status === "active");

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
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 p-6 sm:p-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold text-white">
            {initials}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Salom, {user.firstName}! 👋
            </h1>
            <p className="text-emerald-200 text-sm mt-0.5">
              {user.subjectNames.join(", ")} • {user.experience}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
      >
        {[
          { label: "O'quvchilar", value: user.totalStudents, icon: Users, color: "#3B82F6", bg: "bg-blue-50" },
          { label: "Sinflar", value: user.totalClasses, icon: BookOpen, color: "#8B5CF6", bg: "bg-purple-50" },
          { label: "Faol testlar", value: activeTests.length, icon: ClipboardCheck, color: "#10B981", bg: "bg-emerald-50" },
          { label: "O'rtacha baho", value: user.averageGrade.toFixed(1), icon: Star, color: "#F59E0B", bg: "bg-amber-50" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.08 }}
            className="stat-card flex items-center gap-3"
          >
            <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              <p className="text-lg font-bold text-secondary">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-base font-bold text-secondary mb-3">Tezkor amallar</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Vazifa yaratish", icon: FileText, href: "/teacher/homeworks", color: "#F59E0B" },
            { label: "Test yaratish", icon: ClipboardCheck, href: "/teacher/tests", color: "#8B5CF6" },
            { label: "Baho qo'yish", icon: Star, href: "/teacher/grades", color: "#22C55E" },
            { label: "Davomat", icon: UserCheck, href: "/teacher/attendance", color: "#3B82F6" },
          ].map((action) => (
            <Link key={action.label} href={action.href}>
              <div className="bg-white rounded-2xl border border-slate-100 p-4 hover:border-amber-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex items-center gap-3 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${action.color}15` }}>
                  <action.icon className="w-5 h-5" style={{ color: action.color }} />
                </div>
                <span className="text-sm font-semibold text-secondary">{action.label}</span>
                <Plus className="w-4 h-4 text-slate-300 ml-auto group-hover:text-primary transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Attendance Today */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-500" />
              Bugungi davomat
            </h2>
            <Link href="/teacher/attendance" className="text-xs font-semibold text-primary flex items-center gap-1">
              Barchasi <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-5">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 p-3 rounded-xl bg-emerald-50 text-center">
                <p className="text-2xl font-bold text-emerald-600">{presentCount}</p>
                <p className="text-xs text-emerald-500 font-medium">Kelgan</p>
              </div>
              <div className="flex-1 p-3 rounded-xl bg-red-50 text-center">
                <p className="text-2xl font-bold text-red-500">{absentCount}</p>
                <p className="text-xs text-red-400 font-medium">Kelmagan</p>
              </div>
              <div className="flex-1 p-3 rounded-xl bg-amber-50 text-center">
                <p className="text-2xl font-bold text-amber-600">
                  {todayAttendance.filter((a) => a.status === "excused").length}
                </p>
                <p className="text-xs text-amber-500 font-medium">Sababli</p>
              </div>
            </div>

            <div className="space-y-2">
              {todayAttendance.slice(0, 4).map((att) => (
                <div key={att.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    att.status === "present" ? "bg-emerald-100 text-emerald-700" :
                    att.status === "absent" ? "bg-red-100 text-red-600" :
                    "bg-amber-100 text-amber-600"
                  }`}>
                    {att.status === "present" ? "✓" : att.status === "absent" ? "✗" : "!"}
                  </div>
                  <span className="text-sm font-medium text-secondary flex-1">{att.studentName}</span>
                  <span className={`badge text-[10px] ${
                    att.status === "present" ? "badge-success" :
                    att.status === "absent" ? "badge-error" : "badge-warning"
                  }`}>
                    {att.status === "present" ? "Kelgan" : att.status === "absent" ? "Kelmagan" : "Sababli"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Recent Grades */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-emerald-500" />
              So&apos;nggi baholar
            </h2>
            <Link href="/teacher/grades" className="text-xs font-semibold text-primary flex items-center gap-1">
              Barchasi <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-2.5">
            {grades.slice(0, 5).map((grade) => (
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
                    <p className="text-sm font-semibold text-secondary">{grade.studentName}</p>
                    <p className="text-[11px] text-slate-400">{grade.subjectName}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-secondary">{grade.grade100}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Active Homeworks */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-secondary flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-500" />
            Faol vazifalar
          </h2>
          <Link href="/teacher/homeworks" className="text-xs font-semibold text-primary flex items-center gap-1">
            Barchasi <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {activeHw.map((hw) => (
            <div key={hw.id} className="bg-white rounded-2xl border border-slate-100 p-4 hover:shadow-md transition-all">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-secondary">{hw.title}</h3>
                  <p className="text-xs text-slate-400">{hw.subjectName} • {hw.className}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                Muddat: {formatDate(hw.deadline)}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
