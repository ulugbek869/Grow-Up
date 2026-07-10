"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  UserCheck,
  Users2,
  BookOpen,
  BarChart3,
  CreditCard,
  Award,
  Trophy,
  Settings,
} from "lucide-react";

const adminNavItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: "Foydalanuvchilar", href: "/admin/users", icon: <Users className="w-5 h-5" /> },
  { label: "O'quvchilar", href: "/admin/students", icon: <GraduationCap className="w-5 h-5" /> },
  { label: "O'qituvchilar", href: "/admin/teachers", icon: <UserCheck className="w-5 h-5" /> },
  { label: "Ota-Onalar", href: "/admin/parents", icon: <Users2 className="w-5 h-5" /> },
  { label: "Sinflar", href: "/admin/classes", icon: <BookOpen className="w-5 h-5" /> },
  { label: "Fanlar", href: "/admin/subjects", icon: <BookOpen className="w-5 h-5" /> },
  { label: "Analitika", href: "/admin/analytics", icon: <BarChart3 className="w-5 h-5" /> },
  { label: "To'lovlar", href: "/admin/payments", icon: <CreditCard className="w-5 h-5" /> },
  { label: "Sertifikatlar", href: "/admin/certificates", icon: <Award className="w-5 h-5" /> },
  { label: "Leaderboard", href: "/admin/leaderboard", icon: <Trophy className="w-5 h-5" /> },
  { label: "Sozlamalar", href: "/admin/settings", icon: <Settings className="w-5 h-5" /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout role="admin" navItems={adminNavItems}>
      {children}
    </DashboardLayout>
  );
}
