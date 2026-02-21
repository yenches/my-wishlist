"use client";

import Link from "next/link";
import { Sparkles, User, Gift, ArrowRight } from "lucide-react";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center p-6 text-zinc-100 font-sans relative overflow-hidden">
       <BackgroundEffects theme="neutral" />

      <div className="relative z-10 flex flex-col items-center gap-16 w-full max-w-5xl mt-12 md:mt-24">
        {/* HERO */}
        <div className="text-center space-y-6 max-w-3xl">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5 }}
             className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs uppercase tracking-[0.2em]"
           >
            <Gift size={12} />
            Wishlist 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter leading-tight"
          >
            <span className="bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
              Make Wishes
            </span>
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-white bg-clip-text text-transparent">
              Come True.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 max-w-xl mx-auto"
          >
             Выберите персону, чтобы посмотреть список желаний и забронировать подарок.
          </motion.p>
        </div>

        {/* OWNER SELECTION */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5, delay: 0.3 }}
           className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
        >
          <Link
            href="/vadim"
            className="group relative flex flex-col items-center justify-center p-12 bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl hover:border-violet-500/30 hover:bg-violet-900/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-500/10 overflow-hidden"
          >
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-violet-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

            <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-900 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-white/5 relative z-10 shadow-lg shadow-black/20">
                <User size={40} className="text-zinc-400 group-hover:text-violet-300 transition-colors" />
            </div>
            <h2 className="text-3xl font-bold mb-2 relative z-10 group-hover:text-violet-200 transition-colors">Вадим</h2>
            <div className="flex items-center gap-2 text-zinc-500 text-sm group-hover:text-violet-400/70 transition-colors">
                <span>Перейти к списку</span> <ArrowRight size={14} />
            </div>
          </Link>

          <Link
            href="/margarita"
            className="group relative flex flex-col items-center justify-center p-12 bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl hover:border-pink-500/30 hover:bg-pink-900/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-pink-500/10 overflow-hidden"
          >
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-pink-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

             <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-tr from-pink-500/10 to-pink-900/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-pink-500/10 relative z-10 shadow-lg shadow-black/20">
                <Sparkles size={40} className="text-pink-400/70 group-hover:text-pink-300 transition-colors" />
            </div>
            <h2 className="text-3xl font-bold mb-2 text-zinc-100 group-hover:text-pink-200 relative z-10 transition-colors">Маргарита</h2>
            <div className="flex items-center gap-2 text-zinc-500 text-sm group-hover:text-pink-400/70 transition-colors">
                <span>Перейти к списку</span> <ArrowRight size={14} />
            </div>
          </Link>
        </motion.div>

        {/* HOW IT WORKS */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.4 }}
           className="w-full max-w-4xl pt-12 pb-24"
        >
            <div className="text-center mb-12">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-2">Как это работает</h3>
                <h2 className="text-3xl font-bold">Просто и удобно</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { step: "01", title: "Выберите подарок", desc: "Просмотрите список желаний и найдите то, что хотите подарить." },
                    { step: "02", title: "Забронируйте", desc: "Нажмите кнопку, чтобы другие знали, что этот подарок уже занят." },
                    { step: "03", title: "Подарите", desc: "Используйте ссылки для покупки или купите в удобном магазине." }
                ].map((item, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 p-8 rounded-2xl relative overflow-hidden group hover:bg-white/10 transition-colors">
                        <div className="text-6xl font-black text-white/5 absolute -top-4 -right-4 select-none group-hover:text-white/10 transition-colors">
                            {item.step}
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-white relative z-10">{item.title}</h4>
                        <p className="text-zinc-400 text-sm leading-relaxed relative z-10">{item.desc}</p>
                    </div>
                ))}
            </div>
        </motion.div>
      </div>
    </div>
  );
}
