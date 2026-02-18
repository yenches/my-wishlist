"use client";

import { motion } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import Image from "next/image";
import { WishlistItem } from "@/lib/types";
import { useState } from "react";

interface GiftDetailsModalProps {
  item: WishlistItem;
  onClose: () => void;
}

export const GiftDetailsModal = ({ item, onClose }: GiftDetailsModalProps) => {
  const [imageError, setImageError] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-[#0c0c0e] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white/70 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        {/* Image Section */}
        <div className="relative w-full md:w-1/2 h-64 md:h-auto bg-zinc-800 shrink-0">
           {!imageError && item.image ? (
             <Image
               src={item.image}
               alt={item.title}
               fill
               className="object-cover"
               onError={() => setImageError(true)}
             />
           ) : (
             <div className="w-full h-full flex items-center justify-center text-zinc-600">No Image</div>
           )}
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 md:p-8 flex flex-col overflow-y-auto">
          <h2 className="text-2xl font-bold text-white mb-2">{item.title}</h2>
          <p className="text-violet-400 font-bold text-xl mb-6">{formatPrice(item.price)}</p>

          <div className="prose prose-invert prose-sm mb-8 text-zinc-300">
            {item.description ? (
              <p className="whitespace-pre-wrap">{item.description}</p>
            ) : (
              <p className="italic text-zinc-500">Описание отсутствует</p>
            )}
          </div>

          <div className="mt-auto space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Где купить</h3>
            <div className="grid grid-cols-1 gap-2">
              {item.links && item.links.length > 0 ? (
                item.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-zinc-200 transition-colors group"
                  >
                    <span className="font-medium">{link.title || "Магазин"}</span>
                    <ExternalLink size={16} className="text-zinc-500 group-hover:text-white transition-colors" />
                  </a>
                ))
              ) : (
                <div className="text-sm text-zinc-500">Ссылки отсутствуют</div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
