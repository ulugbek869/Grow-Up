"use client";

import { motion } from "framer-motion";
import { Users, Star, Zap, Flame, Trophy, TrendingUp, BookOpen, Eye } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { mockUsers } from "@/stores/auth-store";
import { useDataStore } from "@/stores/data-store";
import { getXpForNextLevel, getInitials } from "@/lib/utils";
import type { Parent, Student } from "@/types";
import SubjectIcon from "@/components/ui/SubjectIcon";

export default function ParentChildPage() {
  const user = useAuthStore((s) => s.user) as Parent | null;
  const { subjectProgress, achievements } = useDataStore();

  if (!user) return null;

  const children = user.childrenIds
    .map((id) => Object.values(mockUsers).find((u) => u.id === id))
    .filter(Boolean) as Student[];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Users className="w-7 h-7 text-primary" />
          Farzandlarim
        </h1>
        <p className="text-sm text-slate-500 mt-1">Farzandlaringiz haqida batafsil ma&apos;lumot</p>
      </div>

      {children.map((child) => {
        const xpInfo = getXpForNextLevel(child.xp);
        const initials = getInitials(child.firstName, child.lastName);

        return (
          <motion.div key={child.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold text-white">{initials}</div>
                <div>
                  <h2 className="text-xl font-bold text-white">{child.firstName} {child.lastName}</h2>
                  <p className="text-blue-200 text-sm">{child.className} • {child.school}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center gap-1 bg-white/10 rounded-lg px-2 py-1 text-xs text-white"><Star className="w-3.5 h-3.5 text-amber-300" /> Lv.{child.level}</span>
                    <span className="flex items-center gap-1 bg-white/10 rounded-lg px-2 py-1 text-xs text-white"><Zap className="w-3.5 h-3.5 text-yellow-300" /> {child.xp} XP</span>
                    <span className="flex items-center gap-1 bg-white/10 rounded-lg px-2 py-1 text-xs text-white"><Flame className="w-3.5 h-3.5 text-orange-300" /> {child.streak}🔥</span>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs text-blue-200 mb-1">
                  <span>Level {child.level}</span>
                  <span>Level {child.level + 1}</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${xpInfo.progress}%` }} transition={{ duration: 1.5 }}
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500" />
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="p-5">
              <h3 className="text-sm font-bold text-secondary mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-500" /> Fan progressi
              </h3>
              <div className="space-y-3">
                {subjectProgress.map((sp) => (
                  <div key={sp.subjectId} className="flex items-center gap-3">
                    <span className="w-8 flex items-center justify-center">
                      <SubjectIcon subjectId={sp.subjectId} size={18} color={sp.subjectColor} />
                    </span>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-secondary">{sp.subjectName}</span>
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
          </motion.div>
        );
      })}
    </motion.div>
  );
}
