"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { GiftCard } from "@/components/GiftCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { WishlistItem } from "@/lib/types";
import { ArrowLeft, Sparkles, User } from "lucide-react";

export default function WishlistPage() {
  const params = useParams();
  const owner = (params.owner as string) || "vadim";

  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [sortOrder, setSortOrder] = useState<"newest" | "price_asc" | "price_desc">("newest");

  const isMargarita = owner.toLowerCase() === "margarita";

  useEffect(() => {
    setMounted(true);
    fetch(`/api/gifts?owner=${owner}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => console.error("Ошибка:", err));
  }, [owner]);

  const sortedItems = [...items].sort((a, b) => {
    if (sortOrder === "price_asc") return a.price - b.price;
    if (sortOrder === "price_desc") return b.price - a.price;
    return 0;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  // Styles based on persona
  const gradientText = isMargarita
    ? "bg-gradient-to-b from-pink-100 to-pink-500/80"
    : "bg-gradient-to-b from-white to-zinc-500";
  const badgeBorder = isMargarita ? "border-pink-500/20 bg-pink-500/10 text-pink-300" : "bg-white/5 border-white/10 text-zinc-400";

  return (
    <main className="min-h-screen p-6 md:p-12 relative overflow-hidden bg-transparent text-zinc-100 font-sans">

      {/* Navigation */}
      <div className="absolute top-6 left-6 z-50">
        <Link href="/" className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors">
            <ArrowLeft size={16} /> Change Persona
        </Link>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <header className="flex flex-col items-center mb-12 space-y-4">
          <span className={`px-3 py-1 rounded-full text-xs uppercase tracking-[0.2em] border ${badgeBorder} flex items-center gap-2`}>
            {isMargarita ? <Sparkles size={12} /> : <User size={12} />}
            {owner.charAt(0).toUpperCase() + owner.slice(1)}'s Wishlist
          </span>
          <h1 className={`text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent ${gradientText}`}>
            wishlist 2026
          </h1>

          {/* Sort */}
          <div className="mt-8 h-10">
            {mounted ? (
              <select
                className={`bg-zinc-900/50 border border-white/10 text-zinc-300 text-sm rounded-lg px-4 py-2 focus:outline-none focus:ring-2 ${isMargarita ? 'focus:ring-pink-500/50' : 'focus:ring-primary/50'}`}
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
              >
                <option value="newest">Сначала новые</option>
                <option value="price_asc">Сначала дешевые</option>
                <option value="price_desc">Сначала дорогие</option>
              </select>
            ) : (
              <div className="bg-zinc-900/50 border border-white/10 h-9 w-[150px] rounded-lg animate-pulse" />
            )}
          </div>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
             {Array.from({ length: 6 }).map((_, i) => (
               <SkeletonCard key={i} />
             ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center text-zinc-500 mt-20">
            Список {owner === 'margarita' ? 'Маргариты' : 'Вадима'} пока пуст...
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-32"
          >
            {sortedItems.map((item) => (
              <GiftCard key={item.id} item={item} />
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
}
