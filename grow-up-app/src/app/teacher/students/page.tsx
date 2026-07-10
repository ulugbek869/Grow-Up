"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Users, Plus, Edit3, Trash2, Search, UserCheck, UserX, Ban } from "lucide-react";
import { mockUsers } from "@/stores/auth-store";
import { getInitials } from "@/lib/utils";

export default function TeacherStudentsPage() {
  const [search, setSearch] = useState("");
  const students = Object.values(mockUsers).filter((u) => u.role === "student");
  const filtered = students.filter((s) =>
    `${s.firstName} ${s.lastName}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <Users className="w-7 h-7 text-primary" />
            O&apos;quvchilar
          </h1>
          <p className="text-sm text-slate-500 mt-1">Jami: {students.length} o&apos;quvchi</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Qidirish..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field !pl-10 !py-2.5 text-sm" />
          </div>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Ism</th>
              <th>Login</th>
              <th>Sinf</th>
              <th>XP</th>
              <th>Level</th>
              <th>Holat</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((student, i) => {
              const s = student as any;
              return (
                <motion.tr key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
                  <td className="text-slate-400">{i + 1}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-xs font-bold text-blue-600">
                        {getInitials(s.firstName, s.lastName)}
                      </div>
                      <span className="font-semibold">{s.firstName} {s.lastName}</span>
                    </div>
                  </td>
                  <td className="font-mono text-xs text-slate-500">{s.login}</td>
                  <td>{s.className || "—"}</td>
                  <td className="font-semibold">{s.xp?.toLocaleString() || 0}</td>
                  <td><span className="badge badge-primary">{s.level || 1}</span></td>
                  <td>
                    {s.isBlocked ? (
                      <span className="badge badge-error"><Ban className="w-3 h-3" /> Bloklangan</span>
                    ) : (
                      <span className="badge badge-success"><UserCheck className="w-3 h-3" /> Faol</span>
                    )}
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors"><Edit3 className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
