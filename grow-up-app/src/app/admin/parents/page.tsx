"use client";

import { motion } from "framer-motion";
import { Users2, Plus, Search, Edit3, Trash2 } from "lucide-react";
import { mockUsers } from "@/stores/auth-store";
import { getInitials } from "@/lib/utils";
import { useState } from "react";

export default function AdminParentsPage() {
  const [search, setSearch] = useState("");
  const parents = Object.values(mockUsers).filter((u) => u.role === "parent");
  const filtered = parents.filter((p) => `${p.firstName} ${p.lastName}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2"><Users2 className="w-7 h-7 text-primary" />Ota-Onalar</h1>
          <p className="text-sm text-slate-500 mt-1">Jami: {parents.length} ota-ona</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input type="text" placeholder="Qidirish..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field !pl-10 !py-2.5 text-sm w-56" /></div>
          <button className="btn-primary flex items-center gap-2 text-sm !py-2.5"><Plus className="w-4 h-4" />Qo&apos;shish</button>
        </div>
      </div>
      <div className="table-container"><table><thead><tr><th>#</th><th>Ism</th><th>Login</th><th>Email</th><th>Telefon</th><th>Farzandlar</th><th>Amallar</th></tr></thead><tbody>
        {filtered.map((p: any, i) => (
          <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
            <td className="text-slate-400">{i + 1}</td>
            <td><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-xs font-bold text-amber-600">{getInitials(p.firstName, p.lastName)}</div><span className="font-semibold text-sm">{p.firstName} {p.lastName}</span></div></td>
            <td className="font-mono text-xs text-slate-500">{p.login}</td>
            <td className="text-xs text-slate-500">{p.email}</td>
            <td className="text-xs text-slate-500">{p.phone}</td>
            <td><div className="flex flex-wrap gap-1">{p.childrenNames?.map((n: string) => <span key={n} className="badge badge-info text-[10px]">{n}</span>)}</div></td>
            <td><div className="flex items-center gap-1"><button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Edit3 className="w-4 h-4" /></button><button className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 className="w-4 h-4" /></button></div></td>
          </motion.tr>
        ))}
      </tbody></table></div>
    </motion.div>
  );
}
