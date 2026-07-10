"use client";

import { motion } from "framer-motion";
import { Award, BarChart3 } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useDataStore } from "@/stores/data-store";
import { formatDate } from "@/lib/utils";
import type { Parent } from "@/types";

export default function ParentResultsPage() {
  const user = useAuthStore((s) => s.user) as Parent | null;
  const { grades } = useDataStore();

  if (!user) return null;

  const childGrades = grades.filter((g) => user.childrenIds.includes(g.studentId));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Award className="w-7 h-7 text-primary" />
          Farzand natijalari
        </h1>
        <p className="text-sm text-slate-500 mt-1">Baholar va test natijalari</p>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Fan</th>
              <th>Baho (5)</th>
              <th>Foiz</th>
              <th>Turi</th>
              <th>O&apos;qituvchi</th>
              <th>Sana</th>
            </tr>
          </thead>
          <tbody>
            {childGrades.map((grade, i) => (
              <motion.tr key={grade.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
                <td className="font-semibold">{grade.subjectName}</td>
                <td>
                  <span className={`inline-flex w-8 h-8 rounded-lg items-center justify-center font-bold text-sm ${
                    grade.grade5 >= 4 ? "bg-emerald-100 text-emerald-700" :
                    grade.grade5 >= 3 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                  }`}>{grade.grade5}</span>
                </td>
                <td><span className={`font-semibold ${grade.grade100 >= 80 ? "text-emerald-500" : grade.grade100 >= 60 ? "text-amber-500" : "text-red-500"}`}>{grade.grade100}%</span></td>
                <td><span className={`badge ${grade.type === "test" ? "badge-info" : grade.type === "homework" ? "badge-warning" : "badge-primary"}`}>
                  {grade.type === "daily" ? "Dars" : grade.type === "test" ? "Test" : "Vazifa"}
                </span></td>
                <td className="text-sm text-slate-500">{grade.teacherName}</td>
                <td className="text-xs text-slate-400">{formatDate(grade.date)}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
