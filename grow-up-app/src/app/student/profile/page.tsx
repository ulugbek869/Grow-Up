"use client";

import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  School,
  Star,
  Zap,
  Trophy,
  Flame,
  Medal,
  Camera,
  Edit3,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useDataStore } from "@/stores/data-store";
import { getXpForNextLevel, getInitials } from "@/lib/utils";
import type { Student } from "@/types";

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user) as Student | null;
  const { achievements, leaderboard } = useDataStore();

  if (!user) return null;

  const xpInfo = getXpForNextLevel(user.xp);
  const initials = getInitials(user.firstName, user.lastName);
  const unlockedCount = achievements.filter((a) => a.isUnlocked).length;
  const myRank = leaderboard.find((l) => l.studentId === user.id);

  const profileItems = [
    { icon: Mail, label: "Email", value: user.email },
    { icon: Phone, label: "Telefon", value: user.phone },
    { icon: Calendar, label: "Tug'ilgan sana", value: user.birthDate },
    { icon: School, label: "Maktab", value: user.school },
    { icon: GraduationCap, label: "Sinf", value: user.className },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-20 lg:pb-6 max-w-3xl mx-auto"
    >
      {/* Profile Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-secondary via-secondary to-secondary-light p-6 sm:p-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="relative group">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-amber-500/30">
              {initials}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-lg bg-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-4 h-4 text-secondary" />
            </button>
          </div>

          <h1 className="text-xl font-bold text-white mt-4">
            {user.firstName} {user.lastName}
          </h1>
          <p className="text-blue-200 text-sm font-mono">{user.login}</p>

          {/* Quick Stats */}
          <div className="flex items-center gap-4 mt-5">
            {[
              { icon: Star, label: `Lv. ${user.level}`, color: "text-amber-400" },
              { icon: Zap, label: `${user.xp} XP`, color: "text-yellow-400" },
              { icon: Trophy, label: myRank ? `#${myRank.rank}` : "-", color: "text-orange-400" },
              { icon: Flame, label: `${user.streak}🔥`, color: "text-red-400" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-1.5 bg-white/10 rounded-xl px-3 py-2 backdrop-blur-sm"
              >
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                <span className="text-white text-sm font-semibold">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* XP Progress */}
          <div className="w-full max-w-sm mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-blue-200">Level {user.level}</span>
              <span className="text-blue-200">Level {user.level + 1}</span>
            </div>
            <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${xpInfo.progress}%` }}
                transition={{ duration: 1.5 }}
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
              />
            </div>
            <p className="text-[11px] text-blue-300 mt-1">{xpInfo.progress}% — {xpInfo.next - xpInfo.current} XP qoldi</p>
          </div>
        </div>
      </motion.div>

      {/* Profile Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl border border-slate-100 p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-secondary">Shaxsiy ma&apos;lumotlar</h2>
          <button className="flex items-center gap-1.5 text-sm text-primary font-semibold hover:text-primary-dark transition-colors">
            <Edit3 className="w-4 h-4" />
            Tahrirlash
          </button>
        </div>

        <div className="space-y-4">
          {profileItems.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{item.label}</p>
                <p className="text-sm font-semibold text-secondary">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {[
          { label: "Sertifikatlar", value: 0, icon: "🎓", color: "bg-emerald-50" },
          { label: "Yutuqlar", value: unlockedCount, icon: "🏅", color: "bg-amber-50" },
          { label: "Umumiy ball", value: user.totalScore, icon: "⭐", color: "bg-purple-50" },
          { label: "Streak", value: `${user.streak} kun`, icon: "🔥", color: "bg-red-50" },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.color} rounded-2xl p-4 text-center border border-slate-100`}>
            <div className="text-2xl mb-1">{stat.icon}</div>
            <p className="text-lg font-bold text-secondary">{stat.value}</p>
            <p className="text-xs text-slate-500">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
