"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, User } from "lucide-react";
import { useState } from "react";

const daysOfWeek = [
  { id: "monday", name: "Dushanba" },
  { id: "tuesday", name: "Seshanba" },
  { id: "wednesday", name: "Chorshanba" },
  { id: "thursday", name: "Payshanba" },
  { id: "friday", name: "Juma" },
  { id: "saturday", name: "Shanba" },
  { id: "sunday", name: "Yakshanba" },
];

const scheduleData: Record<string, any[]> = {
  monday: [ // 6 hours
    { hour: 1, time: "08:30 - 09:15", subject: "Matematika", teacher: "Nodira Yusupova", room: "302-xona" },
    { hour: 2, time: "09:25 - 10:10", subject: "Ona Tili", teacher: "Dilnoza Aliyeva", room: "204-xona" },
    { hour: 3, time: "10:20 - 11:05", subject: "Ingliz Tili", teacher: "Sardor Mirzayev", room: "105-xona" },
    { hour: 4, time: "11:25 - 12:10", subject: "Fizika", teacher: "Aziz Qodirov", room: "308-xona" },
    { hour: 5, time: "12:20 - 13:05", subject: "Tarix", teacher: "Jasur Ergashev", room: "201-xona" },
    { hour: 6, time: "13:15 - 14:00", subject: "Informatika", teacher: "Bobur Karimov", room: "401-xona" },
  ],
  tuesday: [ // 7 hours
    { hour: 1, time: "08:30 - 09:15", subject: "Kimyo", teacher: "Elena Pak", room: "305-xona" },
    { hour: 2, time: "09:25 - 10:10", subject: "Biologiya", teacher: "Gulnora Malikova", room: "303-xona" },
    { hour: 3, time: "10:20 - 11:05", subject: "Matematika", teacher: "Nodira Yusupova", room: "302-xona" },
    { hour: 4, time: "11:20 - 12:05", subject: "Adabiyot", teacher: "Dilnoza Aliyeva", room: "204-xona" },
    { hour: 5, time: "12:15 - 13:00", subject: "Geografiya", teacher: "Farhod Tojiyev", room: "202-xona" },
    { hour: 6, time: "13:10 - 13:55", subject: "Ingliz Tili", teacher: "Sardor Mirzayev", room: "105-xona" },
    { hour: 7, time: "14:05 - 14:50", subject: "Fizika", teacher: "Aziz Qodirov", room: "308-xona" },
  ],
  wednesday: [ // 6 hours
    { hour: 1, time: "08:30 - 09:15", subject: "Ona Tili", teacher: "Dilnoza Aliyeva", room: "204-xona" },
    { hour: 2, time: "09:25 - 10:10", subject: "Ingliz Tili", teacher: "Sardor Mirzayev", room: "105-xona" },
    { hour: 3, time: "10:20 - 11:05", subject: "Matematika", teacher: "Nodira Yusupova", room: "302-xona" },
    { hour: 4, time: "11:25 - 12:10", subject: "Fizika", teacher: "Aziz Qodirov", room: "308-xona" },
    { hour: 5, time: "12:20 - 13:05", subject: "Tarix", teacher: "Jasur Ergashev", room: "201-xona" },
    { hour: 6, time: "13:15 - 14:00", subject: "Kimyo", teacher: "Elena Pak", room: "305-xona" },
  ],
  thursday: [ // 7 hours
    { hour: 1, time: "08:30 - 09:15", subject: "Biologiya", teacher: "Gulnora Malikova", room: "303-xona" },
    { hour: 2, time: "09:25 - 10:10", subject: "Matematika", teacher: "Nodira Yusupova", room: "302-xona" },
    { hour: 3, time: "10:20 - 11:05", subject: "Ona Tili", teacher: "Dilnoza Aliyeva", room: "204-xona" },
    { hour: 4, time: "11:20 - 12:05", subject: "Adabiyot", teacher: "Dilnoza Aliyeva", room: "204-xona" },
    { hour: 5, time: "12:15 - 13:00", subject: "Ingliz Tili", teacher: "Sardor Mirzayev", room: "105-xona" },
    { hour: 6, time: "13:10 - 13:55", subject: "Informatika", teacher: "Bobur Karimov", room: "401-xona" },
    { hour: 7, time: "14:05 - 14:50", subject: "Geografiya", teacher: "Farhod Tojiyev", room: "202-xona" },
  ],
  friday: [ // 6 hours
    { hour: 1, time: "08:30 - 09:15", subject: "Matematika", teacher: "Nodira Yusupova", room: "302-xona" },
    { hour: 2, time: "09:25 - 10:10", subject: "Fizika", teacher: "Aziz Qodirov", room: "308-xona" },
    { hour: 3, time: "10:20 - 11:05", subject: "Kimyo", teacher: "Elena Pak", room: "305-xona" },
    { hour: 4, time: "11:25 - 12:10", subject: "Biologiya", teacher: "Gulnora Malikova", room: "303-xona" },
    { hour: 5, time: "12:20 - 13:05", subject: "Ona Tili", teacher: "Dilnoza Aliyeva", room: "204-xona" },
    { hour: 6, time: "13:15 - 14:00", subject: "Ingliz Tili", teacher: "Sardor Mirzayev", room: "105-xona" },
  ],
  saturday: [ // 7 hours
    { hour: 1, time: "08:30 - 09:15", subject: "Informatika", teacher: "Bobur Karimov", room: "401-xona" },
    { hour: 2, time: "09:25 - 10:10", subject: "Tarix", teacher: "Jasur Ergashev", room: "201-xona" },
    { hour: 3, time: "10:20 - 11:05", subject: "Geografiya", teacher: "Farhod Tojiyev", room: "202-xona" },
    { hour: 4, time: "11:20 - 12:05", subject: "Adabiyot", teacher: "Dilnoza Aliyeva", room: "204-xona" },
    { hour: 5, time: "12:15 - 13:00", subject: "Matematika", teacher: "Nodira Yusupova", room: "302-xona" },
    { hour: 6, time: "13:10 - 13:55", subject: "Kimyo", teacher: "Elena Pak", room: "305-xona" },
    { hour: 7, time: "14:05 - 14:50", subject: "Fizika", teacher: "Aziz Qodirov", room: "308-xona" },
  ],
  sunday: [] // Day off
};

// Getting current day to select it dynamically
const getCurrentDayId = () => {
  const dayIndex = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
  if (dayIndex === 0) return "sunday";
  return daysOfWeek[dayIndex - 1].id;
};

export default function CalendarPage() {
  const [selectedDay, setSelectedDay] = useState<string>(getCurrentDayId());

  const currentLessons = scheduleData[selectedDay] || [];
  const isSunday = selectedDay === "sunday";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <Calendar className="w-7 h-7 text-primary" />
          Dars jadvali
        </h1>
        <p className="text-sm text-slate-500 mt-1">Haftalik dars soatlari va sinf xonalari</p>
      </div>

      {/* Weekday Switcher */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100/80 rounded-2xl">
        {daysOfWeek.map((day) => {
          const isActive = selectedDay === day.id;
          const isDayOff = day.id === "sunday";
          const count = scheduleData[day.id]?.length || 0;
          return (
            <button
              key={day.id}
              onClick={() => setSelectedDay(day.id)}
              className={`flex-1 min-w-[90px] px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
                isActive
                  ? "bg-white text-secondary shadow-md shadow-slate-200/50"
                  : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
              }`}
            >
              <span>{day.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${
                isActive ? "bg-primary/10 text-primary" : "bg-slate-200/60 text-slate-400"
              }`}>
                {isDayOff ? "Dam" : `${count} soat`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Schedule Content */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 min-h-[380px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {isSunday ? (
            <motion.div
              key="sunday"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="text-center py-12 flex flex-col items-center gap-4"
            >
              <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center text-4xl shadow-inner">
                ☀️
              </div>
              <div>
                <h3 className="text-xl font-bold text-secondary">Yakshanba - dam kuni!</h3>
                <p className="text-slate-400 text-sm mt-1 max-w-sm mx-auto">
                  Bugun darslar yo'q. Dam oling va keyingi haftaga kuch yig'ing! 🍀
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={selectedDay}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-4 w-full"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-2">
                <span className="text-sm font-bold text-slate-400">Soat</span>
                <span className="text-sm font-bold text-slate-400">Dars tafsilotlari</span>
              </div>
              {currentLessons.map((lesson, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-slate-50 hover:border-slate-100"
                >
                  {/* Hour & Time */}
                  <div className="flex flex-col items-center justify-center w-16 text-center">
                    <span className="text-lg font-black text-slate-800">{lesson.hour}</span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-0.5 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {lesson.time.split(" ")[0]}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="h-10 w-0.5 bg-slate-200 rounded-full self-center" />

                  {/* Subject details */}
                  <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-secondary text-base">{lesson.subject}</h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <User className="w-3.5 h-3.5" />
                        {lesson.teacher}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-xl w-fit">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {lesson.room}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
