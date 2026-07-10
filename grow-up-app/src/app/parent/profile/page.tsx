"use client";

import { motion } from "framer-motion";
import { User, Mail, Phone, Edit3, Users } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { getInitials } from "@/lib/utils";
import type { Parent } from "@/types";

export default function ParentProfilePage() {
  const user = useAuthStore((s) => s.user) as Parent | null;
  if (!user) return null;

  const initials = getInitials(user.firstName, user.lastName);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 p-6 sm:p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl font-bold text-white shadow-xl">{initials}</div>
          <h1 className="text-xl font-bold text-white mt-4">{user.firstName} {user.lastName}</h1>
          <p className="text-amber-100 text-sm font-mono">{user.login}</p>
          <div className="flex items-center gap-2 mt-3 bg-white/10 rounded-xl px-3 py-2">
            <Users className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-semibold">{user.childrenNames.length} farzand</span>
          </div>
        </div>
      </motion.div>

      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-secondary">Ma&apos;lumotlar</h2>
          <button className="flex items-center gap-1.5 text-sm text-primary font-semibold"><Edit3 className="w-4 h-4" />Tahrirlash</button>
        </div>
        <div className="space-y-4">
          {[
            { icon: Mail, label: "Email", value: user.email },
            { icon: Phone, label: "Telefon", value: user.phone },
            { icon: Users, label: "Farzandlar", value: user.childrenNames.join(", ") },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center"><item.icon className="w-5 h-5 text-slate-400" /></div>
              <div><p className="text-xs text-slate-400">{item.label}</p><p className="text-sm font-semibold text-secondary">{item.value}</p></div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
