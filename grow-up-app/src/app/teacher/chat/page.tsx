"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MessageSquare, Send, User, Users } from "lucide-react";

const contacts = [
  { id: "p-1", name: "Akbar Karimov", role: "Ota-Ona", child: "Alijon Karimov (7-A)", online: true },
  { id: "p-2", name: "Dilnoza Rahimova", role: "Ota-Ona", child: "Madina Rahimova (7-B)", online: false },
  { id: "p-3", name: "Rustam Aliyev", role: "Ota-Ona", child: "Sardor Aliyev (8-A)", online: true },
];

interface Message { id: string; role: "user" | "other"; content: string; time: string; }

const initialMessages: Message[] = [
  { id: "1", role: "other", content: "Salom, ustozim! Alijonning matematikadan qanday o'qiyotgani haqida bilsam bo'ladimi?", time: "15:30" },
  { id: "2", role: "user", content: "Salom! Alijon juda yaxshi o'qiyapti. O'rtacha bahosi 4.5. Algebra bo'limida biroz qiynaladi.", time: "15:32" },
  { id: "3", role: "other", content: "Rahmat! Uyda qo'shimcha mashq qildiramiz.", time: "15:35" },
];

export default function TeacherChatPage() {
  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, {
      id: Date.now().toString(), role: "user", content: input,
      time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }),
    }]);
    setInput("");
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 h-[calc(100vh-8rem)] lg:h-[calc(100vh-6rem)]">
      {/* Contacts Sidebar */}
      <div className="hidden lg:flex flex-col w-72 bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-secondary flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-500" /> Kontaktlar
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {contacts.map((c) => (
            <button key={c.id} onClick={() => setSelectedContact(c)}
              className={`w-full text-left p-3.5 flex items-center gap-3 transition-colors ${
                selectedContact.id === c.id ? "bg-amber-50 border-l-4 border-l-primary" : "hover:bg-slate-50 border-l-4 border-l-transparent"
              }`}>
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-xs font-bold text-blue-600">
                  {c.name.charAt(0)}
                </div>
                {c.online && <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-secondary truncate">{c.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{c.child}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-sm font-bold text-blue-600">
              {selectedContact.name.charAt(0)}
            </div>
            {selectedContact.online && <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />}
          </div>
          <div>
            <h2 className="text-base font-bold text-secondary">{selectedContact.name}</h2>
            <p className={`text-xs font-medium ${selectedContact.online ? "text-emerald-500" : "text-slate-400"}`}>
              {selectedContact.online ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {messages.map((msg, i) => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                msg.role === "user" ? "bg-emerald-100" : "bg-blue-100"
              }`}>
                <User className={`w-4 h-4 ${msg.role === "user" ? "text-emerald-600" : "text-blue-600"}`} />
              </div>
              <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                msg.role === "user" ? "bg-emerald-500 text-white rounded-tr-sm" : "bg-white border border-slate-100 rounded-tl-sm"
              }`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
                <p className={`text-[10px] mt-1 ${msg.role === "user" ? "text-emerald-200" : "text-slate-300"}`}>{msg.time}</p>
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
      </div>
    </motion.div>
  );
}
