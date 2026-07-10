"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Clock,
  Upload,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Filter,
  X,
  Award,
  ChevronRight
} from "lucide-react";
import { useState } from "react";
import { useDataStore } from "@/stores/data-store";
import { useAuthStore } from "@/stores/auth-store";
import { formatDate } from "@/lib/utils";
import type { Homework, Grade, Student } from "@/types";
import { SUBJECTS_LIST } from "@/types";
import SubjectIcon from "@/components/ui/SubjectIcon";

type FilterStatus = "all" | "active" | "expired";

export default function HomeworksPage() {
  const { homeworks, grades, addGrade } = useDataStore();
  const user = useAuthStore((s) => s.user) as Student | null;
  const [filter, setFilter] = useState<FilterStatus>("all");

  const todayDayIndex = new Date().getDay() === 0 ? 7 : new Date().getDay();
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(todayDayIndex);

  const [activeHw, setActiveHw] = useState<Homework | null>(null);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [resultData, setResultData] = useState<{
    correctCount: number;
    totalCount: number;
    score: number;
    maxScore: number;
    percentage: number;
  } | null>(null);

  if (!user) return null;

  const daysList = [
    { value: 1, label: "Dushanba" },
    { value: 2, label: "Seshanba" },
    { value: 3, label: "Chorshanba" },
    { value: 4, label: "Payshanba" },
    { value: 5, label: "Juma" },
    { value: 6, label: "Shanba" },
    { value: 7, label: "Yakshanba" }
  ];

  const scheduleSubjectsByDay: Record<number, string[]> = {
    1: ["math", "uzbek", "english", "physics", "history", "informatics"], // Dushanba
    2: ["chemistry", "biology", "math", "literature", "geography", "english", "physics"], // Seshanba
    3: ["uzbek", "english", "math", "physics", "history", "chemistry"], // Chorshanba
    4: ["biology", "math", "uzbek", "literature", "english", "informatics", "geography"], // Payshanba
    5: ["math", "physics", "chemistry", "biology", "uzbek", "english"], // Juma
    6: ["informatics", "history", "geography", "literature", "math", "chemistry", "physics"], // Shanba
    7: [] // Yakshanba
  };

  const isFutureDay = selectedDayIndex > todayDayIndex;

  const filtered = homeworks.filter((h) => {
    const statusMatch = filter === "all" ? true : h.status === filter;
    const activeSubjects = scheduleSubjectsByDay[selectedDayIndex] || [];
    const dayMatch = activeSubjects.includes(h.subjectId);
    return statusMatch && dayMatch;
  });

  const statusConfig = {
    active: { label: "Faol", badge: "badge-success", icon: CheckCircle2 },
    expired: { label: "Muddati o'tgan", badge: "badge-error", icon: AlertCircle },
    archived: { label: "Arxiv", badge: "badge-info", icon: FileText },
  };

  const handleStartTest = (hw: Homework) => {
    if (hw.questions && hw.questions.length > 0) {
      setActiveHw(hw);
      setAnswers({});
      setResultData(null);
    } else {
      alert("Bu vazifa uchun test savollari kiritilmagan.");
    }
  };

  const handleOptionToggle = (questionId: string, optionIndex: number, type: string) => {
    setAnswers((prev) => {
      if (type === "single" || type === "truefalse") {
        return { ...prev, [questionId]: [optionIndex] };
      }
      // Multiple select
      const current = prev[questionId] || [];
      if (current.includes(optionIndex)) {
        return { ...prev, [questionId]: current.filter((i: number) => i !== optionIndex) };
      } else {
        return { ...prev, [questionId]: [...current, optionIndex] };
      }
    });
  };

  const handleTextChange = (questionId: string, text: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: text }));
  };

  const calculateResult = () => {
    if (!activeHw || !activeHw.questions) return;
    
    let correctCount = 0;
    let score = 0;
    let maxScore = 0;

    activeHw.questions.forEach((q) => {
      maxScore += q.points;
      
      let isCorrect = false;
      if (q.type === 'text') {
        const userText = (answers[q.id] || "").toString().trim().toLowerCase();
        const correctText = (q.correctText || "").trim().toLowerCase();
        isCorrect = userText === correctText && correctText.length > 0;
      } else {
        const userAns = answers[q.id] || [];
        const correctAns = q.correctAnswers || [];
        isCorrect = 
          Array.isArray(userAns) &&
          userAns.length === correctAns.length && 
          userAns.every((val) => correctAns.includes(val));
      }
      
      if (isCorrect) {
        correctCount++;
        score += q.points;
      }
    });

    const percentage = Math.round((score / maxScore) * 100);

    const newGrade: Grade = {
      id: `g-${Date.now()}`,
      studentId: user.id,
      studentName: `${user.firstName} ${user.lastName}`,
      subjectId: activeHw.subjectId,
      subjectName: activeHw.subjectName,
      teacherId: activeHw.teacherId,
      teacherName: activeHw.teacherName,
      grade5: percentage >= 86 ? 5 : percentage >= 71 ? 4 : percentage >= 56 ? 3 : 2,
      grade100: percentage,
      comment: percentage >= 86 ? 'Ajoyib natija!' : percentage >= 71 ? 'Yaxshi' : 'Yana harakat qilish kerak',
      date: new Date().toISOString(),
      type: 'homework',
      homeworkId: activeHw.id
    };

    addGrade(newGrade);

    setResultData({
      correctCount,
      totalCount: activeHw.questions.length,
      score,
      maxScore,
      percentage
    });
    
    setShowConfirm(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-20 lg:pb-6 relative"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <FileText className="w-7 h-7 text-primary" />
            Uy vazifalari
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Hafta kunlari bo'yicha belgilangan amaliy vazifalar
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* Weekday selector dropdown */}
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm">
            <span className="text-xs font-bold text-slate-400">Kun:</span>
            <select
              value={selectedDayIndex}
              onChange={(e) => setSelectedDayIndex(Number(e.target.value))}
              className="bg-transparent text-xs font-bold text-secondary outline-none cursor-pointer"
            >
              {daysList.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label} {d.value === todayDayIndex ? "(Bugun)" : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            {(["all", "active", "expired"] as FilterStatus[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  filter === f
                    ? "bg-white text-secondary shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {f === "all" ? "Barchasi" : f === "active" ? "Faol" : "O'tgan"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Homework Content Conditional State */}
      {isFutureDay ? (
        <motion.div
          key="future"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-slate-100 p-12 text-center flex flex-col items-center justify-center gap-4 min-h-[300px]"
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-3xl shadow-inner animate-bounce">
            ⏳
          </div>
          <div>
            <h3 className="text-lg font-bold text-secondary">Bu kunga hali kelmadingiz</h3>
            <p className="text-slate-400 text-sm mt-1 max-w-xs mx-auto">
              Siz faqat bugungi yoki o'tgan kunlardagi uy vazifalarini ko'ra olasiz.
            </p>
          </div>
        </motion.div>
      ) : selectedDayIndex === 7 ? (
        <motion.div
          key="sunday"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-slate-100 p-12 text-center flex flex-col items-center justify-center gap-4 min-h-[300px]"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center text-3xl shadow-inner">
            ☀️
          </div>
          <div>
            <h3 className="text-lg font-bold text-secondary">Yakshanba - dam kuni!</h3>
            <p className="text-slate-400 text-sm mt-1 max-w-xs mx-auto">
              Bugun dam olish kuni, uy vazifalari belgilanmagan.
            </p>
          </div>
        </motion.div>
      ) : (
        /* Two Column Layout */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Bajarilgan vazifalar (Completed) */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2 border-b border-slate-100 pb-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              Bajarilgan vazifalar ({filtered.filter(hw => !!grades.find((g) => g.type === 'homework' && g.homeworkId === hw.id && g.studentId === user.id)).length})
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered
                .filter(hw => !!grades.find((g) => g.type === 'homework' && g.homeworkId === hw.id && g.studentId === user.id))
                .map((hw, i) => {
                  const hwGrade = grades.find((g) => g.type === 'homework' && g.homeworkId === hw.id && g.studentId === user.id);
                  const subject = SUBJECTS_LIST.find(s => s.id === hw.subjectId) || SUBJECTS_LIST[0];
                  const percentage = hwGrade ? hwGrade.grade100 : 0;

                  return (
                    <motion.div
                      key={hw.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="rounded-[20px] border flex flex-col justify-between transition-all duration-300 bg-[#F8FAFC] border-slate-200/80 p-4 h-[150px] cursor-default opacity-95 scale-[0.98]"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className="w-10 h-10 rounded-[14px] flex items-center justify-center"
                            style={{ backgroundColor: `${subject.color}15` }}
                          >
                            <SubjectIcon subjectId={subject.id} size={20} color={subject.color} />
                          </div>
                          <div className="bg-emerald-100 p-1 rounded-full text-emerald-600">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        <h3 className="font-bold text-secondary line-clamp-1 text-[14px] sm:text-[15px]">
                          {subject.name}
                        </h3>
                      </div>

                      <div className="mt-auto">
                        <div className="flex justify-between items-center text-xs mb-2">
                          <span className="text-slate-400 font-medium">Natija</span>
                          <span className="font-bold text-[13px]" style={{ color: subject.color }}>
                            {percentage}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-100/80 rounded-full h-1.5 sm:h-2 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1, delay: 0.3 + i * 0.05 }}
                            style={{
                              background: `linear-gradient(90deg, ${subject.color}, ${subject.color}cc)`,
                            }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

              {filtered.filter(hw => !!grades.find((g) => g.type === 'homework' && g.homeworkId === hw.id && g.studentId === user.id)).length === 0 && (
                <div className="text-center py-12 col-span-full border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                  <p className="text-slate-400 text-sm font-medium">Hali vazifalar bajarilmagan</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Bajarilmagan vazifalar (Uncompleted) */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-secondary flex items-center gap-2 border-b border-slate-100 pb-2">
              <FileText className="w-5 h-5 text-amber-500" />
              Bajarilmagan vazifalar ({filtered.filter(hw => !grades.find((g) => g.type === 'homework' && g.homeworkId === hw.id && g.studentId === user.id)).length})
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered
                .filter(hw => !grades.find((g) => g.type === 'homework' && g.homeworkId === hw.id && g.studentId === user.id))
                .map((hw, i) => {
                  const subject = SUBJECTS_LIST.find(s => s.id === hw.subjectId) || SUBJECTS_LIST[0];
                  const percentage = 0;

                  return (
                    <motion.div
                      key={hw.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      onClick={() => {
                        if (hw.status === "active") {
                          handleStartTest(hw);
                        }
                      }}
                      className={`rounded-[20px] border flex flex-col justify-between transition-all duration-300 ${
                        hw.status === "active" 
                          ? "bg-white p-4 sm:p-5 h-[160px] cursor-pointer hover:border-amber-200 hover:shadow-xl border-slate-100 hover:-translate-y-1" 
                          : "bg-red-50/30 border-red-100 p-4 sm:p-5 h-[160px] cursor-default opacity-75"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className="w-10 h-10 rounded-[14px] flex items-center justify-center"
                            style={{ backgroundColor: `${subject.color}15` }}
                          >
                            <SubjectIcon subjectId={subject.id} size={20} color={subject.color} />
                          </div>
                        </div>

                        <h3 className="font-bold text-secondary line-clamp-1 text-[15px] sm:text-base">
                          {subject.name}
                        </h3>
                      </div>

                      <div className="mt-auto">
                        <div className="flex justify-between items-center text-xs mb-2">
                          <span className="text-slate-400 font-medium">Natija</span>
                          <span className="font-bold text-[13px]" style={{ color: '#94a3b8' }}>
                            {percentage}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-100/80 rounded-full h-1.5 sm:h-2 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1, delay: 0.3 + i * 0.05 }}
                            style={{
                              background: 'transparent',
                            }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

              {filtered.filter(hw => !grades.find((g) => g.type === 'homework' && g.homeworkId === hw.id && g.studentId === user.id)).length === 0 && (
                <div className="text-center py-12 col-span-full border border-dashed border-slate-200 rounded-2xl bg-slate-50/50 flex flex-col items-center justify-center gap-1.5">
                  <p className="text-slate-500 text-sm font-bold">Hamma vazifalar bajarilgan! 🎉</p>
                  <p className="text-slate-400 text-xs">Yangi vazifalar qo'shilishini kuting.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      <AnimatePresence>
        {activeHw && !resultData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
            >
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div>
                  <h2 className="text-lg font-bold text-secondary">{activeHw.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{activeHw.questions?.length} ta savol</p>
                </div>
                <button 
                  onClick={() => setActiveHw(null)}
                  className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8">
                {activeHw.questions?.map((q, i) => (
                  <div key={q.id} className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-base font-semibold text-secondary pt-0.5">{q.text}</p>
                    </div>
                    
                    <div className="pl-10 space-y-2">
                      {q.type === 'text' ? (
                        <input
                          type="text"
                          value={answers[q.id] || ""}
                          onChange={(e) => handleTextChange(q.id, e.target.value)}
                          placeholder="Javobingizni kiriting..."
                          className="w-full max-w-md px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none text-slate-700"
                        />
                      ) : (
                        q.options.map((opt, optIdx) => {
                          const isSelected = Array.isArray(answers[q.id]) && (answers[q.id] as number[]).includes(optIdx);
                          return (
                            <label 
                              key={optIdx} 
                              className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                                isSelected 
                                  ? "border-primary bg-primary/5" 
                                  : "border-slate-100 hover:border-slate-200 hover:bg-slate-50"
                              }`}
                            >
                              <input 
                                type={q.type === 'multiple' ? 'checkbox' : 'radio'}
                                name={`question-${q.id}`}
                                checked={isSelected}
                                onChange={() => handleOptionToggle(q.id, optIdx, q.type)}
                                className="hidden"
                              />
                              <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                                isSelected ? "bg-primary border-primary" : "border-slate-300"
                              } ${q.type !== 'multiple' ? 'rounded-full' : ''}`}>
                                {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-secondary" />}
                              </div>
                              <span className={`text-sm font-medium ${isSelected ? "text-secondary" : "text-slate-600"}`}>
                                {opt}
                              </span>
                            </label>
                          );
                        })
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 border-t border-slate-100 bg-white flex justify-end">
                <button 
                  onClick={() => setShowConfirm(true)}
                  className="btn-primary px-8"
                >
                  Testni yakunlash
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirm Modal */}
      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">Test yakunlansinmi?</h3>
              <p className="text-sm text-slate-500 mb-6">
                Barcha belgilagan javoblaringiz saqlanadi. 
                Siz o'zgartira olmaysiz.
              </p>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setShowConfirm(false)}
                  className="btn-secondary flex-1"
                >
                  Yo'q, qaytish
                </button>
                <button 
                  onClick={calculateResult}
                  className="btn-primary flex-1 !bg-amber-500 hover:!bg-amber-600 text-white"
                >
                  Ha, yakunlash
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Result Modal */}
      <AnimatePresence>
        {resultData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl"
            >
              <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br flex items-center justify-center shadow-lg mb-6 relative ${
                resultData.percentage >= 70 
                  ? 'from-emerald-400 to-emerald-600 shadow-emerald-200' 
                  : resultData.percentage >= 40 
                    ? 'from-amber-400 to-amber-600 shadow-amber-200' 
                    : 'from-red-400 to-red-600 shadow-red-200'
              }`}>
                <Award className="w-10 h-10 text-white" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <span className={`text-sm font-bold ${
                    resultData.percentage >= 70 ? 'text-emerald-600' :
                    resultData.percentage >= 40 ? 'text-amber-600' :
                    'text-red-600'
                  }`}>
                    {resultData.percentage >= 86 ? '5' : resultData.percentage >= 71 ? '4' : resultData.percentage >= 56 ? '3' : '2'}
                  </span>
                </div>
              </div>

              <h2 className={`text-xl font-bold mb-2 leading-tight ${
                resultData.percentage >= 70 ? 'text-emerald-600' :
                resultData.percentage >= 40 ? 'text-amber-500' :
                'text-red-500'
              }`}>
                {resultData.percentage >= 70 ? "Ajoyib o'tdingiz!" :
                 resultData.percentage >= 40 ? "Natija qoniqarli, ammo o'z ustingizda ishlash kerak" :
                 "Holat juda yomon"}
              </h2>
              <p className="text-sm text-slate-500 mb-6">Siz uy vazifasi testini muvaffaqiyatli yakunladingiz</p>

              <div className="bg-slate-50 rounded-2xl p-4 grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-xs text-slate-400 font-medium mb-1">To'g'ri javoblar</p>
                  <p className="text-2xl font-bold text-emerald-600">{resultData.correctCount} / {resultData.totalCount}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium mb-1">Yig'ilgan foiz</p>
                  <p className={`text-2xl font-bold ${resultData.percentage >= 86 ? 'text-emerald-600' : resultData.percentage >= 71 ? 'text-amber-500' : 'text-red-500'}`}>
                    {resultData.percentage}%
                  </p>
                </div>
              </div>

              <div className="text-xs text-slate-400 bg-blue-50 text-blue-600 p-3 rounded-xl mb-6 flex items-start gap-2 text-left">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                Natijangiz saqlandi va ota-onangizga yuborildi.
              </div>

              <button 
                onClick={() => {
                  setResultData(null);
                  setActiveHw(null);
                }}
                className="btn-primary w-full flex justify-center items-center gap-2"
              >
                Tushunarli <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
