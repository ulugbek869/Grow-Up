"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  BookOpen,
  Users,
  Settings,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import type { UserRole } from "@/types";

const roles = [
  {
    role: "student" as UserRole,
    title: "O'quvchi",
    subtitle: "📚 Men o'quvchiman",
    description: "Darslar, testlar, uy vazifalari va reyting",
    icon: BookOpen,
    gradient: "from-blue-500 to-indigo-600",
    bgGlow: "bg-blue-400/20",
    borderColor: "border-blue-200",
    hoverBorder: "hover:border-blue-400",
    iconBg: "bg-blue-50",
    textColor: "text-blue-600",
    href: "/auth/student/login",
  },
  {
    role: "teacher" as UserRole,
    title: "O'qituvchi",
    subtitle: "👨‍🏫 Men o'qituvchiman",
    description: "Sinflar, baholar, davomat va materiallar",
    icon: GraduationCap,
    gradient: "from-emerald-500 to-teal-600",
    bgGlow: "bg-emerald-400/20",
    borderColor: "border-emerald-200",
    hoverBorder: "hover:border-emerald-400",
    iconBg: "bg-emerald-50",
    textColor: "text-emerald-600",
    href: "/auth/teacher/login",
  },
  {
    role: "parent" as UserRole,
    title: "Ota-Ona",
    subtitle: "👨‍👩‍👦 Men ota-onaman",
    description: "Farzandingiz progressi va natijalari",
    icon: Users,
    gradient: "from-amber-500 to-orange-600",
    bgGlow: "bg-amber-400/20",
    borderColor: "border-amber-200",
    hoverBorder: "hover:border-amber-400",
    iconBg: "bg-amber-50",
    textColor: "text-amber-600",
    href: "/auth/parent/login",
  },
  {
    role: "admin" as UserRole,
    title: "Admin",
    subtitle: "⚙️ Men adminman",
    description: "Tizimni boshqarish va statistikalar",
    icon: Settings,
    gradient: "from-purple-500 to-violet-600",
    bgGlow: "bg-purple-400/20",
    borderColor: "border-purple-200",
    hoverBorder: "hover:border-purple-400",
    iconBg: "bg-purple-50",
    textColor: "text-purple-600",
    href: "/auth/admin/login",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function SelectRolePage() {
  const router = useRouter();
  const setSelectedRole = useAuthStore((s) => s.setSelectedRole);

  const handleRoleSelect = (role: UserRole, href: string) => {
    setSelectedRole(role);
    router.push(href);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-white to-amber-50/50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 left-[10%] w-64 h-64 bg-amber-200/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-[5%] w-80 h-80 bg-blue-200/15 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-purple-200/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 sm:p-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-secondary transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Bosh sahifa
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-semibold text-amber-700">
              Rolni tanlang
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-3">
            Siz <span className="gradient-text">kimsiz</span>?
          </h1>
          <p className="text-slate-500 text-base sm:text-lg max-w-md mx-auto">
            Davom etish uchun o&apos;z rolingizni tanlang
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl w-full"
        >
          {roles.map((roleItem) => (
            <motion.button
              key={roleItem.role}
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleRoleSelect(roleItem.role, roleItem.href)}
              className={`relative group bg-white rounded-2xl p-6 border-2 ${roleItem.borderColor} ${roleItem.hoverBorder} transition-all duration-300 hover:shadow-xl text-left cursor-pointer overflow-hidden`}
            >
              {/* Background glow on hover */}
              <div
                className={`absolute -top-10 -right-10 w-32 h-32 ${roleItem.bgGlow} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div className="relative z-10">
                <div
                  className={`w-12 h-12 rounded-xl ${roleItem.iconBg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}
                >
                  <roleItem.icon className={`w-6 h-6 ${roleItem.textColor}`} />
                </div>

                <h3 className="text-lg font-bold text-secondary mb-1">
                  {roleItem.title}
                </h3>
                <p className="text-sm font-medium text-slate-600 mb-2">
                  {roleItem.subtitle}
                </p>
                <p className="text-xs text-slate-400">{roleItem.description}</p>
              </div>

              {/* Arrow indicator */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <div
                  className={`w-8 h-8 rounded-lg bg-gradient-to-r ${roleItem.gradient} flex items-center justify-center`}
                >
                  <ArrowLeft className="w-4 h-4 text-white rotate-180" />
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
