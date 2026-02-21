import { cn } from "@/lib/utils";

export const SkeletonCard = () => {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl bg-zinc-900/40 border border-white/5 animate-pulse">
      {/* Image Area */}
      <div className="relative aspect-[4/5] w-full bg-zinc-800/50">
         {/* Price Tag Placeholder */}
         <div className="absolute top-3 right-3 w-20 h-7 bg-zinc-700/50 rounded-full" />
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col gap-3">
        <div className="h-6 w-11/12 bg-zinc-800 rounded-lg" />
        <div className="h-6 w-2/3 bg-zinc-800/60 rounded-lg" />
      </div>
    </div>
  );
};
