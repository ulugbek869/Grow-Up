"use client";

import { motion } from "framer-motion";
import { ClipboardList, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useDataStore } from "@/stores/data-store";
import type { Parent, AttendanceStatus } from "@/types";

export default function ParentAttendancePage() {
  const user = useAuthStore((s) => s.user) as Parent | null;
  const { attendance } = useDataStore();

  if (!user) return null;

  const childAttendance = attendance.filter((a) => user.childrenIds.includes(a.studentId));
  const presentCount = childAttendance.filter((a) => a.status === "present").length;
  const absentCount = childAttendance.filter((a) => a.status === "absent").length;
  const excusedCount = childAttendance.filter((a) => a.status === "excused").length;

  const statusConfig = {
    present: { label: "Kelgan", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-100" },
    absent: { label: "Kelmagan", icon: XCircle, color: "text-red-500", bg: "bg-red-100" },
    excused: { label: "Sababli", icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-100" },
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <ClipboardList className="w-7 h-7 text-primary" />
          Farzand davomati
        </h1>
        <p className="text-sm text-slate-500 mt-1">Farzandingizning davomat tarixi</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Kelgan", value: presentCount, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
          { label: "Kelmagan", value: absentCount, color: "text-red-500", bg: "bg-red-50", border: "border-red-200" },
          { label: "Sababli", value: excusedCount, color: "text-amber-500", bg: "bg-amber-50", border: "border-amber-200" },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.bg} rounded-2xl p-4 text-center border ${stat.border}`}>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        {childAttendance.map((att, i) => {
          const cfg = statusConfig[att.status];
          return (
            <motion.div key={att.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
              className={`flex items-center justify-between px-5 py-3.5 ${i > 0 ? "border-t border-slate-100" : ""}`}>
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg ${cfg.bg} flex items-center justify-center`}>
                  <cfg.icon className={`w-4 h-4 ${cfg.color}`} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-secondary">{att.date}</p>
                  <p className="text-xs text-slate-400">{att.subjectName} — {att.className}</p>
                </div>
              </div>
              <span className={`badge ${att.status === "present" ? "badge-success" : att.status === "absent" ? "badge-error" : "badge-warning"}`}>
                {cfg.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
