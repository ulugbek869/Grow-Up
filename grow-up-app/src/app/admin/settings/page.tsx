"use client";

import { motion } from "framer-motion";
import { Settings, Globe, Bell, Shield, Palette, Database, Save } from "lucide-react";

export default function AdminSettingsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Settings className="w-7 h-7 text-primary" />
          Sozlamalar
        </h1>
        <p className="text-sm text-slate-500 mt-1">Tizim sozlamalari</p>
      </div>

      {/* General */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h2 className="text-base font-bold text-secondary flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-blue-500" />
          Umumiy
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Platforma nomi</label>
            <input type="text" defaultValue="Grow Up" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Til</label>
            <select className="input-field"><option>O&apos;zbek tili</option><option>Русский</option><option>English</option></select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Vaqt zonasi</label>
            <select className="input-field"><option>Toshkent (UTC+5)</option></select>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h2 className="text-base font-bold text-secondary flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-amber-500" />
          Bildirishnomalar
        </h2>
        <div className="space-y-3">
          {[
            { label: "Yangi ro'yxatdan o'tish", checked: true },
            { label: "Test natijalari", checked: true },
            { label: "Tizim xatoliklari", checked: true },
            { label: "Haftalik hisobot", checked: false },
          ].map((item) => (
            <label key={item.label} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 cursor-pointer">
              <span className="text-sm text-secondary">{item.label}</span>
              <div className={`w-10 h-6 rounded-full transition-colors relative ${item.checked ? "bg-primary" : "bg-slate-200"}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${item.checked ? "left-5" : "left-1"}`} />
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h2 className="text-base font-bold text-secondary flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-purple-500" />
          Xavfsizlik
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Standart parol</label>
            <input type="text" defaultValue="GrowUp@123" className="input-field font-mono" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Sessiya muddati (soat)</label>
            <input type="number" defaultValue="24" className="input-field" />
          </div>
        </div>
      </div>

      <button className="btn-primary flex items-center gap-2 text-base !py-3 w-full justify-center">
        <Save className="w-5 h-5" />
        Saqlash
      </button>
    </motion.div>
  );
}
