"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import SubjectIcon from "@/components/ui/SubjectIcon";
import { useDataStore } from "@/stores/data-store";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function SubjectsPage() {
  const { subjects, subjectProgress } = useDataStore();
  const [search, setSearch] = useState("");

  const filtered = subjects.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const getProgress = (subjectId: string) =>
    subjectProgress.find((sp) => sp.subjectId === subjectId);

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6 pb-20 lg:pb-6">
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-primary" />
            Fanlar
          </h1>
          <p className="text-sm text-slate-500 mt-1">Barcha fanlar va o&apos;quv progressingiz</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Fan qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field !pl-10 !py-2.5 text-sm"
          />
        </div>
      </motion.div>

      {/* Subjects Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((subject, i) => {
          const progress = getProgress(subject.id);
          return (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link href={`/student/lessons?subject=${subject.id}`}>
                <div className="group bg-white rounded-2xl border border-slate-100 p-5 hover:border-amber-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${subject.color}15` }}
                    >
                      <SubjectIcon subjectId={subject.id} size={24} color={subject.color} />
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
                  </div>

                  <h3 className="text-base font-bold text-secondary mb-1">{subject.name}</h3>
                  <p className="text-xs text-slate-400 mb-3">
                    {subject.topicCount} mavzu • {subject.lessonCount} dars
                  </p>

                  {progress ? (
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-slate-400">
                          {progress.completedLessons}/{progress.totalLessons} dars
                        </span>
                        <span className="font-bold" style={{ color: subject.color }}>
                          {progress.percentage}%
                        </span>
                      </div>
                      <div className="progress-bar-container !h-2">
                        <motion.div
                          className="progress-bar-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress.percentage}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.08 }}
                          style={{
                            background: `linear-gradient(90deg, ${subject.color}, ${subject.color}aa)`,
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="progress-bar-container !h-2">
                      <div className="progress-bar-fill" style={{ width: "0%" }} />
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
