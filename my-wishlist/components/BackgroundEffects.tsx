"use client";

import { useEffect, useState } from "react";

export function BackgroundEffects() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-[#09090b]">
      {/* Deep Atmospheric Glows */}
      <div
        className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] rounded-full bg-violet-900/10 blur-[120px]"
        style={{ animation: 'pulse 8s ease-in-out infinite alternate' }}
      />
      <div
        className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] rounded-full bg-indigo-900/10 blur-[120px]"
        style={{ animation: 'pulse 10s ease-in-out infinite alternate-reverse' }}
      />

      {/* Central subtle highlight */}
      <div className="absolute top-[30%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-fuchsia-900/05 blur-[100px]" />

      {/* Noise Texture for Grain */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Bottom fade for content scroll readability */}
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#09090b] to-transparent pointer-events-none" />
    </div>
  );
}
