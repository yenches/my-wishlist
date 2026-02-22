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
  const titleGradient = isMargarita
    ? "bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300"
    : "bg-gradient-to-r from-violet-300 via-indigo-300 to-violet-300";

  const titleGlow = isMargarita
    ? "drop-shadow-[0_0_25px_rgba(236,72,153,0.6)]"
    : "drop-shadow-[0_0_25px_rgba(139,92,246,0.6)]";

  const badgeBorder = isMargarita
    ? "border-pink-500/30 bg-pink-500/10 text-pink-200 shadow-[0_0_15px_-3px_rgba(236,72,153,0.4)]"
    : "border-violet-500/30 bg-violet-500/10 text-violet-200 shadow-[0_0_15px_-3px_rgba(139,92,246,0.4)]";

  const selectStyles = isMargarita
    ? "bg-pink-950/20 border-pink-500/20 text-pink-100 focus:ring-pink-500/50 hover:border-pink-500/40"
    : "bg-violet-950/20 border-violet-500/20 text-violet-100 focus:ring-violet-500/50 hover:border-violet-500/40";

  return (
    <main className="min-h-screen p-6 md:p-12 relative overflow-hidden bg-transparent text-zinc-100 font-sans">
      <BackgroundEffects theme={theme} />

      {/* Navigation */}
      <div className="absolute top-6 left-6 z-50">
        <Link href="/" className="flex items-center gap-3 text-sm font-medium text-zinc-400 hover:text-white transition-all group">
            <div className={`p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 ${isMargarita ? 'bg-pink-500/10 border-pink-500/20 group-hover:bg-pink-500/20 group-hover:border-pink-500/40' : 'bg-violet-500/10 border-violet-500/20 group-hover:bg-violet-500/20 group-hover:border-violet-500/40'}`}>
                 <ArrowLeft size={16} />
            </div>
            <span className="hidden sm:inline opacity-70 group-hover:opacity-100 transition-opacity">Change Persona</span>
        </Link>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <header className="flex flex-col items-center mb-20 space-y-8 pt-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.25em] border backdrop-blur-xl flex items-center gap-2.5 ${badgeBorder}`}
          >
            {isMargarita ? <Sparkles size={14} className="animate-pulse" /> : <User size={14} />}
            {owner.charAt(0).toUpperCase() + owner.slice(1)}'s Wishlist
          </motion.div>

          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className={`text-7xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text ${titleGradient} ${titleGlow} select-none`}
            >
              WISHLIST
              <span className={`block text-4xl md:text-6xl mt-2 font-light tracking-[0.5em] text-white/80 ${isMargarita ? 'drop-shadow-[0_0_10px_rgba(236,72,153,0.4)]' : 'drop-shadow-[0_0_10px_rgba(139,92,246,0.4)]'}`}>
                2026
              </span>
            </motion.h1>

            {/* Decorative line */}
            <motion.div
               initial={{ width: 0, opacity: 0 }}
               animate={{ width: "100%", opacity: 1 }}
               transition={{ delay: 0.5, duration: 1 }}
               className={`h-[1px] w-full absolute -bottom-8 left-0 bg-gradient-to-r from-transparent ${isMargarita ? 'via-pink-500/50' : 'via-violet-500/50'} to-transparent`}
            />
          </div>

          {/* Sort */}
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="mt-12 relative z-20"
          >
            {mounted ? (
              <div className="relative group">
                <select
                  className={`appearance-none backdrop-blur-xl border rounded-xl pl-6 pr-12 py-3 text-sm font-medium focus:outline-none focus:ring-2 transition-all cursor-pointer shadow-lg ${selectStyles}`}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as any)}
                >
                  <option value="newest" className="bg-zinc-900 text-zinc-300">Сначала новые</option>
                  <option value="price_asc" className="bg-zinc-900 text-zinc-300">Сначала дешевые</option>
                  <option value="price_desc" className="bg-zinc-900 text-zinc-300">Сначала дорогие</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            ) : (
              <div className="bg-zinc-900/50 border border-white/5 h-12 w-[200px] rounded-xl animate-pulse" />
            )}
          </motion.div>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4">
             {Array.from({ length: 8 }).map((_, i) => (
               <SkeletonCard key={i} />
             ))}
          </div>
        ) : items.length === 0 ? (
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="flex flex-col items-center justify-center py-24 text-center space-y-6"
          >
            <div className={`p-8 rounded-full bg-white/5 border border-white/5 backdrop-blur-md ${isMargarita ? 'text-pink-400 shadow-[0_0_30px_-10px_rgba(236,72,153,0.3)]' : 'text-violet-400 shadow-[0_0_30px_-10px_rgba(139,92,246,0.3)]'}`}>
                <PackageOpen size={64} strokeWidth={1.5} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Список пока пуст</h3>
              <p className="text-zinc-400 max-w-md mx-auto">Похоже, {owner === 'margarita' ? 'Маргарита' : 'Вадим'} еще не добавил(а) желаний. Загляните позже!</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-32 px-4"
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
