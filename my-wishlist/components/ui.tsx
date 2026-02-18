"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ExternalLink, Trash2, Gift } from "lucide-react";

// Кнопка (важно: {...props} позволяет работать onClick)
export const Button = ({ className, variant = "primary", ...props }: any) => {
  const variants = {
    primary: "bg-violet-600 hover:bg-violet-500 text-white shadow-[0_10px_20px_-10px_rgba(139,92,246,0.5)]",
    secondary: "bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white",
    danger: "bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500/20",
  };
  return (
    <motion.button
      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
      className={cn("px-5 py-2.5 rounded-xl font-medium transition-all flex items-center justify-center gap-2 text-sm", variants[variant as keyof typeof variants], className)}
      {...props}
    />
  );
};

export const Input = ({ className, ...props }: any) => (
  <input
    className={cn("w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all", className)}
    {...props}
  />
);

// ЭКСПОРТ GIFTCARD (чтобы ошибка исчезла)
export const GiftCard = ({ item, onDelete, showActions = false }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
    className="group relative bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden flex flex-col transition-all hover:border-white/10"
  >
    {/* КОНТЕЙНЕР КАРТИНКИ (ФИКСИРОВАННЫЙ) */}
    <div className="relative h-48 w-full bg-zinc-800 overflow-hidden border-b border-white/5">
      {item.image ? (
        <img
          src={item.image}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-zinc-700"><Gift size={40} /></div>
      )}
      <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 text-white text-[10px] font-bold">
        {item.price || "Бесценно"}
      </div>
    </div>

    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-base font-bold text-white mb-3 truncate">{item.title}</h3>
      <div className="mt-auto flex gap-2">
        {item.link && (
          <a href={item.link} target="_blank" className="flex-1 bg-white/5 hover:bg-white/10 text-zinc-300 rounded-lg py-2 text-center text-[10px] font-bold uppercase transition-all">
            В магазин
          </a>
        )}
        {showActions && (
          <button onClick={() => onDelete(item.id)} className="px-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg border border-red-500/10 transition-colors">
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  </motion.div>
);