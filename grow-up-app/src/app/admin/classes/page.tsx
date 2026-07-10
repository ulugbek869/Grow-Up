"use client";

import { motion } from "framer-motion";
import { BookOpen, Plus, Edit3, Trash2, Users, UserCheck } from "lucide-react";

const mockClasses = [
  { id: "c-1", name: "7-A", studentCount: 32, teacherName: "Kamola Rahimova", avgGrade: 4.2 },
  { id: "c-2", name: "7-B", studentCount: 30, teacherName: "Rustam Karimov", avgGrade: 3.8 },
  { id: "c-3", name: "8-A", studentCount: 28, teacherName: "Nilufar Aliyeva", avgGrade: 4.1 },
  { id: "c-4", name: "8-B", studentCount: 31, teacherName: "Sardor Toshmatov", avgGrade: 3.9 },
  { id: "c-5", name: "9-A", studentCount: 27, teacherName: "Malika Usmanova", avgGrade: 4.3 },
  { id: "c-6", name: "9-B", studentCount: 29, teacherName: "Bobur Raximov", avgGrade: 3.7 },
  { id: "c-7", name: "10-A", studentCount: 25, teacherName: "Shoira Mirzayeva", avgGrade: 4.4 },
  { id: "c-8", name: "10-B", studentCount: 26, teacherName: "Anvar Karimov", avgGrade: 4.0 },
  { id: "c-9", name: "11-A", studentCount: 24, teacherName: "Gulnora Saidova", avgGrade: 4.5 },
];

export default function AdminClassesPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2"><BookOpen className="w-7 h-7 text-primary" />Sinflar</h1>
          <p className="text-sm text-slate-500 mt-1">Jami: {mockClasses.length} sinf</p>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm"><Plus className="w-4 h-4" />Yangi sinf</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockClasses.map((cls, i) => (
          <motion.div key={cls.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:border-amber-200 transition-all duration-300 hover:-translate-y-1 group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                <span className="text-xl font-bold text-purple-600">{cls.name}</span>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Edit3 className="w-4 h-4" /></button>
                <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-sm"><span className="text-slate-400 flex items-center gap-1.5"><Users className="w-4 h-4" />O&apos;quvchilar</span><span className="font-bold text-secondary">{cls.studentCount}</span></div>
              <div className="flex items-center justify-between text-sm"><span className="text-slate-400 flex items-center gap-1.5"><UserCheck className="w-4 h-4" />Sinf rahbar</span><span className="font-semibold text-secondary text-xs">{cls.teacherName}</span></div>
              <div className="flex items-center justify-between text-sm"><span className="text-slate-400">O&apos;rtacha</span><span className={`font-bold ${cls.avgGrade >= 4 ? "text-emerald-500" : "text-amber-500"}`}>{cls.avgGrade}</span></div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
