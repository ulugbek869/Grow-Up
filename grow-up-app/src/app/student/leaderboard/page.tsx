"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Trophy, Medal, Flame, Star, Zap, Crown } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import { useAuthStore } from "@/stores/auth-store";
import type { Student } from "@/types";

type Tab = "class" | "school" | "republic";

export default function LeaderboardPage() {
  const { leaderboard } = useDataStore();
  const user = useAuthStore((s) => s.user) as Student | null;
  const [tab, setTab] = useState<Tab>("class");

  const podium = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-20 lg:pb-6"
    >
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-extrabold text-secondary flex items-center justify-center gap-2">
          <Trophy className="w-7 h-7 text-amber-500" />
          Leaderboard
        </h1>
        <p className="text-sm text-slate-500 mt-1">TOP o&apos;quvchilar reytingi</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center gap-2">
        {([
          { key: "class" as Tab, label: "Sinf bo'yicha" },
          { key: "school" as Tab, label: "Maktab bo'yicha" },
          { key: "republic" as Tab, label: "Respublika" },
        ]).map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              tab === t.key
                ? "bg-primary text-secondary shadow-md shadow-amber-200"
                : "bg-white text-slate-500 hover:bg-slate-50 border border-slate-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Podium */}
      <div className="flex items-end justify-center gap-3 sm:gap-6 pt-8 pb-4">
        {/* 2nd place */}
        {podium[1] && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <div className="relative">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-2xl font-bold text-slate-600 mx-auto shadow-lg">
                {podium[1].studentName.charAt(0)}
              </div>
              <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-sm">
                🥈
              </div>
            </div>
            <p className="text-sm font-bold text-secondary mt-2 truncate max-w-[100px]">
              {podium[1].studentName.split(" ")[0]}
            </p>
            <p className="text-xs text-slate-400">{podium[1].className}</p>
            <div className="mt-2 bg-slate-100 rounded-xl py-6 sm:py-8 px-4 sm:px-6">
              <p className="text-lg font-bold text-secondary">{podium[1].xp.toLocaleString()}</p>
              <p className="text-[10px] text-slate-400">XP</p>
            </div>
          </motion.div>
        )}

        {/* 1st place */}
        {podium[0] && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center -mt-6"
          >
            <div className="relative">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-3xl font-bold text-white mx-auto shadow-xl shadow-amber-200">
                {podium[0].studentName.charAt(0)}
              </div>
              <div className="absolute -top-3 -right-2 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                <Crown className="w-5 h-5 text-amber-600" />
              </div>
            </div>
            <p className="text-sm font-bold text-secondary mt-2 truncate max-w-[120px]">
              {podium[0].studentName.split(" ")[0]}
            </p>
            <p className="text-xs text-slate-400">{podium[0].className}</p>
            <div className="mt-2 bg-gradient-to-b from-amber-50 to-amber-100 rounded-xl py-8 sm:py-12 px-4 sm:px-6 border border-amber-200">
              <p className="text-xl font-bold text-secondary">{podium[0].xp.toLocaleString()}</p>
              <p className="text-[10px] text-amber-600 font-semibold">XP</p>
            </div>
          </motion.div>
        )}

        {/* 3rd place */}
        {podium[2] && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <div className="relative">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center text-2xl font-bold text-orange-700 mx-auto shadow-lg">
                {podium[2].studentName.charAt(0)}
              </div>
              <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-sm">
                🥉
              </div>
            </div>
            <p className="text-sm font-bold text-secondary mt-2 truncate max-w-[100px]">
              {podium[2].studentName.split(" ")[0]}
            </p>
            <p className="text-xs text-slate-400">{podium[2].className}</p>
            <div className="mt-2 bg-orange-50 rounded-xl py-4 sm:py-6 px-4 sm:px-6">
              <p className="text-lg font-bold text-secondary">{podium[2].xp.toLocaleString()}</p>
              <p className="text-[10px] text-slate-400">XP</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Rest of the list */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        {rest.map((entry, i) => (
          <motion.div
            key={entry.studentId}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.05 }}
            className={`flex items-center gap-4 px-5 py-3.5 transition-colors ${
              entry.studentId === user?.id
                ? "bg-amber-50 border-l-4 border-l-primary"
                : "hover:bg-slate-50 border-l-4 border-l-transparent"
            } ${i > 0 ? "border-t border-slate-100" : ""}`}
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-500">
              {entry.rank}
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center font-bold text-blue-600">
              {entry.studentName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-secondary truncate">
                {entry.studentName}
                {entry.studentId === user?.id && (
                  <span className="text-primary text-xs ml-1">(Siz)</span>
                )}
              </p>
              <p className="text-xs text-slate-400">{entry.className}</p>
            </div>
            <div className="flex items-center gap-3 text-right">
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <Star className="w-3.5 h-3.5 text-purple-400" />
                Lv.{entry.level}
              </div>
              <div>
                <p className="text-sm font-bold text-secondary">{entry.xp.toLocaleString()}</p>
                <p className="text-[10px] text-slate-400">XP</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
