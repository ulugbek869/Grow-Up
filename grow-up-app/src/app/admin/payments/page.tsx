"use client";

import { motion } from "framer-motion";
import { CreditCard, Download, CheckCircle2, Clock, XCircle, Filter } from "lucide-react";
import { useState } from "react";

type PayStatus = "all" | "paid" | "pending" | "overdue";

const mockPayments = [
  { id: "pay-1", student: "Alijon Karimov", className: "7-A", amount: 500000, status: "paid" as const, date: "2026-07-01", parent: "Akbar Karimov" },
  { id: "pay-2", student: "Madina Rahimova", className: "7-B", amount: 500000, status: "paid" as const, date: "2026-07-02", parent: "Dilnoza Rahimova" },
  { id: "pay-3", student: "Sardor Aliyev", className: "8-A", amount: 600000, status: "pending" as const, date: "2026-07-05", parent: "Rustam Aliyev" },
  { id: "pay-4", student: "Nilufar Karimova", className: "8-B", amount: 600000, status: "overdue" as const, date: "2026-06-15", parent: "Karimov O." },
  { id: "pay-5", student: "Bobur Toshmatov", className: "9-A", amount: 700000, status: "paid" as const, date: "2026-07-03", parent: "Toshmat Toshmatov" },
  { id: "pay-6", student: "Shaxlo Mirzayeva", className: "9-B", amount: 700000, status: "pending" as const, date: "2026-07-08", parent: "Mirzayev A." },
];

const statusConfig = {
  paid: { label: "To'langan", icon: CheckCircle2, badge: "badge-success" },
  pending: { label: "Kutilmoqda", icon: Clock, badge: "badge-warning" },
  overdue: { label: "Muddati o'tgan", icon: XCircle, badge: "badge-error" },
};

export default function AdminPaymentsPage() {
  const [filter, setFilter] = useState<PayStatus>("all");
  const filtered = filter === "all" ? mockPayments : mockPayments.filter((p) => p.status === filter);
  const totalPaid = mockPayments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0);
  const totalPending = mockPayments.filter((p) => p.status === "pending" || p.status === "overdue").reduce((s, p) => s + p.amount, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2"><CreditCard className="w-7 h-7 text-primary" />To&apos;lovlar</h1>
          <p className="text-sm text-slate-500 mt-1">O&apos;quv to&apos;lovlari boshqaruvi</p>
        </div>
        <button className="btn-secondary flex items-center gap-2 text-sm !py-2"><Download className="w-4 h-4" />Excel</button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="bg-emerald-50 rounded-2xl p-4 text-center border border-emerald-200">
          <p className="text-2xl font-bold text-emerald-600">{(totalPaid / 1000000).toFixed(1)}M</p>
          <p className="text-xs text-emerald-500">To&apos;langan</p>
        </div>
        <div className="bg-amber-50 rounded-2xl p-4 text-center border border-amber-200">
          <p className="text-2xl font-bold text-amber-600">{(totalPending / 1000000).toFixed(1)}M</p>
          <p className="text-xs text-amber-500">Kutilmoqda</p>
        </div>
        <div className="bg-blue-50 rounded-2xl p-4 text-center border border-blue-200">
          <p className="text-2xl font-bold text-blue-600">{((totalPaid + totalPending) / 1000000).toFixed(1)}M</p>
          <p className="text-xs text-blue-500">Jami</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-slate-400" />
        {(["all", "paid", "pending", "overdue"] as PayStatus[]).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${filter === f ? "bg-primary text-secondary" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
            {f === "all" ? "Barchasi" : f === "paid" ? "To'langan" : f === "pending" ? "Kutilmoqda" : "O'tgan"}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="table-container"><table><thead><tr><th>#</th><th>O&apos;quvchi</th><th>Sinf</th><th>Ota-Ona</th><th>Summa</th><th>Holat</th><th>Sana</th></tr></thead><tbody>
        {filtered.map((p, i) => {
          const cfg = statusConfig[p.status];
          return (
            <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
              <td className="text-slate-400">{i + 1}</td>
              <td className="font-semibold">{p.student}</td>
              <td>{p.className}</td>
              <td className="text-sm text-slate-500">{p.parent}</td>
              <td className="font-bold text-secondary">{p.amount.toLocaleString()} so&apos;m</td>
              <td><span className={`badge ${cfg.badge}`}><cfg.icon className="w-3 h-3" />{cfg.label}</span></td>
              <td className="text-xs text-slate-400">{p.date}</td>
            </motion.tr>
          );
        })}
      </tbody></table></div>
    </motion.div>
  );
}
