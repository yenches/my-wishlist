"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GiftCard } from "@/components/GiftCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { WishlistItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PackageOpen, Sparkles, ArrowUpDown, ArrowDown, ArrowUp } from "lucide-react";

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
    return 0; // Maintain API order (Newest)
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  return (
    <main className="min-h-screen relative text-zinc-100 font-sans selection:bg-violet-500/30 pb-32">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">

        {/* Header Section */}
        <header className="flex flex-col items-center text-center mb-16 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-md shadow-lg"
          >
            <Sparkles size={12} className="text-violet-400" />
            My Wishlist
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-600 drop-shadow-2xl">
              WISHLIST
            </h1>
            <span className="absolute -bottom-4 right-0 md:right-4 text-4xl md:text-5xl font-light text-zinc-500 tracking-widest bg-clip-text text-transparent bg-gradient-to-br from-zinc-400 to-zinc-700">
              2026
            </span>
          </motion.div>

          {/* Sorting Pills */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            <div className="p-1 bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-full flex items-center gap-1 shadow-xl">
              <button
                onClick={() => setSortOrder("newest")}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2",
                  sortOrder === "newest"
                    ? "bg-white text-black shadow-lg"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                )}
              >
                Newest
              </button>
              <button
                onClick={() => setSortOrder("price_asc")}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2",
                  sortOrder === "price_asc"
                    ? "bg-white text-black shadow-lg"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                )}
              >
                Price <ArrowUp size={12} />
              </button>
              <button
                onClick={() => setSortOrder("price_desc")}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2",
                  sortOrder === "price_desc"
                    ? "bg-white text-black shadow-lg"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                )}
              >
                Price <ArrowDown size={12} />
              </button>
            </div>
          </motion.div>
        </header>

        {/* Content Grid */}
        <div className="min-h-[400px]">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
               {Array.from({ length: 8 }).map((_, i) => (
                 <SkeletonCard key={i} />
               ))}
            </div>
          ) : items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-zinc-500"
            >
              <div className="p-6 bg-white/5 rounded-full mb-4">
                 <PackageOpen size={48} strokeWidth={1} className="opacity-50" />
              </div>
              <p className="text-xl font-light tracking-wide">The wishlist is currently empty.</p>
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {sortedItems.map((item) => (
                  <GiftCard key={item.id} item={item} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}
