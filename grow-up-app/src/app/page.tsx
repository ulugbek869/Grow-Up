"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Trophy,
  Brain,
  Users,
  ChevronRight,
  Star,
  Zap,
  Shield,
  BarChart3,
  Sparkles,
  ArrowRight,
  Calculator,
  Languages,
  Landmark,
  Globe2,
  Atom,
  FlaskConical,
  Dna,
  Monitor,
  PenLine,
  Music,
  Palette,
  Ruler,
  type LucideIcon,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Online Darsliklar",
    description: "Video darslar, PDF materiallar va interaktiv topshiriqlar",
    color: "#3B82F6",
  },
  {
    icon: Brain,
    title: "AI Mentor",
    description: "Sun'iy intellekt bilan shaxsiy o'quv assistenti",
    color: "#8B5CF6",
  },
  {
    icon: Trophy,
    title: "Leaderboard",
    description: "Sinf, maktab va respublika bo'yicha reyting",
    color: "#F59E0B",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description: "Real-time o'quv progressi va tahlillari",
    color: "#22C55E",
  },
  {
    icon: Shield,
    title: "Sertifikatlar",
    description: "Kurs tugatish va musobaqalar uchun sertifikatlar",
    color: "#EF4444",
  },
  {
    icon: Users,
    title: "Ota-Ona Paneli",
    description: "Farzandingiz progressini real-time kuzating",
    color: "#06B6D4",
  },
];

const stats = [
  { value: "12,500+", label: "O'quvchilar" },
  { value: "850+", label: "O'qituvchilar" },
  { value: "15+", label: "Fanlar" },
  { value: "98%", label: "Mamnunlik" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-200">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-secondary">
                Grow <span className="gradient-text">Up</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-secondary transition-colors">
                Imkoniyatlar
              </a>
              <a href="#stats" className="text-sm font-medium text-slate-600 hover:text-secondary transition-colors">
                Statistika
              </a>
              <a href="#about" className="text-sm font-medium text-slate-600 hover:text-secondary transition-colors">
                Biz haqimizda
              </a>
            </div>
            <Link
              href="/auth/select-role"
              className="btn-primary flex items-center gap-2 text-sm !py-2 !px-4"
            >
              Kirish
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-background via-white to-amber-50/30">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-amber-100/40 to-transparent rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-6"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-semibold text-amber-700">
                AI-Powered Education Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-secondary leading-tight tracking-tight"
            >
              Ta&apos;limda yangi{" "}
              <span className="relative">
                <span className="gradient-text">darajaga</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8C50 2 150 2 198 8" stroke="#FFC107" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{" "}
              ko&apos;taring
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
            >
              O&apos;quvchi, O&apos;qituvchi va Ota-Onalarni yagona platformada
              birlashtiruvchi zamonaviy AI ta&apos;lim ekotizimi
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/auth/select-role"
                className="btn-primary flex items-center gap-2 text-base !py-3.5 !px-8 group"
              >
                Boshlash
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#features"
                className="btn-secondary flex items-center gap-2 text-base !py-3.5 !px-8"
              >
                Ko&apos;proq bilish
              </a>
            </motion.div>
          </div>

          {/* Floating cards */}
          <div className="relative mt-20 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="glass-card p-6 sm:p-8 relative overflow-hidden"
            >
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                {([
                  { Icon: Calculator, label: "Matematika", progress: 80, color: "#EF4444" },
                  { Icon: Languages, label: "Ingliz Tili", progress: 92, color: "#06B6D4" },
                  { Icon: Landmark, label: "Tarix", progress: 45, color: "#F59E0B" },
                  { Icon: Monitor, label: "Informatika", progress: 67, color: "#0EA5E9" },
                  { Icon: Atom, label: "Fizika", progress: 73, color: "#6366F1" },
                  { Icon: FlaskConical, label: "Kimyo", progress: 58, color: "#F97316" },
                  { Icon: Dna, label: "Biologiya", progress: 84, color: "#22C55E" },
                  { Icon: Globe2, label: "Geografiya", progress: 61, color: "#10B981" },
                  { Icon: PenLine, label: "Ona Tili", progress: 60, color: "#3B82F6" },
                  { Icon: BookOpen, label: "Adabiyot", progress: 55, color: "#8B5CF6" },
                  { Icon: Music, label: "Musiqa", progress: 70, color: "#E11D48" },
                  { Icon: Palette, label: "San'at", progress: 48, color: "#C026D3" },
                ] as { Icon: LucideIcon; label: string; progress: number; color: string }[]).map((subject, i) => (
                  <motion.div
                    key={subject.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.7 + i * 0.07 }}
                    className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
                      style={{ backgroundColor: `${subject.color}12` }}
                    >
                      <subject.Icon className="w-5 h-5" style={{ color: subject.color }} />
                    </div>
                    <p className="font-semibold text-secondary text-xs sm:text-sm truncate">{subject.label}</p>
                    <div className="mt-2">
                      <div className="flex justify-between text-[10px] sm:text-xs mb-1">
                        <span className="text-slate-400">Progress</span>
                        <span className="font-bold" style={{ color: subject.color }}>
                          {subject.progress}%
                        </span>
                      </div>
                      <div className="progress-bar-container !h-1.5 sm:!h-2">
                        <motion.div
                          className="progress-bar-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${subject.progress}%` }}
                          transition={{ duration: 1.5, delay: 1 + i * 0.1 }}
                          style={{
                            background: `linear-gradient(90deg, ${subject.color}, ${subject.color}cc)`,
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Decorative gradient */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-300/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-300/10 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-secondary via-secondary-dark to-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-blue-200 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-4"
            >
              <Zap className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-semibold text-amber-700">Imkoniyatlar</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-extrabold text-secondary"
            >
              Nima uchun <span className="gradient-text">Grow Up</span>?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto"
            >
              Eng ilg&apos;or texnologiyalar va zamonaviy ta&apos;lim usullari asosida yaratilgan
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative bg-white rounded-2xl p-6 border border-slate-100 hover:border-amber-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg font-bold text-secondary mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / CTA Section */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/50 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-8 sm:p-12"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-200">
              <Star className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-4">
              Kelajak <span className="gradient-text">bugun</span> boshlanadi
            </h2>
            <p className="text-slate-500 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Google Classroom, Duolingo, Khan Academy imkoniyatlarini birlashtirgan,
              AI bilan ishlovchi zamonaviy O&apos;zbekiston ta&apos;lim platformasi
            </p>
            <Link
              href="/auth/select-role"
              className="btn-primary inline-flex items-center gap-2 text-lg !py-4 !px-10 group"
            >
              <GraduationCap className="w-5 h-5" />
              Hoziroq boshlang
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold">
                Grow <span className="text-primary">Up</span>
              </span>
            </div>
            <p className="text-blue-200 text-sm">
              © 2026 Grow Up. Barcha huquqlar himoyalangan.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
