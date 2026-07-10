"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Clock,
  Play,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Timer,
  Filter,
  Star,
} from "lucide-react";
import { useState } from "react";
import { useDataStore } from "@/stores/data-store";
import { formatDate } from "@/lib/utils";

type FilterStatus = "all" | "active" | "upcoming" | "completed";

export default function TestsPage() {
  const { tests, testResults } = useDataStore();
  const [filter, setFilter] = useState<FilterStatus>("all");

  const filtered =
    filter === "all" ? tests : tests.filter((t) => t.status === filter);

  const statusStyles = {
    active: { label: "Faol", badge: "badge-success", color: "text-emerald-500" },
    upcoming: { label: "Kutilmoqda", badge: "badge-warning", color: "text-amber-500" },
    completed: { label: "Tugatilgan", badge: "badge-info", color: "text-blue-500" },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-20 lg:pb-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <ClipboardCheck className="w-7 h-7 text-primary" />
            Testlar
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Fanlar bo&apos;yicha testlar va natijalar
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-slate-400" />
          {(["all", "active", "upcoming", "completed"] as FilterStatus[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === f
                  ? "bg-primary text-secondary"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {f === "all"
                ? "Barchasi"
                : f === "active"
                ? "Faol"
                : f === "upcoming"
                ? "Kutilmoqda"
                : "Tugatilgan"}
            </button>
          ))}
        </div>
      </div>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((test, i) => {
          const style = statusStyles[test.status];
          const result = testResults.find((r) => r.testId === test.id);

          return (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:border-amber-200 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      test.status === "active"
                        ? "bg-emerald-50"
                        : test.status === "upcoming"
                        ? "bg-amber-50"
                        : "bg-blue-50"
                    }`}
                  >
                    <ClipboardCheck
                      className={`w-5 h-5 ${style.color}`}
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-secondary">{test.title}</h3>
                    <p className="text-xs text-slate-400">{test.subjectName}</p>
                  </div>
                </div>
                <span className={`badge ${style.badge}`}>
                  {style.label}
                </span>
              </div>

              <p className="text-sm text-slate-500 mb-4">{test.description}</p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mb-4">
                <span className="flex items-center gap-1">
                  <Timer className="w-3.5 h-3.5" />
                  {test.duration} daqiqa
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5" />
                  {test.totalPoints} ball
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(test.startDate)}
                </span>
                {test.isWeekly && (
                  <span className="badge badge-primary">Haftalik</span>
                )}
              </div>

              {/* Result or Action */}
              {result ? (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-secondary">Natija:</span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-lg font-bold ${
                          result.percentage >= 80
                            ? "text-emerald-500"
                            : result.percentage >= 60
                            ? "text-amber-500"
                            : "text-red-500"
                        }`}
                      >
                        {result.percentage}%
                      </span>
                      <span className="text-xs text-slate-400">
                        ({result.score}/{result.totalPoints})
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 progress-bar-container !h-2">
                    <motion.div
                      className="progress-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${result.percentage}%` }}
                      transition={{ duration: 1 }}
                      style={{
                        background:
                          result.percentage >= 80
                            ? "linear-gradient(90deg, #22C55E, #16A34A)"
                            : result.percentage >= 60
                            ? "linear-gradient(90deg, #F59E0B, #D97706)"
                            : "linear-gradient(90deg, #EF4444, #DC2626)",
                      }}
                    />
                  </div>
                </div>
              ) : test.status === "active" ? (
                <button className="btn-primary flex items-center gap-2 text-sm !py-2.5 w-full justify-center">
                  <Play className="w-4 h-4" />
                  Testni boshlash
                </button>
              ) : test.status === "upcoming" ? (
                <div className="flex items-center gap-2 text-sm text-amber-500 justify-center p-2.5 bg-amber-50 rounded-xl">
                  <Clock className="w-4 h-4" />
                  <span className="font-medium">Hali boshlanmagan</span>
                </div>
              ) : null}
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <ClipboardCheck className="w-12 h-12 text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">Test topilmadi</p>
        </div>
      )}
    </motion.div>
  );
}
