"use client";

import { motion } from "framer-motion";
import { Medal, Lock, CheckCircle2 } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import AchievementIcon from "@/components/ui/AchievementIcon";

export default function AchievementsPage() {
  const { achievements } = useDataStore();
  const unlocked = achievements.filter((a) => a.isUnlocked);
  const locked = achievements.filter((a) => !a.isUnlocked);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-20 lg:pb-6"
    >
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Medal className="w-7 h-7 text-primary" />
          Yutuqlar
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Yig&apos;ilgan badgelar: {unlocked.length}/{achievements.length}
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-secondary">Umumiy progress</span>
          <span className="text-sm font-bold text-primary">
            {Math.round((unlocked.length / achievements.length) * 100)}%
          </span>
        </div>
        <div className="progress-bar-container">
          <motion.div
            className="progress-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${(unlocked.length / achievements.length) * 100}%` }}
            transition={{ duration: 1.2 }}
          />
        </div>
      </div>

      {/* Unlocked */}
      {unlocked.length > 0 && (
        <div>
          <h2 className="text-base font-bold text-secondary mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            Ochilgan ({unlocked.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {unlocked.map((ach, i) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl border-2 border-amber-200 p-5 text-center hover:shadow-lg transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600" />
                <div className="mb-3 flex justify-center">
                  <AchievementIcon iconStr={ach.icon} size={36} />
                </div>
                <h3 className="text-sm font-bold text-secondary">{ach.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{ach.description}</p>
                <div className="mt-3 badge badge-success">
                  <CheckCircle2 className="w-3 h-3" />
                  Ochildi
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Locked */}
      {locked.length > 0 && (
        <div>
          <h2 className="text-base font-bold text-secondary mb-3 flex items-center gap-2">
            <Lock className="w-5 h-5 text-slate-400" />
            Yopiq ({locked.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {locked.map((ach, i) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.06 }}
                className="bg-white rounded-2xl border border-slate-100 p-5 text-center opacity-75 hover:opacity-100 transition-all"
              >
                <div className="mb-3 flex justify-center grayscale">
                  <AchievementIcon iconStr={ach.icon} size={36} />
                </div>
                <h3 className="text-sm font-bold text-secondary">{ach.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{ach.description}</p>
                <div className="mt-3">
                  <div className="progress-bar-container !h-2">
                    <motion.div
                      className="progress-bar-fill"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.min((ach.progress / ach.target) * 100, 100)}%`,
                      }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {ach.progress} / {ach.target}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
