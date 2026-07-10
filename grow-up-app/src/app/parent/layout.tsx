"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  LayoutDashboard,
  Users,
  Award,
  ClipboardList,
  FileText,
  Calendar,
  MessageSquare,
  Bell,
  Sparkles,
  User,
} from "lucide-react";

const parentNavItems = [
  { label: "Dashboard", href: "/parent/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: "Farzandim", href: "/parent/child", icon: <Users className="w-5 h-5" /> },
  { label: "Natijalar", href: "/parent/results", icon: <Award className="w-5 h-5" /> },
  { label: "Davomat", href: "/parent/attendance", icon: <ClipboardList className="w-5 h-5" /> },
  { label: "Uy vazifalari", href: "/parent/homeworks", icon: <FileText className="w-5 h-5" /> },
  { label: "O'qituvchi chat", href: "/parent/teacher-chat", icon: <MessageSquare className="w-5 h-5" /> },
  { label: "Bildirishnomalar", href: "/parent/notifications", icon: <Bell className="w-5 h-5" /> },
  { label: "AI Yordamchi", href: "/parent/ai-assistant", icon: <Sparkles className="w-5 h-5" /> },
  { label: "Profil", href: "/parent/profile", icon: <User className="w-5 h-5" /> },
];

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout role="parent" navItems={parentNavItems}>
      {children}
    </DashboardLayout>
  );
}
