"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Gift, Edit, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useState, useRef } from "react";
import { WishlistItem } from "@/lib/types";
import { GiftDetailsModal } from "./GiftDetailsModal";
import { cn } from "@/lib/utils";

interface GiftCardProps {
  item: WishlistItem;
  onDelete?: (id: number) => void;
  onEdit?: (item: WishlistItem) => void;
  showActions?: boolean;
}

export const GiftCard = ({ item, onDelete, onEdit, showActions = false }: GiftCardProps) => {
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

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -4, scale: 1.02 }}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-black/50 hover:border-white/10 hover:bg-zinc-900/60",
          !showActions && "cursor-pointer"
        )}
        onClick={() => !showActions && setIsDetailsOpen(true)}
      >
        {/* Spotlight Effect */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-10 rounded-3xl"
          style={{
            background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.06), transparent 40%)`,
          }}
        />

        {/* IMAGE CONTAINER - Aspect 4:5 for modern feel */}
        <div className="relative aspect-[4/5] w-full bg-zinc-800/50 overflow-hidden border-b border-white/5">
          {!imageError && item.image ? (
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              onError={() => setImageError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-700">
              <Gift size={40} strokeWidth={1.5} />
            </div>
          )}

          {/* Price Tag - Top Right Glassmorphism Pill */}
          <div className="absolute top-3 right-3 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-white text-xs font-bold tracking-wide z-20 shadow-lg group-hover:bg-black/60 transition-colors">
            {item.price > 0 ? formatPrice(item.price) : "Бесценно"}
          </div>
        </div>

        <div className="flex flex-col flex-grow p-5 relative z-20">
          <h3
            className="text-lg font-bold text-zinc-100 mb-1 leading-tight line-clamp-2 group-hover:text-white transition-colors"
            title={item.title}
          >
            {item.title}
          </h3>

          {/* Admin Actions Row */}
          {showActions && (
            <div className="mt-auto pt-4 flex gap-2">
               {item.links && item.links.length > 0 && (
                 <a
                   href={item.links[0].url}
                   target="_blank"
                   onClick={(e) => e.stopPropagation()}
                   className="flex-1 p-2 bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white rounded-lg border border-white/5 flex items-center justify-center transition-all"
                   title="Перейти в магазин"
                 >
                    <ExternalLink size={16} />
                 </a>
               )}
              {onEdit && (
                 <button
                    onClick={(e) => { e.stopPropagation(); onEdit(item); }}
                    className="flex-1 p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 hover:text-blue-400 rounded-lg border border-blue-500/10 hover:border-blue-500/20 flex items-center justify-center transition-all"
                    title="Редактировать"
                 >
                  <Edit size={16} />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
                  className="flex-1 p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 hover:text-red-400 rounded-lg border border-red-500/10 hover:border-red-500/20 flex items-center justify-center transition-all"
                  title="Удалить"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          )}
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
