"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { GiftCard } from "@/components/GiftCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { WishlistItem } from "@/lib/types";
import { ArrowLeft, Sparkles, User, PackageOpen } from "lucide-react";
import { BackgroundEffects } from "@/components/BackgroundEffects";

export default function WishlistPage() {
  const params = useParams();
  const owner = (params.owner as string) || "vadim";

  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [sortOrder, setSortOrder] = useState<"newest" | "price_asc" | "price_desc">("newest");

  const isMargarita = owner.toLowerCase() === "margarita";
  const theme = isMargarita ? "margarita" : "vadim";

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
    return 0; // newest is default sort from API (createdAt desc)
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  // Styles based on persona
  const gradientText = isMargarita
    ? "bg-gradient-to-b from-pink-100 to-pink-500/80"
    : "bg-gradient-to-b from-violet-100 to-violet-500/80";

  const badgeBorder = isMargarita
    ? "border-pink-500/20 bg-pink-500/10 text-pink-300 shadow-[0_0_15px_-3px_rgba(236,72,153,0.3)]"
    : "border-violet-500/20 bg-violet-500/10 text-violet-300 shadow-[0_0_15px_-3px_rgba(139,92,246,0.3)]";

  const selectStyles = isMargarita
    ? "focus:ring-pink-500/50 hover:border-pink-500/30"
    : "focus:ring-violet-500/50 hover:border-violet-500/30";

  return (
    <main className="min-h-screen p-6 md:p-12 relative overflow-hidden bg-transparent text-zinc-100 font-sans">
      <BackgroundEffects theme={theme} />

      {/* Navigation */}
      <div className="absolute top-6 left-6 z-50">
        <Link href="/" className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors group">
            <div className="p-2 rounded-full bg-white/5 border border-white/5 group-hover:bg-white/10 transition-colors">
                 <ArrowLeft size={16} />
            </div>
            <span className="hidden sm:inline">Change Persona</span>
        </Link>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <header className="flex flex-col items-center mb-16 space-y-6 pt-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.2em] border backdrop-blur-md flex items-center gap-2 ${badgeBorder}`}
          >
            {isMargarita ? <Sparkles size={14} /> : <User size={14} />}
            {owner.charAt(0).toUpperCase() + owner.slice(1)}'s Wishlist
          </motion.div>

          <motion.h1
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.1 }}
             className={`text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent text-center drop-shadow-sm ${gradientText}`}
          >
            wishlist 2026
          </motion.h1>

          {/* Sort */}
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="mt-8 h-10"
          >
            {mounted ? (
              <select
                className={`bg-zinc-900/40 backdrop-blur-xl border border-white/10 text-zinc-300 text-sm rounded-xl px-5 py-2.5 focus:outline-none focus:ring-2 transition-all cursor-pointer ${selectStyles}`}
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
              >
                <option value="newest">Сначала новые</option>
                <option value="price_asc">Сначала дешевые</option>
                <option value="price_desc">Сначала дорогие</option>
              </select>
            ) : (
              <div className="bg-zinc-900/50 border border-white/10 h-10 w-[160px] rounded-xl animate-pulse" />
            )}
          </motion.div>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
             {Array.from({ length: 8 }).map((_, i) => (
               <SkeletonCard key={i} />
             ))}
          </div>
        ) : items.length === 0 ? (
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="flex flex-col items-center justify-center py-20 text-center space-y-4"
          >
            <div className={`p-6 rounded-full bg-white/5 border border-white/5 ${isMargarita ? 'text-pink-500/50' : 'text-violet-500/50'}`}>
                <PackageOpen size={48} />
            </div>
            <h3 className="text-xl font-bold text-zinc-300">Список пока пуст</h3>
            <p className="text-zinc-500 max-w-md">Похоже, {owner === 'margarita' ? 'Маргарита' : 'Вадим'} еще не добавил(а) желаний. Загляните позже!</p>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-32"
          >
            {sortedItems.map((item) => (
              <GiftCard key={item.id} item={item} theme={theme} />
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
}
