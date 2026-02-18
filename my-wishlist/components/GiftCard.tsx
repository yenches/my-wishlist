"use client";

import { motion } from "framer-motion";
import { Trash2, Gift, Edit } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { WishlistItem } from "@/lib/types";

interface GiftCardProps {
  item: WishlistItem;
  onDelete?: (id: number) => void;
  onEdit?: (item: WishlistItem) => void;
  showActions?: boolean;
}

export const GiftCard = ({ item, onDelete, onEdit, showActions = false }: GiftCardProps) => {
  const [imageError, setImageError] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="group relative bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden flex flex-col transition-all hover:border-white/10"
    >
      {/* КОНТЕЙНЕР КАРТИНКИ (ФИКСИРОВАННЫЙ) */}
      <div className="relative h-48 w-full bg-zinc-800 overflow-hidden border-b border-white/5">
        {!imageError && item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setImageError(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-700"><Gift size={40} /></div>
        )}
        <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 text-white text-[10px] font-bold">
          {item.price ? formatPrice(item.price) : "Бесценно"}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base font-bold text-white mb-3 truncate" title={item.title}>{item.title}</h3>
        <div className="mt-auto flex gap-2">
          {item.link && (
            <a href={item.link} target="_blank" className="flex-1 bg-white/5 hover:bg-white/10 text-zinc-300 rounded-lg py-2 text-center text-[10px] font-bold uppercase transition-all">
              В магазин
            </a>
          )}
          {showActions && (
            <div className="flex gap-2">
              {onEdit && (
                 <button onClick={() => onEdit(item)} className="px-3 bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 rounded-lg border border-blue-500/10 transition-colors">
                  <Edit size={14} />
                </button>
              )}
              {onDelete && (
                <button onClick={() => onDelete(item.id)} className="px-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg border border-red-500/10 transition-colors">
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
