"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Download } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import type { Student } from "@/types";

const mockCertificates = [
  { id: "cert-1", title: "Matematika kursi tugatildi", description: "Algebra bo'limi 100% tugatildi", type: "course", issuedAt: "2026-06-15", color: "#EF4444" },
  { id: "cert-2", title: "Ingliz tili — B1 darajasi", description: "Grammar test muvaffaqiyatli topshirildi", type: "test", issuedAt: "2026-05-20", color: "#06B6D4" },
  { id: "cert-3", title: "Informatika olimpiadasi", description: "Maktab bosqichida 2-o'rin", type: "olympiad", issuedAt: "2026-04-10", color: "#0EA5E9" },
];

export default function CertificatesPage() {
  const user = useAuthStore((s) => s.user) as Student | null;
  if (!user) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
          <GraduationCap className="w-7 h-7 text-primary" />
          Sertifikatlar
        </h1>
        <p className="text-sm text-slate-500 mt-1">Erishgan yutuqlaringiz uchun sertifikatlar</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockCertificates.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="h-2" style={{ background: `linear-gradient(90deg, ${cert.color}, ${cert.color}88)` }} />
            <div className="p-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${cert.color}12` }}>
                <Award className="w-6 h-6" style={{ color: cert.color }} />
              </div>
              <h3 className="text-base font-bold text-secondary">{cert.title}</h3>
              <p className="text-sm text-slate-400 mt-1">{cert.description}</p>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-400">{cert.issuedAt}</span>
                <button className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors">
                  <Download className="w-4 h-4" />
                  PDF
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
