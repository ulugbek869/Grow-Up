"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  ClipboardList,
  FileText,
  ClipboardCheck,
  Star,
  FolderOpen,
  BarChart3,
  MessageSquare,
  Calendar,
  User,
} from "lucide-react";

const teacherNavItems = [
  { label: "Dashboard", href: "/teacher/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: "Sinflar", href: "/teacher/classes", icon: <Users className="w-5 h-5" /> },
  { label: "O'quvchilar", href: "/teacher/students", icon: <UserCheck className="w-5 h-5" /> },
  { label: "Davomat", href: "/teacher/attendance", icon: <ClipboardList className="w-5 h-5" /> },
  { label: "Uy vazifalari", href: "/teacher/homeworks", icon: <FileText className="w-5 h-5" /> },
  { label: "Testlar", href: "/teacher/tests", icon: <ClipboardCheck className="w-5 h-5" /> },
  { label: "Baholar", href: "/teacher/grades", icon: <Star className="w-5 h-5" /> },
  { label: "Materiallar", href: "/teacher/materials", icon: <FolderOpen className="w-5 h-5" /> },
  { label: "Hisobotlar", href: "/teacher/reports", icon: <BarChart3 className="w-5 h-5" /> },
  { label: "Chat", href: "/teacher/chat", icon: <MessageSquare className="w-5 h-5" /> },
  { label: "Profil", href: "/teacher/profile", icon: <User className="w-5 h-5" /> },
];

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout role="teacher" navItems={teacherNavItems}>
      {children}
    </DashboardLayout>
  );
}
