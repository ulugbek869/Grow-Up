"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Sparkles, Zap, Target, Brain, Code, BookOpen, Lightbulb } from "lucide-react";

const categories = [
  { id: "math", label: "Olimpiada matematikasi", icon: Target, color: "#EF4444", count: 25 },
  { id: "physics", label: "Murakkab fizika", icon: Zap, color: "#6366F1", count: 18 },
  { id: "coding", label: "Kodlash masalalari", icon: Code, color: "#0EA5E9", count: 30 },
  { id: "logic", label: "Mantiqiy savollar", icon: Brain, color: "#F59E0B", count: 22 },
];

const mockQuestions = [
  { id: "q-1", title: "Fibonacci ketma-ketligi", category: "coding", difficulty: "easy" as const, xp: 50, completed: true },
  { id: "q-2", title: "Evklid algoritmni optimallashtiring", category: "coding", difficulty: "medium" as const, xp: 100, completed: false },
  { id: "q-3", title: "NP-hard muammo", category: "coding", difficulty: "hard" as const, xp: 150, completed: false },
  { id: "q-4", title: "Diofant tenglamalari", category: "math", difficulty: "expert" as const, xp: 300, completed: false },
  { id: "q-5", title: "Kombinatorika asoslari", category: "math", difficulty: "easy" as const, xp: 50, completed: true },
  { id: "q-6", title: "Termodinamik jarayonlar", category: "physics", difficulty: "medium" as const, xp: 100, completed: false },
  { id: "q-7", title: "Mantiqiy paradokslar", category: "logic", difficulty: "hard" as const, xp: 150, completed: false },
  { id: "q-8", title: "Sudoku yechish algoritmi", category: "logic", difficulty: "medium" as const, xp: 100, completed: true },
];

const difficultyConfig = {
  easy: { label: "Oson", color: "#22C55E", bg: "bg-emerald-50" },
  medium: { label: "O'rta", color: "#F59E0B", bg: "bg-amber-50" },
  hard: { label: "Qiyin", color: "#EF4444", bg: "bg-red-50" },
  expert: { label: "Ekspert", color: "#8B5CF6", bg: "bg-purple-50" },
};

export default function TalentsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const filtered = selectedCategory ? mockQuestions.filter((q) => q.category === selectedCategory) : mockQuestions;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Sparkles className="w-7 h-7 text-primary" />
          Iqtidorli o&apos;quvchilar
        </h1>
        <p className="text-sm text-slate-500 mt-1">Olimpiada va murakkab masalalar</p>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
            className={`p-4 rounded-2xl border-2 transition-all text-left ${
              selectedCategory === cat.id
                ? "border-amber-300 bg-amber-50 shadow-md"
                : "border-slate-100 bg-white hover:border-amber-200 hover:shadow-md"
            }`}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: `${cat.color}15` }}>
              <cat.icon className="w-5 h-5" style={{ color: cat.color }} />
            </div>
            <h3 className="text-sm font-bold text-secondary">{cat.label}</h3>
            <p className="text-xs text-slate-400">{cat.count} masala</p>
          </motion.button>
        ))}
      </div>

      {/* Questions */}
      <div className="space-y-3">
        {filtered.map((q, i) => {
          const diff = difficultyConfig[q.difficulty];
          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              className={`bg-white rounded-2xl border p-4 flex items-center justify-between transition-all hover:shadow-md ${
                q.completed ? "border-emerald-200 bg-emerald-50/30" : "border-slate-100 hover:border-amber-200"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${diff.bg}`}>
                  <Lightbulb className="w-5 h-5" style={{ color: diff.color }} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-secondary">{q.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="badge text-[10px]" style={{ backgroundColor: `${diff.color}15`, color: diff.color }}>{diff.label}</span>
                    <span className="text-xs text-slate-400">+{q.xp} XP</span>
                  </div>
                </div>
              </div>
              {q.completed ? (
                <span className="badge badge-success text-xs">✓ Yechilgan</span>
              ) : (
                <button className="btn-primary text-xs !py-1.5 !px-3">Boshlash</button>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
