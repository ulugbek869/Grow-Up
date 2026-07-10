"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Users, Plus, Search, Edit3, Trash2, Ban, UserCheck, Upload, Download, Filter } from "lucide-react";
import { mockUsers } from "@/stores/auth-store";
import { getInitials } from "@/lib/utils";
import type { UserRole } from "@/types";

type TabRole = "all" | UserRole;

export default function AdminUsersPage() {
  const [tab, setTab] = useState<TabRole>("all");
  const [search, setSearch] = useState("");

  const allUsers = Object.values(mockUsers);
  const filtered = allUsers
    .filter((u) => tab === "all" || u.role === tab)
    .filter((u) => `${u.firstName} ${u.lastName} ${u.login}`.toLowerCase().includes(search.toLowerCase()));

  const tabConfig: { key: TabRole; label: string; count: number }[] = [
    { key: "all", label: "Barchasi", count: allUsers.length },
    { key: "student", label: "O'quvchilar", count: allUsers.filter((u) => u.role === "student").length },
    { key: "teacher", label: "O'qituvchilar", count: allUsers.filter((u) => u.role === "teacher").length },
    { key: "parent", label: "Ota-Onalar", count: allUsers.filter((u) => u.role === "parent").length },
    { key: "admin", label: "Adminlar", count: allUsers.filter((u) => u.role === "admin").length },
  ];

  const roleBadge: Record<string, { label: string; cls: string }> = {
    student: { label: "O'quvchi", cls: "badge-info" },
    teacher: { label: "O'qituvchi", cls: "badge-success" },
    parent: { label: "Ota-Ona", cls: "badge-warning" },
    admin: { label: "Admin", cls: "badge-error" },
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <Users className="w-7 h-7 text-primary" />
            Foydalanuvchilar
          </h1>
          <p className="text-sm text-slate-500 mt-1">Barcha foydalanuvchilarni boshqarish</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-primary flex items-center gap-2 text-sm !py-2">
            <Plus className="w-4 h-4" />
            Qo&apos;shish
          </button>
          <button className="btn-secondary flex items-center gap-2 text-sm !py-2 !text-xs">
            <Upload className="w-4 h-4" />
            Import
          </button>
          <button className="btn-secondary flex items-center gap-2 text-sm !py-2 !text-xs">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {tabConfig.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              tab === t.key ? "bg-primary text-secondary shadow-md" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input type="text" placeholder="Ism, familiya yoki login..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field !pl-10 !py-2.5 text-sm" />
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Foydalanuvchi</th>
              <th>Login</th>
              <th>Email</th>
              <th>Telefon</th>
              <th>Rol</th>
              <th>Holat</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, i) => {
              const rb = roleBadge[user.role];
              return (
                <motion.tr key={user.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                  <td className="text-slate-400">{i + 1}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-xs font-bold text-blue-600">
                        {getInitials(user.firstName, user.lastName)}
                      </div>
                      <span className="font-semibold text-sm">{user.firstName} {user.lastName}</span>
                    </div>
                  </td>
                  <td className="font-mono text-xs text-slate-500">{user.login}</td>
                  <td className="text-xs text-slate-500">{user.email}</td>
                  <td className="text-xs text-slate-500">{user.phone}</td>
                  <td><span className={`badge ${rb.cls}`}>{rb.label}</span></td>
                  <td>
                    {user.isBlocked ? (
                      <span className="badge badge-error"><Ban className="w-3 h-3" />Bloklangan</span>
                    ) : (
                      <span className="badge badge-success"><UserCheck className="w-3 h-3" />Faol</span>
                    )}
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Edit3 className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-500"><Ban className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 className="w-4 h-4" /></button>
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
