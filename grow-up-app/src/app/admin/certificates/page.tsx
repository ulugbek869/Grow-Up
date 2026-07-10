"use client";

import { motion } from "framer-motion";
import { Award, Plus, Download, Search } from "lucide-react";
import { useState } from "react";

const mockCerts = [
  { id: "ac-1", student: "Alijon Karimov", className: "7-A", title: "Matematika kursi tugatildi", type: "course", issuedAt: "2026-06-15" },
  { id: "ac-2", student: "Madina Rahimova", className: "7-B", title: "Ingliz tili B1 darajasi", type: "test", issuedAt: "2026-05-20" },
  { id: "ac-3", student: "Sardor Aliyev", className: "8-A", title: "Informatika olimpiadasi — 2-o'rin", type: "olympiad", issuedAt: "2026-04-10" },
  { id: "ac-4", student: "Bobur Toshmatov", className: "9-A", title: "Fizika kursi tugatildi", type: "course", issuedAt: "2026-03-15" },
  { id: "ac-5", student: "Nilufar Karimova", className: "8-B", title: "Biologiya A+ sertifikati", type: "test", issuedAt: "2026-02-10" },
];

export default function AdminCertificatesPage() {
  const [search, setSearch] = useState("");
  const filtered = mockCerts.filter((c) => `${c.student} ${c.title}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2"><Award className="w-7 h-7 text-primary" />Sertifikatlar</h1>
          <p className="text-sm text-slate-500 mt-1">Berilgan sertifikatlar boshqaruvi</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input type="text" placeholder="Qidirish..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field !pl-10 !py-2.5 text-sm w-56" /></div>
          <button className="btn-primary flex items-center gap-2 text-sm !py-2.5"><Plus className="w-4 h-4" />Berish</button>
        </div>
      </div>
      <div className="table-container"><table><thead><tr><th>#</th><th>O&apos;quvchi</th><th>Sinf</th><th>Sertifikat</th><th>Turi</th><th>Sana</th><th>Amallar</th></tr></thead><tbody>
        {filtered.map((c, i) => (
          <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
            <td className="text-slate-400">{i + 1}</td>
            <td className="font-semibold">{c.student}</td>
            <td>{c.className}</td>
            <td>{c.title}</td>
            <td><span className={`badge ${c.type === "course" ? "badge-primary" : c.type === "test" ? "badge-info" : "badge-warning"}`}>
              {c.type === "course" ? "Kurs" : c.type === "test" ? "Test" : "Olimpiada"}
            </span></td>
            <td className="text-xs text-slate-400">{c.issuedAt}</td>
            <td><button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Download className="w-4 h-4" /></button></td>
          </motion.tr>
        ))}
      </tbody></table></div>
    </motion.div>
  );
}
