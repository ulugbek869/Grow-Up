"use client";

import { motion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const days = ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"];
const mockEvents = [
  { date: 9, title: "Matematika test", color: "#EF4444" },
  { date: 12, title: "Fizika uy vazifasi", color: "#6366F1" },
  { date: 15, title: "Ingliz tili imtihon", color: "#06B6D4" },
  { date: 18, title: "Informatika loyiha", color: "#0EA5E9" },
  { date: 22, title: "Kimyo laboratoriya", color: "#F97316" },
  { date: 25, title: "Ota-onalar yig'ilishi", color: "#22C55E" },
  { date: 28, title: "Adabiyot insho", color: "#8B5CF6" },
];

export default function CalendarPage() {
  const [currentMonth] = useState(6); // July
  const [currentYear] = useState(2026);
  const monthNames = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"];

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const offset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const cells = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let i = 1; i <= daysInMonth; i++) cells.push(i);

  const today = new Date().getDate();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Calendar className="w-7 h-7 text-primary" />
          Kalendar
        </h1>
        <p className="text-sm text-slate-500 mt-1">Dars jadvali va muhim sanalar</p>
      </div>

      {/* Month Header */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <div className="flex items-center justify-between mb-5">
          <button className="p-2 rounded-xl hover:bg-slate-50 transition-colors"><ChevronLeft className="w-5 h-5 text-slate-400" /></button>
          <h2 className="text-lg font-bold text-secondary">{monthNames[currentMonth]} {currentYear}</h2>
          <button className="p-2 rounded-xl hover:bg-slate-50 transition-colors"><ChevronRight className="w-5 h-5 text-slate-400" /></button>
        </div>

        {/* Days header */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {days.map((d) => (
            <div key={d} className="text-center text-xs font-semibold text-slate-400 py-2">{d}</div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            const event = day ? mockEvents.find((e) => e.date === day) : null;
            const isToday = day === today;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.01 }}
                className={`relative aspect-square flex flex-col items-center justify-center rounded-xl text-sm transition-all cursor-pointer ${
                  day ? (isToday
                    ? "bg-primary text-secondary font-bold shadow-md shadow-amber-200"
                    : "hover:bg-slate-50 text-secondary"
                  ) : ""
                }`}
              >
                {day && (
                  <>
                    <span className={`${isToday ? "font-bold" : "font-medium"}`}>{day}</span>
                    {event && (
                      <div className="w-1.5 h-1.5 rounded-full mt-0.5" style={{ backgroundColor: event.color }} />
                    )}
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Events List */}
      <div>
        <h2 className="text-base font-bold text-secondary mb-3">Kelgusi tadbirlar</h2>
        <div className="space-y-2.5">
          {mockEvents.map((event, i) => (
            <motion.div
              key={event.date}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-xl flex flex-col items-center justify-center" style={{ backgroundColor: `${event.color}12` }}>
                <span className="text-xs font-bold" style={{ color: event.color }}>Iyl</span>
                <span className="text-lg font-bold text-secondary leading-none">{event.date}</span>
              </div>
              <div>
                <p className="text-sm font-bold text-secondary">{event.title}</p>
                <p className="text-xs text-slate-400">Iyul {event.date}, 2026</p>
              </div>
              <div className="ml-auto w-2 h-2 rounded-full" style={{ backgroundColor: event.color }} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
