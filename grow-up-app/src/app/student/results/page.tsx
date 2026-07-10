"use client";

import { motion } from "framer-motion";
import { Award, TrendingUp, BarChart3 } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import { useAuthStore } from "@/stores/auth-store";
import { formatDate } from "@/lib/utils";
import type { Student } from "@/types";

export default function ResultsPage() {
  const user = useAuthStore((s) => s.user) as Student | null;
  const { grades, testResults } = useDataStore();

  if (!user) return null;

  const myGrades = grades.filter((g) => g.studentId === user.id);
  const myTestResults = testResults.filter((r) => r.studentId === user.id);

  // Compute average
  const avg100 = myGrades.length > 0
    ? Math.round(myGrades.reduce((s, g) => s + g.grade100, 0) / myGrades.length)
    : 0;

  const avg5 = myGrades.length > 0
    ? (myGrades.reduce((s, g) => s + g.grade5, 0) / myGrades.length).toFixed(1)
    : "0";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-20 lg:pb-6"
    >
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Award className="w-7 h-7 text-primary" />
          Natijalar
        </h1>
        <p className="text-sm text-slate-500 mt-1">Baholar va test natijalari</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "O'rtacha baho", value: avg5, sub: "5 ballik", color: "bg-emerald-50", icon: "⭐" },
          { label: "O'rtacha foiz", value: `${avg100}%`, sub: "100 ballik", color: "bg-blue-50", icon: "📊" },
          { label: "Baholar soni", value: myGrades.length, sub: "umumiy", color: "bg-purple-50", icon: "📝" },
          { label: "Test natijalari", value: myTestResults.length, sub: "umumiy", color: "bg-amber-50", icon: "🎯" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className={`${stat.color} rounded-2xl p-4 border border-slate-100`}
          >
            <div className="text-2xl mb-2">{stat.icon}</div>
            <p className="text-xl font-bold text-secondary">{stat.value}</p>
            <p className="text-xs text-slate-500">{stat.label}</p>
            <p className="text-[10px] text-slate-400">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Grades Table */}
      <div>
        <h2 className="text-base font-bold text-secondary mb-3 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-500" />
          Baholar tarixi
        </h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Fan</th>
                <th>Baho</th>
                <th>Foiz</th>
                <th>Turi</th>
                <th>Sana</th>
                <th>Izoh</th>
              </tr>
            </thead>
            <tbody>
              {myGrades.map((grade, i) => (
                <motion.tr
                  key={grade.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  <td className="font-semibold">{grade.subjectName}</td>
                  <td>
                    <span className={`inline-flex w-8 h-8 rounded-lg items-center justify-center font-bold text-sm ${
                      grade.grade5 >= 4 ? "bg-emerald-100 text-emerald-700" :
                      grade.grade5 >= 3 ? "bg-amber-100 text-amber-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {grade.grade5}
                    </span>
                  </td>
                  <td>
                    <span className={`font-semibold ${
                      grade.grade100 >= 80 ? "text-emerald-500" :
                      grade.grade100 >= 60 ? "text-amber-500" :
                      "text-red-500"
                    }`}>
                      {grade.grade100}%
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${
                      grade.type === "test" ? "badge-info" :
                      grade.type === "homework" ? "badge-warning" :
                      grade.type === "exam" ? "badge-error" :
                      "badge-primary"
                    }`}>
                      {grade.type === "daily" ? "Dars" : grade.type === "test" ? "Test" : grade.type === "homework" ? "Vazifa" : "Imtihon"}
                    </span>
                  </td>
                  <td className="text-slate-400 text-xs">{formatDate(grade.date)}</td>
                  <td className="text-slate-400 text-xs">{grade.comment || "—"}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Test Results */}
      {myTestResults.length > 0 && (
        <div>
          <h2 className="text-base font-bold text-secondary mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            Test natijalari
          </h2>
          <div className="space-y-3">
            {myTestResults.map((result, i) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center justify-between"
              >
                <div>
                  <h3 className="text-sm font-bold text-secondary">{result.testTitle}</h3>
                  <p className="text-xs text-slate-400">{result.subjectName} • {formatDate(result.completedAt)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className={`text-lg font-bold ${
                      result.percentage >= 80 ? "text-emerald-500" :
                      result.percentage >= 60 ? "text-amber-500" :
                      "text-red-500"
                    }`}>
                      {result.percentage}%
                    </p>
                    <p className="text-[10px] text-slate-400">{result.score}/{result.totalPoints}</p>
                  </div>
                  <div className="badge badge-primary">+{result.xpEarned} XP</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
