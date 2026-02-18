"use client";

import { useEffect, useState } from "react";
import { GiftCard } from "@/components/GiftCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { WishlistItem } from "@/lib/types";

export default function PublicPage() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState<"newest" | "price_asc" | "price_desc">("newest");

  useEffect(() => {
    fetch("/api/gifts", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => console.error("Ошибка:", err));
  }, []);

  const sortedItems = [...items].sort((a, b) => {
    if (sortOrder === "price_asc") return a.price - b.price;
    if (sortOrder === "price_desc") return b.price - a.price;
    return 0; // "newest" is default from API (by id/createdAt)
  });

  return (
    <main className="min-h-screen p-6 md:p-12 relative overflow-hidden bg-background text-zinc-100 font-sans">
      {/* Фоновый свет */}
      <div className="fixed top-[-20%] left-[50%] -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <header className="flex flex-col items-center mb-12 space-y-4">
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs uppercase tracking-[0.2em]">
            My Wishlist
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            wishlist 2026
          </h1>

          {/* Сортировка */}
          <div className="mt-8">
            <select
              className="bg-zinc-900/50 border border-white/10 text-zinc-300 text-sm rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
            >
              <option value="newest">Сначала новые</option>
              <option value="price_asc">Сначала дешевые</option>
              <option value="price_desc">Сначала дорогие</option>
            </select>
          </div>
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
            {sortedItems.map((item) => (
              <GiftCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
