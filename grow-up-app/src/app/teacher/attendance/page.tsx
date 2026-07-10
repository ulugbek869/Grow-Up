"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ClipboardList, Save, CheckCircle2, AlertCircle } from "lucide-react";
import { mockUsers } from "@/stores/auth-store";

export default function AttendancePage() {
  const students = Object.values(mockUsers).filter((u) => u.role === "student");

  // Fallback to match the exact 8 students from the screenshot if needed
  const displayStudents = [
    ...students,
    { id: "stu-mock-1", firstName: "Firdavs", lastName: "Mirzanazarov", className: "9-A" },
    { id: "stu-mock-2", firstName: "Jaloliddin", lastName: "Qilichev", className: "9-A" },
    { id: "stu-mock-3", firstName: "Azizbek", lastName: "Sharipov", className: "9-A" },
    { id: "stu-mock-4", firstName: "Abubakir", lastName: "Rahmatjonov", className: "9-A" },
    { id: "stu-mock-5", firstName: "Alibek", lastName: "Azimov", className: "9-A" },
    { id: "stu-mock-6", firstName: "Ulug'bek", lastName: "Akbarov", className: "9-A" },
    { id: "stu-mock-7", firstName: "Diyorbek", lastName: "Azimov", className: "9-A" },
    { id: "stu-mock-8", firstName: "Jobirbek", lastName: "Rahmonberdiyev", className: "9-A" },
  ].slice(0, 8);

  const months = [
    "April.25", "May.25", "June.25", "July.25", "August.25", 
    "September.25", "October.25", "November.25", "December.25", "January.26"
  ];

  const [selectedMonth, setSelectedMonth] = useState("July.25");

  const dates = [
    { day: "01.07" },
    { day: "04.07" },
    { day: "06.07" },
    { day: "08.07" },
    { day: "11.07" },
    { day: "13.07" },
    { day: "15.07" },
    { day: "18.07" },
    { day: "20.07" },
    { day: "22.07" },
    { day: "25.07" },
    { day: "27.07" },
    { day: "29.07" },
  ];

  // Initial attendance state - empty by default (white cells)
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, Record<string, 'present' | 'absent' | null>>>({});

  const [toast, setToast] = useState<{ show: boolean; msg: string; type: "success" | "error" }>({
    show: false,
    msg: "",
    type: "success"
  });

  const setCellStatus = (studentId: string, day: string, status: 'present' | 'absent' | null) => {
    setAttendanceRecords((prev) => {
      const studentRecs = prev[studentId] || {};
      return {
        ...prev,
        [studentId]: {
          ...studentRecs,
          [day]: status,
        },
      };
    });
  };

  const toggleAttendance = (studentId: string, day: string) => {
    setAttendanceRecords((prev) => {
      const studentRecs = prev[studentId] || {};
      const current = studentRecs[day];
      let next: 'present' | 'absent' | null = null;
      if (current === null || current === undefined) {
        next = 'present';
      } else if (current === 'present') {
        next = 'absent';
      } else {
        next = null;
      }
      return {
        ...prev,
        [studentId]: {
          ...studentRecs,
          [day]: next,
        },
      };
    });
  };

  const clearAttendance = (e: React.MouseEvent, studentId: string, day: string) => {
    e.stopPropagation();
    setAttendanceRecords((prev) => {
      const studentRecs = prev[studentId] || {};
      return {
        ...prev,
        [studentId]: {
          ...studentRecs,
          [day]: null,
        },
      };
    });
  };

  const handleSave = () => {
    setToast({ show: true, msg: "Davomat muvaffaqiyatli saqlandi! 🎉", type: "success" });
  };

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <ClipboardList className="w-7 h-7 text-primary" />
            Davomat
          </h1>
          <p className="text-sm text-slate-500 mt-1">O'quvchilar oylik davomati jadvali</p>
        </div>
        <button
          onClick={handleSave}
          className="btn-primary flex items-center gap-2 text-sm !py-2.5 cursor-pointer shadow-lg shadow-amber-500/10"
        >
          <Save className="w-4 h-4" />
          Saqlash
        </button>
      </div>

      {/* Month Selector */}
      <div className="w-full overflow-x-auto pb-2 scrollbar-none">
        <div className="flex items-center gap-2.5 min-w-max">
          {months.map((m) => {
            const isActive = selectedMonth === m;
            return (
              <button
                key={m}
                onClick={() => setSelectedMonth(m)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border-2 transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "border-primary text-primary bg-primary/5 shadow-md shadow-primary/5"
                    : "border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>
      </div>

      {/* Attendance Table Grid */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="py-3 px-6 text-left text-xs font-bold text-slate-500 min-w-[220px]">
                  O'quvchilar ro'yxati
                </th>
                {dates.map((d) => (
                  <th key={d.day} className="py-3.5 px-2 text-center min-w-[62px]">
                    <span className="block text-xs font-bold text-slate-600">{d.day}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayStudents.map((student, idx) => {
                const fullName = `${idx + 1}.${student.firstName} ${student.lastName}`;
                const studentId = student.id;

                return (
                  <tr key={studentId} className="border-b border-slate-50 hover:bg-slate-50/40 transition-colors">
                    <td className="py-3 px-6 text-sm font-semibold text-secondary whitespace-nowrap">
                      {fullName}
                    </td>
                    {dates.map((d) => {
                      const record = attendanceRecords[studentId]?.[d.day];
                      return (
                        <td key={d.day} className="py-2.5 px-2 align-middle text-center">
                          <div className="inline-block relative">
                            {record === "present" && (
                              <div
                                onClick={() => toggleAttendance(studentId, d.day)}
                                className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center text-white cursor-pointer relative group transition-all duration-300 hover:scale-105"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3.5} stroke="currentColor" className="w-4.5 h-4.5">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <button
                                  onClick={(e) => clearAttendance(e, studentId, d.day)}
                                  className="absolute -top-1 -right-1 bg-slate-200 hover:bg-slate-300 text-slate-600 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold shadow opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  ×
                                </button>
                              </div>
                            )}
                            {record === "absent" && (
                              <div
                                onClick={() => toggleAttendance(studentId, d.day)}
                                className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-extrabold text-sm cursor-pointer relative group transition-all duration-300 hover:scale-105"
                              >
                                Y
                                <button
                                  onClick={(e) => clearAttendance(e, studentId, d.day)}
                                  className="absolute -top-1 -right-1 bg-slate-200 hover:bg-slate-300 text-slate-600 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold shadow opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  ×
                                </button>
                              </div>
                            )}
                            {(record === null || record === undefined) && (
                              <div
                                onClick={() => toggleAttendance(studentId, d.day)}
                                className="w-10 h-10 border border-slate-200 rounded-lg bg-white cursor-pointer hover:border-slate-300 transition-all duration-300 hover:scale-105"
                              />
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Toast Notification Banner */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl border text-sm font-bold bg-white ${
              toast.type === "success" 
                ? "border-emerald-100 text-emerald-700 shadow-emerald-500/5" 
                : "border-red-100 text-red-700 shadow-red-500/5"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            )}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
