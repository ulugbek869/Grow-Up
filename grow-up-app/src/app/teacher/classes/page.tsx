"use client";

import { motion } from "framer-motion";
import { Users, BookOpen, ChevronRight, UserCheck } from "lucide-react";

const mockClasses = [
  { id: "c-1", name: "7-A", studentCount: 32, avgGrade: 4.2, topStudent: "Alijon Karimov" },
  { id: "c-2", name: "7-B", studentCount: 30, avgGrade: 3.8, topStudent: "Madina Rahimova" },
  { id: "c-3", name: "8-A", studentCount: 28, avgGrade: 4.1, topStudent: "Sardor Aliyev" },
  { id: "c-4", name: "8-B", studentCount: 31, avgGrade: 3.9, topStudent: "Nilufar Karimova" },
  { id: "c-5", name: "9-A", studentCount: 27, avgGrade: 4.3, topStudent: "Bobur Toshmatov" },
  { id: "c-6", name: "9-B", studentCount: 29, avgGrade: 3.7, topStudent: "Shaxlo Mirzayeva" },
];

export default function TeacherClassesPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Users className="w-7 h-7 text-primary" />
          Sinflar
        </h1>
        <p className="text-sm text-slate-500 mt-1">Biriktirilgan sinflar</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockClasses.map((cls, i) => (
          <motion.div
            key={cls.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:border-amber-200 transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                <span className="text-xl font-bold text-blue-600">{cls.name}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400 flex items-center gap-1.5"><UserCheck className="w-4 h-4" /> O&apos;quvchilar</span>
                <span className="font-bold text-secondary">{cls.studentCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">O&apos;rtacha baho</span>
                <span className={`font-bold ${cls.avgGrade >= 4 ? "text-emerald-500" : "text-amber-500"}`}>{cls.avgGrade}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Top o&apos;quvchi</span>
                <span className="font-semibold text-secondary text-xs">{cls.topStudent}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
