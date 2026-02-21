import Link from "next/link";
import { Sparkles, User } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-zinc-100 font-sans relative overflow-hidden">

      <div className="relative z-10 flex flex-col items-center gap-12 w-full max-w-4xl">
        <div className="text-center space-y-4">
           <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs uppercase tracking-[0.2em]">
            Select Wishlist
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            Choose Persona
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <Link
            href="/vadim"
            className="group relative flex flex-col items-center justify-center p-12 bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl hover:border-white/20 hover:bg-zinc-800/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

            <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-900 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-white/5 relative z-10">
                <User size={40} className="text-zinc-400" />
            </div>
            <h2 className="text-3xl font-bold mb-2 relative z-10">Vadim</h2>
            <p className="text-zinc-500 text-sm tracking-widest uppercase relative z-10">The Tech Enthusiast</p>
          </Link>

          <Link
            href="/margarita"
            className="group relative flex flex-col items-center justify-center p-12 bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl hover:border-pink-500/30 hover:bg-pink-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-pink-500/10"
          >
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-pink-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

             <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-tr from-pink-500/20 to-pink-900/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-pink-500/20 relative z-10">
                <Sparkles size={40} className="text-pink-400" />
            </div>
            <h2 className="text-3xl font-bold mb-2 text-pink-100 relative z-10">Margarita</h2>
            <p className="text-pink-300/60 text-sm tracking-widest uppercase relative z-10">The Dreamer</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
