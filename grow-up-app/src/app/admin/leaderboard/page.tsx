"use client";

import { motion } from "framer-motion";
import { Trophy, Crown, Star } from "lucide-react";
import { useDataStore } from "@/stores/data-store";

export default function AdminLeaderboardPage() {
  const { leaderboard } = useDataStore();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2"><Trophy className="w-7 h-7 text-primary" />Leaderboard</h1>
        <p className="text-sm text-slate-500 mt-1">Umumiy reyting</p>
      </div>

      {/* Podium */}
      <div className="flex items-end justify-center gap-4 sm:gap-8 pt-8 pb-4">
        {leaderboard.slice(0, 3).map((entry, i) => {
          const order = [1, 0, 2];
          const idx = order[i];
          const e = leaderboard[idx];
          if (!e) return null;
          const heights = ["py-12", "py-8", "py-6"];
          const sizes = ["w-20 h-20", "w-16 h-16", "w-16 h-16"];
          const bgs = ["from-amber-400 to-amber-600", "from-slate-200 to-slate-300", "from-orange-200 to-orange-300"];
          return (
            <motion.div key={e.studentId} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }}
              className={`text-center ${idx === 0 ? "-mt-6" : ""}`}>
              <div className="relative mx-auto">
                <div className={`${sizes[idx]} rounded-2xl bg-gradient-to-br ${bgs[idx]} flex items-center justify-center text-2xl font-bold text-white mx-auto shadow-lg`}>
                  {e.studentName.charAt(0)}
                </div>
                {idx === 0 && <Crown className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 text-amber-500" />}
              </div>
              <p className="text-sm font-bold text-secondary mt-2">{e.studentName.split(" ")[0]}</p>
              <p className="text-xs text-slate-400">{e.className}</p>
              <div className={`mt-2 rounded-xl px-6 ${heights[idx]} flex flex-col items-center justify-center ${
                idx === 0 ? "bg-amber-50 border border-amber-200" : idx === 1 ? "bg-slate-50" : "bg-orange-50"
              }`}>
                <p className="text-lg font-bold text-secondary">{e.xp.toLocaleString()}</p>
                <p className="text-[10px] text-slate-400">XP</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full Table */}
      <div className="table-container"><table><thead><tr><th>#</th><th>O&apos;quvchi</th><th>Sinf</th><th>XP</th><th>Level</th><th>Ball</th></tr></thead><tbody>
        {leaderboard.map((e, i) => (
          <motion.tr key={e.studentId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.04 }}>
            <td><span className={`inline-flex w-7 h-7 rounded-lg items-center justify-center font-bold text-xs ${
              i === 0 ? "bg-amber-100 text-amber-700" : i === 1 ? "bg-slate-100 text-slate-600" : i === 2 ? "bg-orange-100 text-orange-700" : "bg-slate-50 text-slate-500"
            }`}>{i < 3 ? ["🥇", "🥈", "🥉"][i] : e.rank}</span></td>
            <td className="font-semibold">{e.studentName}</td>
            <td>{e.className}</td>
            <td className="font-semibold">{e.xp.toLocaleString()}</td>
            <td><span className="badge badge-primary">{e.level}</span></td>
            <td className="font-bold">{e.totalScore}</td>
          </motion.tr>
        ))}
      </tbody></table></div>
    </motion.div>
  );
}
