"use client";

import { useEffect, useState } from "react";

interface BackgroundEffectsProps {
  theme?: "vadim" | "margarita" | "neutral";
}

export function BackgroundEffects({ theme = "neutral" }: BackgroundEffectsProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Define colors based on theme
  const colors = {
    vadim: {
      gradient: "from-violet-900/30 via-purple-900/30 to-indigo-900/30",
      blob1: "bg-violet-600/30",
      blob2: "bg-purple-700/30",
      blob3: "bg-indigo-800/30"
    },
    margarita: {
      gradient: "from-pink-500/20 via-fuchsia-500/20 to-purple-500/20",
      blob1: "bg-pink-500/30",
      blob2: "bg-fuchsia-500/30",
      blob3: "bg-purple-500/30"
    },
    neutral: {
      gradient: "from-indigo-500/20 via-purple-500/20 to-pink-500/20",
      blob1: "bg-purple-500/40",
      blob2: "bg-indigo-500/40",
      blob3: "bg-blue-500/40"
    }
  };

  const currentTheme = colors[theme] || colors.neutral;

  return (
    <>
      {/* Aurora Background */}
      <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-background transition-colors duration-1000">
        {/* Shimmering Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${currentTheme.gradient} animate-gradient-xy bg-[length:400%_400%] transition-all duration-1000`} />

        <div className={`absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] ${currentTheme.blob1} rounded-full blur-[100px] animate-blob mix-blend-screen opacity-70 transition-colors duration-1000`} />
        <div className={`absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] ${currentTheme.blob2} rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-screen opacity-70 transition-colors duration-1000`} />
        <div className={`absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] ${currentTheme.blob3} rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-screen opacity-70 transition-colors duration-1000`} />
      </div>

      {/* Noise Texture */}
      <div
        className="fixed inset-0 -z-40 opacity-[0.05] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Progressive Blur (Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none z-50" />
    </>
  );
}
