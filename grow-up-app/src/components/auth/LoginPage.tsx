"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  LogIn,
  Loader2,
  GraduationCap,
  AlertCircle,
  Lock,
  User,
  KeyRound,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import type { UserRole } from "@/types";

interface LoginPageProps {
  role: UserRole;
  roleTitle: string;
  roleIcon: string;
  roleColor: string;
  loginPrefix: string;
  hasRegister?: boolean;
}

export default function LoginPage({
  role,
  roleTitle,
  roleIcon,
  roleColor,
  loginPrefix,
  hasRegister = true,
}: LoginPageProps) {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { changePassword, user } = useAuthStore();

  const dashboardRoutes: Record<UserRole, string> = {
    student: "/student/dashboard",
    teacher: "/teacher/dashboard",
    parent: "/parent/dashboard",
    admin: "/admin/dashboard",
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!loginId || !password) {
      setError("Login va parolni kiriting");
      return;
    }

    const success = await login(loginId.toUpperCase(), password);
    if (success) {
      const currentUser = useAuthStore.getState().user;
      if (currentUser?.isFirstLogin) {
        setShowPasswordChange(true);
      } else {
        router.push(dashboardRoutes[role]);
      }
    } else {
      setError("Login yoki parol noto'g'ri");
    }
  };

  const handlePasswordChange = () => {
    if (newPassword.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Parollar mos kelmadi");
      return;
    }
    const success = changePassword(password, newPassword);
    if (success) {
      setShowPasswordChange(false);
      router.push(dashboardRoutes[role]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-white to-amber-50/50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div
          className="absolute top-20 right-[10%] w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: roleColor }}
        />
        <div className="absolute bottom-20 left-[10%] w-64 h-64 bg-amber-200/15 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 sm:p-6">
        <Link
          href="/auth/select-role"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-secondary transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Rolni tanlash
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 pb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
              className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${roleColor}, ${roleColor}cc)`,
              }}
            >
              <span className="text-3xl">{roleIcon}</span>
            </motion.div>

            <h1 className="text-2xl font-extrabold text-secondary">
              {roleTitle} <span className="gradient-text">kirishi</span>
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Login: <span className="font-mono font-semibold text-secondary">{loginPrefix}-XXXX</span>
            </p>
          </div>

          {/* Login Form */}
          <div className="glass-card p-6 sm:p-8">
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Login Field */}
              <div>
                <label className="block text-sm font-semibold text-secondary mb-2">
                  Login ID
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder={`${loginPrefix}-0001`}
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    className="input-field !pl-11 uppercase font-mono"
                    autoFocus
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-semibold text-secondary mb-2">
                  Parol
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field !pl-11 !pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 text-sm text-error bg-red-50 p-3 rounded-xl"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full flex items-center justify-center gap-2 text-base !py-3 disabled:opacity-60"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    Kirish
                  </>
                )}
              </button>
            </form>

            {/* Demo credentials hint */}
            <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
              <p className="text-xs font-medium text-amber-700 flex items-center gap-1">
                <KeyRound className="w-3.5 h-3.5" />
                Demo: <span className="font-mono">{loginPrefix}-0001</span> / <span className="font-mono">GrowUp@123</span>
              </p>
            </div>

            {/* Register Link */}
            {hasRegister && (
              <p className="text-center text-sm text-slate-500 mt-5">
                Hisobingiz yo&apos;qmi?{" "}
                <Link
                  href={`/auth/${role}/register`}
                  className="font-semibold text-secondary hover:text-primary transition-colors"
                >
                  Ro&apos;yxatdan o&apos;ting
                </Link>
              </p>
            )}
          </div>

          {/* Back to home */}
          <div className="text-center mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-secondary transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              Grow Up
            </Link>
          </div>
        </motion.div>
      </main>

      {/* First Login Password Change Modal */}
      <AnimatePresence>
        {showPasswordChange && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="modal-content"
            >
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-3">
                  <KeyRound className="w-7 h-7 text-amber-600" />
                </div>
                <h2 className="text-xl font-bold text-secondary">
                  Parolni almashtiring
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Birinchi kirishda parolni o&apos;zgartirishingiz shart
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-1.5">
                    Yangi parol
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="input-field"
                    placeholder="Kamida 6 ta belgi"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-1.5">
                    Parolni tasdiqlang
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="input-field"
                    placeholder="Qaytadan kiriting"
                  />
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-error bg-red-50 p-3 rounded-xl"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  onClick={handlePasswordChange}
                  className="btn-primary w-full flex items-center justify-center gap-2 !py-3"
                >
                  <Lock className="w-5 h-5" />
                  Saqlash
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
