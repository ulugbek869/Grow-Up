"use client";

import { motion } from "framer-motion";
import {
  Flame,
  Zap,
  Star,
  TrendingUp,
  BookOpen,
  ClipboardCheck,
  FileText,
  Trophy,
  GraduationCap,
  ChevronRight,
  Clock,
  ArrowUpRight,
  Sparkles,
  Target,
  CalendarDays,
  Award,
} from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { useDataStore } from "@/stores/data-store";
import { getXpForNextLevel } from "@/lib/utils";
import SubjectIcon from "@/components/ui/SubjectIcon";
import AchievementIcon from "@/components/ui/AchievementIcon";
import type { Student } from "@/types";

const quickAccess = [
  { label: "Fanlar", icon: BookOpen, href: "/student/subjects", color: "#3B82F6", bg: "bg-blue-50" },
  { label: "Testlar", icon: ClipboardCheck, href: "/student/tests", color: "#8B5CF6", bg: "bg-purple-50" },
  { label: "Vazifalar", icon: FileText, href: "/student/homeworks", color: "#F59E0B", bg: "bg-amber-50" },
  { label: "Reyting", icon: Trophy, href: "/student/leaderboard", color: "#EF4444", bg: "bg-red-50" },
  { label: "Sertifikatlar", icon: GraduationCap, href: "/student/certificates", color: "#10B981", bg: "bg-emerald-50" },
  { label: "AI Mentor", icon: Sparkles, href: "/student/ai-chat", color: "#EC4899", bg: "bg-pink-50" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function StudentDashboard() {
  const user = useAuthStore((s) => s.user) as Student | null;
  const { subjectProgress, homeworks, tests, leaderboard, achievements, notifications, grades } = useDataStore();

  if (!user) return null;

  const xpInfo = getXpForNextLevel(user.xp);
  const activeHomeworks = homeworks.filter((h) => h.status === "active");
  const activeTests = tests.filter((t) => t.status === "active");
  const recentGrades = grades.filter((g) => g.studentId === user.id).slice(0, 4);
  const unlockedAchievements = achievements.filter((a) => a.isUnlocked);
  const myRank = leaderboard.find((l) => l.studentId === user.id);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-20 lg:pb-6"
    >
      {/* Hero Section */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-secondary via-secondary to-secondary-light p-6 sm:p-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-amber-500/30">
              {user.firstName.charAt(0)}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">
                Salom, {user.firstName}! 👋
              </h1>
              <p className="text-blue-200 text-sm mt-0.5">
                {user.className} • {user.school}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Streak */}
            <div className="flex items-center gap-1.5 bg-white/10 rounded-xl px-3 py-2 backdrop-blur-sm">
              <Flame className="w-5 h-5 text-orange-400" />
              <span className="text-white font-bold text-sm">{user.streak}</span>
              <span className="text-blue-200 text-xs hidden sm:inline">kun</span>
            </div>

            {/* Level */}
            <div className="flex items-center gap-1.5 bg-white/10 rounded-xl px-3 py-2 backdrop-blur-sm">
              <Star className="w-5 h-5 text-amber-400" />
              <span className="text-white font-bold text-sm">Lv. {user.level}</span>
            </div>
          </div>
        </div>

        {/* XP Progress */}
        <div className="relative z-10 mt-5">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-blue-200 flex items-center gap-1">
              <Zap className="w-4 h-4 text-amber-400" />
              {user.xp.toLocaleString()} XP
            </span>
            <span className="text-blue-300 text-xs">
              Level {user.level + 1} gacha {xpInfo.next - xpInfo.current} XP
            </span>
          </div>
          <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpInfo.progress}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
            />
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: "XP Ball", value: user.xp.toLocaleString(), icon: Zap, color: "#F59E0B", bg: "bg-amber-50" },
          { label: "Level", value: user.level, icon: Star, color: "#8B5CF6", bg: "bg-purple-50" },
          { label: "Reyting", value: myRank ? `#${myRank.rank}` : "-", icon: Trophy, color: "#EF4444", bg: "bg-red-50" },
          { label: "Streak", value: `${user.streak} 🔥`, icon: Flame, color: "#F97316", bg: "bg-orange-50" },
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
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              <p className="text-lg font-bold text-secondary">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Access */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-secondary">Tezkor kirish</h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {quickAccess.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.05 }}
            >
              <Link
                href={item.href}
                className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white border border-slate-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center transition-transform group-hover:scale-110`}>
                  <item.icon className="w-5 h-5" style={{ color: item.color }} />
                </div>
                <span className="text-xs font-semibold text-slate-600">{item.label}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Subject Progress - spans 2 cols */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Fan progressi
            </h2>
            <Link href="/student/subjects" className="text-xs font-semibold text-primary hover:text-primary-dark flex items-center gap-1">
              Barchasi <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 space-y-4">
            {subjectProgress.slice(0, 6).map((sp, i) => (
              <motion.div
                key={sp.subjectId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.06 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${sp.subjectColor}15` }}>
                  <SubjectIcon subjectId={sp.subjectId} size={20} color={sp.subjectColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-secondary truncate">{sp.subjectName}</span>
                    <span className="text-sm font-bold" style={{ color: sp.subjectColor }}>{sp.percentage}%</span>
                  </div>
                  <div className="progress-bar-container !h-2">
                    <motion.div
                      className="progress-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${sp.percentage}%` }}
                      transition={{ duration: 1.2, delay: 0.8 + i * 0.1 }}
                      style={{ background: `linear-gradient(90deg, ${sp.subjectColor}, ${sp.subjectColor}aa)` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {sp.completedLessons}/{sp.totalLessons} dars
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Sidebar Column */}
        <div className="space-y-5">
          {/* Today's Tasks */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-secondary flex items-center gap-2">
                <Target className="w-5 h-5 text-error" />
                Bugungi vazifalar
              </h2>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 p-4 space-y-3">
              {activeHomeworks.length === 0 && activeTests.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-4">
                  Bugun vazifa yo&apos;q 🎉
                </p>
              ) : (
                <>
                  {activeTests.map((test) => (
                    <div key={test.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-purple-50/50 border border-purple-100">
                      <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                        <ClipboardCheck className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-secondary truncate">{test.title}</p>
                        <p className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {test.duration} daqiqa
                        </p>
                      </div>
                      <span className="badge badge-info text-[10px]">Test</span>
                    </div>
                  ))}
                  {activeHomeworks.slice(0, 3).map((hw) => (
                    <div key={hw.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-amber-50/50 border border-amber-100">
                      <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-amber-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-secondary truncate">{hw.title}</p>
                        <p className="text-xs text-slate-400">{hw.subjectName}</p>
                      </div>
                      <span className="badge badge-warning text-[10px]">Vazifa</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </motion.div>

          {/* Recent Grades */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-secondary flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-success" />
                So&apos;nggi baholar
              </h2>
              <Link href="/student/results" className="text-xs font-semibold text-primary hover:text-primary-dark flex items-center gap-1">
                Barchasi <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 p-4 space-y-2.5">
              {recentGrades.map((grade) => (
                <div key={grade.id} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm ${
                      grade.grade5 >= 4 ? "bg-emerald-100 text-emerald-700" : grade.grade5 >= 3 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                    }`}>
                      {grade.grade5}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-secondary">{grade.subjectName}</p>
                      <p className="text-[11px] text-slate-400">{grade.type === "daily" ? "Darsda" : grade.type === "test" ? "Test" : "Vazifa"}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-secondary">{grade.grade100}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Leaderboard Preview */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              Leaderboard
            </h2>
            <Link href="/student/leaderboard" className="text-xs font-semibold text-primary hover:text-primary-dark flex items-center gap-1">
              Barchasi <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-4">
            {leaderboard.slice(0, 5).map((entry, i) => (
              <div
                key={entry.studentId}
                className={`flex items-center gap-3 p-2.5 rounded-xl transition-colors ${
                  entry.studentId === user.id ? "bg-amber-50 border border-amber-200" : "hover:bg-slate-50"
                } ${i > 0 ? "mt-2" : ""}`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                  i === 0 ? "bg-amber-100 text-amber-700" : i === 1 ? "bg-slate-100 text-slate-600" : i === 2 ? "bg-orange-100 text-orange-700" : "bg-slate-50 text-slate-500"
                }`}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : entry.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-secondary truncate">
                    {entry.studentName}
                    {entry.studentId === user.id && <span className="text-primary ml-1 text-xs">(Siz)</span>}
                  </p>
                  <p className="text-[11px] text-slate-400">{entry.className}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-secondary">{entry.xp.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-400">XP</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements Preview */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-500" />
              Yutuqlar
            </h2>
            <Link href="/student/achievements" className="text-xs font-semibold text-primary hover:text-primary-dark flex items-center gap-1">
              Barchasi <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {achievements.slice(0, 6).map((ach) => (
              <div
                key={ach.id}
                className={`text-center p-3 rounded-xl border transition-all ${
                  ach.isUnlocked
                    ? "border-amber-200 bg-amber-50/50"
                    : "border-slate-100 bg-slate-50/50 opacity-60"
                }`}
              >
                <div className="mb-1 flex justify-center">
                  <AchievementIcon iconStr={ach.icon} size={24} />
                </div>
                <p className="text-[11px] font-semibold text-secondary leading-tight">{ach.title.replace(/^[^\s]+\s/, "")}</p>
                {!ach.isUnlocked && (
                  <div className="mt-1.5">
                    <div className="progress-bar-container !h-1.5">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${Math.min((ach.progress / ach.target) * 100, 100)}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5">{ach.progress}/{ach.target}</p>
                  </div>
                )}
                {ach.isUnlocked && (
                  <p className="text-[10px] text-emerald-500 font-semibold mt-1">✅ Ochildi</p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
