"use client";

import { motion } from "framer-motion";
import { Plus, Edit3, Trash2, BookOpen, Search } from "lucide-react";
import { useDataStore } from "@/stores/data-store";
import SubjectIcon from "@/components/ui/SubjectIcon";
import { useState } from "react";

export default function AdminSubjectsPage() {
  const { subjects } = useDataStore();
  const [search, setSearch] = useState("");
  const filtered = subjects.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-primary" />
            Fanlar boshqaruvi
          </h1>
          <p className="text-sm text-slate-500 mt-1">Jami: {subjects.length} fan</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Fan qidirish..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field !pl-10 !py-2.5 text-sm w-56" />
          </div>
          <button className="btn-primary flex items-center gap-2 text-sm !py-2.5">
            <Plus className="w-4 h-4" />
            Yangi fan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((subject, i) => (
          <motion.div
            key={subject.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${subject.color}12` }}>
                <SubjectIcon subjectId={subject.id} size={24} color={subject.color} />
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Edit3 className="w-4 h-4" /></button>
                <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <h3 className="text-base font-bold text-secondary">{subject.name}</h3>
            <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
              <span>{subject.topicCount} mavzu</span>
              <span>•</span>
              <span>{subject.lessonCount} dars</span>
            </div>
            <div className="mt-3 h-1.5 rounded-full" style={{ backgroundColor: `${subject.color}20` }}>
              <div className="h-full rounded-full" style={{ width: "60%", backgroundColor: subject.color }} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
