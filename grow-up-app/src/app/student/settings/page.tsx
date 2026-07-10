"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Settings, User, Lock, Bell, Palette, Globe, Save, Eye, EyeOff } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/stores/auth-store";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function StudentSettingsPage() {
  const { user, updateProfile, changePassword } = useAuthStore();
  const [showPass, setShowPass] = useState(false);
  const [activeTheme, setActiveTheme] = useState<string>("");

  // Profile states
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");

  // Password states
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  // Toast state
  const [toast, setToast] = useState<{ show: boolean; msg: string; type: "success" | "error" }>({
    show: false,
    msg: "",
    type: "success"
  });

  useEffect(() => {
    setActiveTheme(localStorage.getItem("app-theme") || "");
  }, []);

  const changeTheme = (themeClass: string) => {
    localStorage.setItem("app-theme", themeClass);
    document.documentElement.className = themeClass;
    setActiveTheme(themeClass);
  };

  const handleSave = () => {
    if (!user) return;

    // Profile updates
    updateProfile({ firstName, lastName, email, phone });

    // Password updates
    if (oldPass || newPass || confirmPass) {
      if (!oldPass) {
        setToast({ show: true, msg: "Joriy parolni kiriting!", type: "error" });
        return;
      }
      if (newPass !== confirmPass) {
        setToast({ show: true, msg: "Yangi parollar mos kelmadi!", type: "error" });
        return;
      }
      if (newPass.length < 6) {
        setToast({ show: true, msg: "Yangi parol kamida 6 ta belgidan iborat bo'lishi kerak!", type: "error" });
        return;
      }

      const success = changePassword(oldPass, newPass);
      if (!success) {
        setToast({ show: true, msg: "Joriy parol noto'g'ri!", type: "error" });
        return;
      }

      setOldPass("");
      setNewPass("");
      setConfirmPass("");
    }

    setToast({ show: true, msg: "Sozlamalar muvaffaqiyatli saqlandi! 🎉", type: "success" });
  };

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  if (!user) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Settings className="w-7 h-7 text-primary" />
          Sozlamalar
        </h1>
        <p className="text-sm text-slate-500 mt-1">Shaxsiy sozlamalaringiz</p>
      </div>

      {/* Profile */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h2 className="text-base font-bold text-secondary flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-blue-500" /> Profil
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Ism</label>
            <input 
              type="text" 
              value={firstName} 
              onChange={(e) => setFirstName(e.target.value)} 
              className="input-field" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Familiya</label>
            <input 
              type="text" 
              value={lastName} 
              onChange={(e) => setLastName(e.target.value)} 
              className="input-field" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="input-field" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Telefon</label>
            <input 
              type="tel" 
              value={phone} 
              onChange={(e) => setPhone(e.target.value)} 
              className="input-field" 
            />
          </div>
        </div>
      </div>

      {/* Password */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h2 className="text-base font-bold text-secondary flex items-center gap-2 mb-4">
          <Lock className="w-5 h-5 text-red-500" /> Parol
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Joriy parol</label>
            <div className="relative">
              <input 
                type={showPass ? "text" : "password"} 
                value={oldPass}
                onChange={(e) => setOldPass(e.target.value)}
                className="input-field !pr-10" 
                placeholder="••••••••" 
              />
              <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Yangi parol</label>
            <input 
              type="password" 
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="input-field" 
              placeholder="••••••••" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-secondary mb-1.5">Parolni tasdiqlash</label>
            <input 
              type="password" 
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              className="input-field" 
              placeholder="••••••••" 
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h2 className="text-base font-bold text-secondary flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-amber-500" /> Bildirishnomalar
        </h2>
        {[
          { label: "Yangi vazifa", checked: true },
          { label: "Test natijalari", checked: true },
          { label: "Yangi baho", checked: true },
          { label: "Leaderboard yangiliklari", checked: false },
        ].map((item) => (
          <label key={item.label} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 cursor-pointer">
            <span className="text-sm text-secondary">{item.label}</span>
            <div className={`w-10 h-6 rounded-full transition-colors relative ${item.checked ? "bg-primary" : "bg-slate-200"}`}>
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${item.checked ? "left-5" : "left-1"}`} />
            </div>
          </label>
        ))}
      </div>

      {/* Theme */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h2 className="text-base font-bold text-secondary flex items-center gap-2 mb-4">
          <Palette className="w-5 h-5 text-purple-500" /> Mavzu
        </h2>
        <div className="flex flex-wrap items-center gap-4">
          {[
            { label: "Yorug' (Amber)", value: "", bg: "bg-amber-100 border border-amber-300" },
            { label: "Yashil (Green)", value: "theme-green", bg: "bg-emerald-500" },
            { label: "Sariq (Yellow)", value: "theme-yellow", bg: "bg-yellow-400" },
            { label: "Xellouin (Halloween)", value: "theme-halloween", bg: "bg-[#F97316] border-2 border-[#1C1917]" },
            { label: "Qorong'u (Dark)", value: "theme-dark", bg: "bg-slate-800" },
          ].map((t) => (
            <button
              key={t.label}
              onClick={() => changeTheme(t.value)}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div
                className={`w-16 h-12 rounded-2xl ${t.bg} transition-all duration-300 ${
                  activeTheme === t.value
                    ? "ring-4 ring-primary ring-offset-2 scale-105"
                    : "hover:scale-105 border border-slate-100 hover:border-slate-300"
                }`}
              />
              <span className="text-[11px] font-bold text-slate-500">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={handleSave}
        className="btn-primary flex items-center gap-2 text-base !py-3 w-full justify-center cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10"
      >
        <Save className="w-5 h-5" /> Saqlash
      </button>

      {/* Floating Toast Notification Banner */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl border text-sm font-bold bg-white ${
              toast.type === "success" 
                ? "border-emerald-100 text-emerald-700 shadow-emerald-500/5" 
                : "border-red-100 text-red-700 shadow-red-500/5"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            )}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
