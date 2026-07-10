"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MessageSquare, Send, Bot, User } from "lucide-react";

interface Message {
  id: string; role: "user" | "teacher"; content: string; time: string; name: string;
}

const initialMessages: Message[] = [
  { id: "1", role: "teacher", content: "Assalomu alaykum! Farzandingizning haftalik natijalari haqida gaplashmoqchimidingiz?", time: "16:00", name: "Kamola Rahimova" },
];

export default function TeacherChatPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const msg: Message = { id: Date.now().toString(), role: "user", content: input, time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }), name: "Siz" };
    setMessages((prev) => [...prev, msg]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [...prev, {
        id: (Date.now() + 1).toString(), role: "teacher",
        content: "Ha, albatta. Farzandingiz juda yaxshi o'qiyapti. Matematikada biroz qo'shimcha mashq kerak.",
        time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }), name: "Kamola Rahimova"
      }]);
    }, 1500);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-[calc(100vh-8rem)] lg:h-[calc(100vh-6rem)]">
      <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-secondary">O&apos;qituvchi bilan chat</h1>
          <p className="text-xs text-emerald-500 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Kamola Rahimova</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {messages.map((msg, i) => (
          <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${msg.role === "teacher" ? "bg-emerald-100" : "bg-primary/20"}`}>
              {msg.role === "teacher" ? <User className="w-4 h-4 text-emerald-600" /> : <User className="w-4 h-4 text-primary-dark" />}
            </div>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${msg.role === "teacher" ? "bg-white border border-slate-100 rounded-tl-sm" : "bg-primary text-secondary rounded-tr-sm"}`}>
              <p className={`text-[11px] font-semibold mb-0.5 ${msg.role === "teacher" ? "text-emerald-600" : "text-secondary/70"}`}>{msg.name}</p>
              <p className="text-sm leading-relaxed">{msg.content}</p>
              <p className={`text-[10px] mt-1 ${msg.role === "teacher" ? "text-slate-300" : "text-secondary/50"}`}>{msg.time}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <input type="text" placeholder="Xabar yozing..." value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()} className="input-field flex-1 !rounded-xl" />
          <button onClick={handleSend} disabled={!input.trim()} className="btn-primary !p-3 !rounded-xl disabled:opacity-40">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
