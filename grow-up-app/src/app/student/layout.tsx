"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  ClipboardCheck,
  Trophy,
  Award,
  Medal,
  Sparkles,
  MessageSquare,
  Calendar,
  User,
  Settings,
  GraduationCap,
} from "lucide-react";

const studentNavItems = [
  { label: "Dashboard", href: "/student/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: "Fanlar", href: "/student/subjects", icon: <BookOpen className="w-5 h-5" /> },
  { label: "Uy vazifalari", href: "/student/homeworks", icon: <FileText className="w-5 h-5" /> },
  { label: "Testlar", href: "/student/tests", icon: <ClipboardCheck className="w-5 h-5" /> },
  { label: "Natijalar", href: "/student/results", icon: <Award className="w-5 h-5" /> },
  { label: "Leaderboard", href: "/student/leaderboard", icon: <Trophy className="w-5 h-5" /> },
  { label: "Yutuqlar", href: "/student/achievements", icon: <Medal className="w-5 h-5" /> },
  { label: "Sertifikatlar", href: "/student/certificates", icon: <GraduationCap className="w-5 h-5" /> },
  { label: "Iqtidorlilar", href: "/student/talents", icon: <Sparkles className="w-5 h-5" /> },
  { label: "AI Chat", href: "/student/ai-chat", icon: <MessageSquare className="w-5 h-5" /> },
  { label: "Dars jadvali", href: "/student/calendar", icon: <Calendar className="w-5 h-5" /> },
  { label: "Profil", href: "/student/profile", icon: <User className="w-5 h-5" /> },
  { label: "Sozlamalar", href: "/student/settings", icon: <Settings className="w-5 h-5" /> },
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout role="student" navItems={studentNavItems}>
      {children}
    </DashboardLayout>
  );
}
