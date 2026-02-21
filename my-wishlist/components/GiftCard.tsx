"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Gift, Edit, ExternalLink, Lock } from "lucide-react";
import Image from "next/image";
import { useState, useRef } from "react";
import { WishlistItem } from "@/lib/types";
import { GiftDetailsModal } from "./GiftDetailsModal";

interface GiftCardProps {
  item: WishlistItem;
  onDelete?: (id: number) => void;
  onEdit?: (item: WishlistItem) => void;
  showActions?: boolean;
  theme?: "vadim" | "margarita";
}

export const GiftCard = ({ item, onDelete, onEdit, showActions = false, theme }: GiftCardProps) => {
  const [imageError, setImageError] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const themeStyles = {
    vadim: {
        border: "hover:border-violet-500/50",
        shadow: "hover:shadow-violet-500/20",
        glow: "rgba(139,92,246,0.15)",
    },
    margarita: {
        border: "hover:border-pink-500/50",
        shadow: "hover:shadow-pink-500/20",
        glow: "rgba(236,72,153,0.15)",
    },
    default: {
        border: "hover:border-white/20",
        shadow: "hover:shadow-white/5",
        glow: "rgba(255,255,255,0.06)",
    }
  };

  const currentTheme = theme ? themeStyles[theme] : themeStyles.default;

  return (
    <>
      <motion.div
        layout
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 }
        }}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`group relative bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 ${currentTheme.border} hover:shadow-2xl ${currentTheme.shadow} hover:-translate-y-2`}
        onClick={() => !showActions && setIsDetailsOpen(true)}
      >
        {/* Spotlight Effect */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-10"
          style={{
            background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${currentTheme.glow}, transparent 40%)`,
          }}
        />

        {/* IMAGE CONTAINER - Aspect Square */}
        <div className={`relative aspect-square w-full bg-zinc-800 overflow-hidden border-b border-white/5 ${!showActions ? "cursor-pointer" : ""}`}>
          {!imageError && item.image ? (
            <Image
              src={item.image}
              alt={item.title}
              fill
              className={`object-cover transition-transform duration-700 group-hover:scale-105 ${item.isReserved ? 'grayscale' : ''}`}
              onError={() => setImageError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-700"><Gift size={40} /></div>
          )}

          {/* Price Badge */}
          <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 text-white text-xs font-bold z-20">
            {item.price ? formatPrice(item.price) : "Бесценно"}
          </div>

          {/* Reserved Badge */}
          {item.isReserved && (
             <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex items-center justify-center">
                <div className="px-4 py-2 bg-black/80 backdrop-blur-md rounded-xl border border-white/10 text-white text-sm font-bold uppercase tracking-widest flex items-center gap-2 shadow-xl transform rotate-[-5deg]">
                    <Lock size={14} /> Reserved
                </div>
             </div>
          )}
        </div>

        <div className="p-5 flex flex-col flex-grow relative z-20">
          <h3 className={`text-lg font-bold mb-3 truncate leading-tight transition-colors ${item.isReserved ? 'text-zinc-400' : 'text-white'}`} title={item.title}>
            {item.title}
          </h3>

          <div className="mt-auto flex gap-2">
            {!showActions ? (
              <button
                onClick={(e) => { e.stopPropagation(); setIsDetailsOpen(true); }}
                className="flex-1 bg-white/5 hover:bg-white/10 text-zinc-300 rounded-lg py-2.5 text-center text-xs font-bold uppercase tracking-wider transition-all border border-white/5 hover:border-white/10"
              >
                Подробнее
              </button>
            ) : (
              <div className="flex gap-2 w-full justify-end">
                 {item.links && item.links.length > 0 && (
                   <a
                     href={item.links[0].url}
                     target="_blank"
                     onClick={(e) => e.stopPropagation()}
                     className="p-2 bg-white/5 hover:bg-white/10 text-zinc-400 rounded-lg border border-white/5 flex items-center justify-center transition-colors"
                     title={item.links[0].title}
                   >
                      <ExternalLink size={16} />
                   </a>
                 )}
                {onEdit && (
                   <button onClick={(e) => { e.stopPropagation(); onEdit(item); }} className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 rounded-lg border border-blue-500/10 transition-colors">
                    <Edit size={16} />
                  </button>
                )}
                {onDelete && (
                  <button onClick={(e) => { e.stopPropagation(); onDelete(item.id); }} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg border border-red-500/10 transition-colors">
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isDetailsOpen && (
          <GiftDetailsModal item={item} onClose={() => setIsDetailsOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
};
