"use client";

import { useEffect, useState } from "react";

export function BackgroundEffects() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Aurora Background */}
      <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-background">
        {/* Shimmering Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 animate-gradient-xy bg-[length:400%_400%]" />

        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-500/40 rounded-full blur-[100px] animate-blob mix-blend-screen opacity-70" />
        <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-indigo-500/40 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-screen opacity-70" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] bg-blue-500/40 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-screen opacity-70" />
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
