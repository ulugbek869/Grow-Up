"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Sparkles, Send, Bot, User } from "lucide-react";

interface Message { id: string; role: "user" | "ai"; content: string; time: string; }

const initialMessages: Message[] = [
  { id: "1", role: "ai", content: "Salom! Men Grow Up AI yordamchisiman 🤖. Farzandingizning o'qishi, kuchli va kamchil tomonlari haqida savollaringizga javob beraman. Nimada yordam kerak?", time: "17:00" },
];

export default function ParentAIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const aiResponses: Record<string, string> = {
    "baho": "Farzandingizning o'rtacha bahosi 4.2. Matematikada 4.5, Ingliz tilida 4.0, Tarixda 3.8. Tarixda biroz ko'proq mashq tavsiya etiladi. 📊",
    "kuchli": "Farzandingizning kuchli tomonlari: Matematika (80%), Ingliz tili (92%), Biologiya (84%). Bu fanlarda juda yaxshi natijalar ko'rsatmoqda! 💪",
    "kamchi": "Kamchilik sifatida Tarix (45%) va Kimyo (58%) ko'rsatilgan. Bu fanlarda qo'shimcha darslar tavsiya etiladi. 📚",
    "tavsiya": "Tavsiyalar: 1) Har kuni 30 daqiqa Tarixdan o'qish. 2) Kimyodan video darsliklarni ko'rish. 3) Haftalik testlar yechish. Bu natijalarni 2 oy ichida 20% oshirishi mumkin. ✅",
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input, time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }) };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 1500));

    const lower = input.toLowerCase();
    let response = "Tushundim! Farzandingiz haqida batafsil ma'lumot beraman. Aniqroq savol bersangiz, batafsilroq javob olasiz. 😊";
    for (const [key, val] of Object.entries(aiResponses)) {
      if (lower.includes(key)) { response = val; break; }
    }

    setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: "ai", content: response, time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }) }]);
    setIsTyping(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-[calc(100vh-8rem)] lg:h-[calc(100vh-6rem)]">
      <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-secondary">AI Yordamchi</h1>
          <p className="text-xs text-emerald-500 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Online</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {messages.map((msg, i) => (
          <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${msg.role === "ai" ? "bg-amber-100" : "bg-primary/20"}`}>
              {msg.role === "ai" ? <Bot className="w-4 h-4 text-amber-600" /> : <User className="w-4 h-4 text-primary-dark" />}
            </div>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${msg.role === "ai" ? "bg-white border border-slate-100 rounded-tl-sm" : "bg-primary text-secondary rounded-tr-sm"}`}>
              <p className="text-sm leading-relaxed">{msg.content}</p>
              <p className={`text-[10px] mt-1 ${msg.role === "ai" ? "text-slate-300" : "text-secondary/50"}`}>{msg.time}</p>
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center"><Bot className="w-4 h-4 text-amber-600" /></div>
            <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <input type="text" placeholder="Savol yozing..." value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()} className="input-field flex-1 !rounded-xl" />
          <button onClick={handleSend} disabled={!input.trim()} className="btn-primary !p-3 !rounded-xl disabled:opacity-40">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
