"use client";

import { useEffect, useState } from "react";
import { GiftCard } from "@/components/GiftCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { WishlistItem } from "@/lib/types";

export default function PublicPage() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Мы добавляем { cache: "no-store" }, чтобы Next.js каждый раз запрашивал свежий список
    fetch("/api/gifts", { cache: "no-store" }) 
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => console.error("Ошибка:", err));
  }, []);

  return (
    <main className="min-h-screen p-6 md:p-12 relative overflow-hidden bg-background text-zinc-100">
      {/* Фоновый свет */}
      <div className="fixed top-[-20%] left-[50%] -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <header className="text-center mb-16 space-y-4">
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs uppercase tracking-[0.2em]">
            Wishlist 2026
          </span>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            Мои Желания
          </h1>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
             {Array.from({ length: 6 }).map((_, i) => (
               <SkeletonCard key={i} />
             ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center text-zinc-500 mt-20">Список пока пуст...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <GiftCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
