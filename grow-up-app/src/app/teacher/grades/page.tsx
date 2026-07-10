"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Star, Plus, Search, Save } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import { formatDate } from "@/lib/utils";

export default function GradesPage() {
  const { grades } = useDataStore();
  const [search, setSearch] = useState("");

  const filtered = grades.filter((g) =>
    g.studentName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <Star className="w-7 h-7 text-primary" />
            Baholar
          </h1>
          <p className="text-sm text-slate-500 mt-1">Baholarni boshqarish</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="O'quvchi qidirish..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field !pl-10 !py-2.5 text-sm w-56" />
          </div>
          <button className="btn-primary flex items-center gap-2 text-sm !py-2.5">
            <Plus className="w-4 h-4" />
            Baho qo&apos;yish
          </button>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>O&apos;quvchi</th>
              <th>Fan</th>
              <th>Baho (5)</th>
              <th>Baho (100)</th>
              <th>Turi</th>
              <th>Sana</th>
              <th>Izoh</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((grade, i) => (
              <motion.tr key={grade.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
                <td className="font-semibold">{grade.studentName}</td>
                <td>{grade.subjectName}</td>
                <td>
                  <span className={`inline-flex w-8 h-8 rounded-lg items-center justify-center font-bold text-sm ${
                    grade.grade5 >= 4 ? "bg-emerald-100 text-emerald-700" :
                    grade.grade5 >= 3 ? "bg-amber-100 text-amber-700" :
                    "bg-red-100 text-red-700"
                  }`}>{grade.grade5}</span>
                </td>
                <td>
                  <span className={`font-semibold ${
                    grade.grade100 >= 80 ? "text-emerald-500" :
                    grade.grade100 >= 60 ? "text-amber-500" :
                    "text-red-500"
                  }`}>{grade.grade100}%</span>
                </td>
                <td>
                  <span className={`badge ${
                    grade.type === "daily" ? "badge-primary" :
                    grade.type === "test" ? "badge-info" :
                    grade.type === "homework" ? "badge-warning" :
                    "badge-error"
                  }`}>
                    {grade.type === "daily" ? "Dars" : grade.type === "test" ? "Test" : grade.type === "homework" ? "Vazifa" : "Imtihon"}
                  </span>
                </td>
                <td className="text-xs text-slate-400">{formatDate(grade.date)}</td>
                <td className="text-xs text-slate-400">{grade.comment || "—"}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
