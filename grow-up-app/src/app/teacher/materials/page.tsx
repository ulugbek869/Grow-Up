"use client";

import { motion } from "framer-motion";
import { FolderOpen, Plus, FileText, Video, Image, File, Download, Trash2 } from "lucide-react";

const mockMaterials = [
  { id: "m-1", title: "Algebra — 7-sinf darsligi", type: "pdf" as const, size: "12.4 MB", subject: "Matematika", date: "2026-07-01" },
  { id: "m-2", title: "Fizika tajriba videosi", type: "video" as const, size: "45.2 MB", subject: "Fizika", date: "2026-06-28" },
  { id: "m-3", title: "Ingliz tili grammatika", type: "pdf" as const, size: "8.1 MB", subject: "Ingliz Tili", date: "2026-06-25" },
  { id: "m-4", title: "Kimyo jadvallar", type: "image" as const, size: "3.2 MB", subject: "Kimyo", date: "2026-06-20" },
  { id: "m-5", title: "Informatika slaydlar", type: "ppt" as const, size: "15.7 MB", subject: "Informatika", date: "2026-06-15" },
  { id: "m-6", title: "Biologiya test savollari", type: "pdf" as const, size: "2.1 MB", subject: "Biologiya", date: "2026-06-10" },
];

const typeConfig = {
  pdf: { icon: FileText, color: "#EF4444", bg: "bg-red-50" },
  video: { icon: Video, color: "#8B5CF6", bg: "bg-purple-50" },
  image: { icon: Image, color: "#22C55E", bg: "bg-emerald-50" },
  ppt: { icon: File, color: "#F59E0B", bg: "bg-amber-50" },
};

export default function MaterialsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary flex items-center gap-2">
            <FolderOpen className="w-7 h-7 text-primary" />
            O&apos;quv materiallari
          </h1>
          <p className="text-sm text-slate-500 mt-1">Darslik, video, slayd va boshqalar</p>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Yuklash
        </button>
      </div>

      <div className="space-y-3">
        {mockMaterials.map((mat, i) => {
          const cfg = typeConfig[mat.type];
          return (
            <motion.div key={mat.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 hover:shadow-md transition-all">
              <div className={`w-11 h-11 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                <cfg.icon className="w-5 h-5" style={{ color: cfg.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-secondary truncate">{mat.title}</h3>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400">
                  <span>{mat.subject}</span><span>•</span><span>{mat.size}</span><span>•</span><span>{mat.date}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors"><Download className="w-4 h-4" /></button>
                <button className="p-2 rounded-lg hover:bg-red-50 text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
