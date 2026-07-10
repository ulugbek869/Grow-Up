"use client";

import { motion } from "framer-motion";
import { UserCheck, Plus, Search, Edit3, Trash2 } from "lucide-react";
import { mockUsers } from "@/stores/auth-store";
import { getInitials } from "@/lib/utils";
import { useState } from "react";

export default function AdminTeachersPage() {
  const [search, setSearch] = useState("");
  const teachers = Object.values(mockUsers).filter((u) => u.role === "teacher");
  const filtered = teachers.filter((t) => `${t.firstName} ${t.lastName}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2"><UserCheck className="w-7 h-7 text-primary" />O&apos;qituvchilar</h1>
          <p className="text-sm text-slate-500 mt-1">Jami: {teachers.length} o&apos;qituvchi</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input type="text" placeholder="Qidirish..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field !pl-10 !py-2.5 text-sm w-56" /></div>
          <button className="btn-primary flex items-center gap-2 text-sm !py-2.5"><Plus className="w-4 h-4" />Qo&apos;shish</button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t: any, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg transition-all group">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center text-lg font-bold text-emerald-600">{getInitials(t.firstName, t.lastName)}</div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Edit3 className="w-4 h-4" /></button>
                <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <h3 className="text-base font-bold text-secondary">{t.firstName} {t.lastName}</h3>
            <p className="text-xs text-slate-400 font-mono">{t.login}</p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {t.subjectNames?.map((s: string) => <span key={s} className="badge badge-primary text-[10px]">{s}</span>)}
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 text-xs text-slate-400">
              <span>{t.totalStudents || 0} o&apos;quvchi</span>
              <span>{t.experience}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
