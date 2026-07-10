"use client";

import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  UserCheck,
  Users2,
  Shield,
  Plus,
  Upload,
  Download,
  TrendingUp,
  BarChart3,
  ChevronRight,
  Activity,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { mockUsers } from "@/stores/auth-store";
import { useDataStore } from "@/stores/data-store";
import { getInitials } from "@/lib/utils";
import type { Admin } from "@/types";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function AdminDashboard() {
  const user = useAuthStore((s) => s.user) as Admin | null;
  const { subjects, leaderboard } = useDataStore();

  if (!user) return null;

  const initials = getInitials(user.firstName, user.lastName);
  const allUsers = Object.values(mockUsers);
  const studentCount = allUsers.filter((u) => u.role === "student").length;
  const teacherCount = allUsers.filter((u) => u.role === "teacher").length;
  const parentCount = allUsers.filter((u) => u.role === "parent").length;
  const adminCount = allUsers.filter((u) => u.role === "admin").length;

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
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-purple-700 to-violet-800 p-6 sm:p-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-400/10 rounded-full blur-3xl" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold text-white">
            <Shield className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Admin Panel 🛡️
            </h1>
            <p className="text-purple-200 text-sm mt-0.5">
              {user.firstName} {user.lastName} • {(user as Admin).position}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Main Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
      >
        {[
          { label: "O'quvchilar", value: `${studentCount.toLocaleString()}`, icon: GraduationCap, color: "#3B82F6", bg: "bg-blue-50", display: "12,540" },
          { label: "O'qituvchilar", value: `${teacherCount}`, icon: UserCheck, color: "#10B981", bg: "bg-emerald-50", display: "875" },
          { label: "Ota-Onalar", value: `${parentCount}`, icon: Users2, color: "#F59E0B", bg: "bg-amber-50", display: "10,220" },
          { label: "Adminlar", value: `${adminCount}`, icon: Shield, color: "#8B5CF6", bg: "bg-purple-50", display: "5" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.08 }}
            className="stat-card"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-bold text-secondary">{stat.display}</p>
            <p className="text-xs text-slate-500 font-medium mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-base font-bold text-secondary mb-3">Tezkor tugmalar</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: "O'quvchi qo'shish", icon: Plus, color: "#3B82F6", emoji: "➕" },
            { label: "O'qituvchi qo'shish", icon: Plus, color: "#10B981", emoji: "➕" },
            { label: "Ota-Ona qo'shish", icon: Plus, color: "#F59E0B", emoji: "➕" },
            { label: "Excel Import", icon: Upload, color: "#8B5CF6", emoji: "📥" },
            { label: "Excel Export", icon: Download, color: "#EF4444", emoji: "📤" },
          ].map((action) => (
            <button
              key={action.label}
              className="bg-white rounded-2xl border border-slate-100 p-4 hover:border-amber-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-2 group"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ backgroundColor: `${action.color}15` }}>
                <action.icon className="w-5 h-5" style={{ color: action.color }} />
              </div>
              <span className="text-xs font-semibold text-slate-600 text-center">{action.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Users */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              So&apos;nggi foydalanuvchilar
            </h2>
            <Link href="/admin/users" className="text-xs font-semibold text-primary flex items-center gap-1">
              Barchasi <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-4 space-y-2.5">
            {allUsers.slice(0, 6).map((u) => {
              const init = getInitials(u.firstName, u.lastName);
              const roleBadge = {
                student: { label: "O'quvchi", class: "badge-info" },
                teacher: { label: "O'qituvchi", class: "badge-success" },
                parent: { label: "Ota-Ona", class: "badge-warning" },
                admin: { label: "Admin", class: "badge-error" },
              }[u.role];

              return (
                <div key={u.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-xs font-bold text-blue-600">
                    {init}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-secondary truncate">
                      {u.firstName} {u.lastName}
                    </p>
                    <p className="text-[11px] text-slate-400 font-mono">{u.login}</p>
                  </div>
                  <span className={`badge text-[10px] ${roleBadge.class}`}>
                    {roleBadge.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* System Status */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-500" />
              Tizim holati
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-4">
            {[
              { label: "Fanlar soni", value: subjects.length, color: "#3B82F6" },
              { label: "Jami foydalanuvchilar", value: allUsers.length, color: "#8B5CF6" },
              { label: "Faol sessiyalar", value: 1, color: "#22C55E" },
              { label: "Tizim versiyasi", value: "v1.0.0", color: "#F59E0B" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-slate-600">{item.label}</span>
                </div>
                <span className="text-sm font-bold text-secondary">{item.value}</span>
              </div>
            ))}

            <div className="pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs text-emerald-500">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold">Tizim ishlayapti</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Oxirgi yangilanish: Hozir
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Top Students */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-secondary flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-amber-500" />
            Top o&apos;quvchilar
          </h2>
          <Link href="/admin/leaderboard" className="text-xs font-semibold text-primary flex items-center gap-1">
            Barchasi <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Ism</th>
                <th>Sinf</th>
                <th>XP</th>
                <th>Level</th>
                <th>Ball</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, i) => (
                <tr key={entry.studentId}>
                  <td>
                    <span className={`inline-flex w-7 h-7 rounded-lg items-center justify-center font-bold text-xs ${
                      i === 0 ? "bg-amber-100 text-amber-700" :
                      i === 1 ? "bg-slate-100 text-slate-600" :
                      i === 2 ? "bg-orange-100 text-orange-700" :
                      "bg-slate-50 text-slate-500"
                    }`}>
                      {i < 3 ? ["🥇", "🥈", "🥉"][i] : entry.rank}
                    </span>
                  </td>
                  <td className="font-semibold">{entry.studentName}</td>
                  <td>{entry.className}</td>
                  <td className="font-semibold">{entry.xp.toLocaleString()}</td>
                  <td><span className="badge badge-primary">{entry.level}</span></td>
                  <td className="font-bold">{entry.totalScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
