"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Sparkles, Send, Bot, User, Loader2 } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  time: string;
}

const initialMessages: Message[] = [
  { id: "1", role: "ai", content: "Salom! Men sizning AI mentoringizman 🤖. Matematika, fizika, ingliz tili yoki boshqa fanlar bo'yicha savollaringizga javob beraman. Nimada yordam kerak?", time: "17:00" },
];

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const aiResponses: Record<string, string> = {
    "matematika": "Matematikadan qanday mavzu bo'yicha yordam kerak? Algebra, geometriya, trigonometriya yoki analiz? 📐",
    "fizika": "Fizikadan mexanika, termodinamika, elektr yoki optika bo'yicha savollaringiz bormi? ⚛️",
    "ingliz": "English bo'yicha grammar, vocabulary yoki essay yozishda yordam bera olaman! 🇬🇧",
    "test": "Test yechishda yordam kerakmi? Qaysi fan bo'yicha test yechmoqchisiz?",
    "vazifa": "Uy vazifangizda qiynalayapsizmi? Vazifa mavzusini ayting, birga hal qilamiz! 📝",
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 1200));

    const lower = input.toLowerCase();
    let response = "Tushundim! Bu haqida ko'proq ma'lumot bera olaman. Aniqroq savol bering yoki mavzuni tanlang. 😊";
    for (const [key, val] of Object.entries(aiResponses)) {
      if (lower.includes(key)) { response = val; break; }
    }

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "ai",
      content: response,
      time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-[calc(100vh-8rem)] lg:h-[calc(100vh-6rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-secondary">AI Mentor</h1>
          <p className="text-xs text-emerald-500 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Online
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {messages.map((msg, i) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
              msg.role === "ai" ? "bg-purple-100" : "bg-primary/20"
            }`}>
              {msg.role === "ai" ? <Bot className="w-4 h-4 text-purple-600" /> : <User className="w-4 h-4 text-primary-dark" />}
            </div>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
              msg.role === "ai"
                ? "bg-white border border-slate-100 rounded-tl-sm"
                : "bg-primary text-secondary rounded-tr-sm"
            }`}>
              <p className="text-sm leading-relaxed">{msg.content}</p>
              <p className={`text-[10px] mt-1 ${msg.role === "ai" ? "text-slate-300" : "text-secondary/50"}`}>{msg.time}</p>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Bot className="w-4 h-4 text-purple-600" />
            </div>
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

      {/* Input */}
      <div className="pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Savol yozing..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="input-field flex-1 !rounded-xl"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="btn-primary !p-3 !rounded-xl disabled:opacity-40"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
