import { cn } from "@/lib/utils";

export const SkeletonCard = () => {
  return (
    <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden flex flex-col h-[320px] animate-pulse">
      <div className="h-48 w-full bg-zinc-800" />
      <div className="p-4 flex flex-col flex-grow space-y-3">
        <div className="h-6 w-3/4 bg-zinc-800 rounded" />
        <div className="mt-auto flex gap-2">
          <div className="h-8 w-full bg-zinc-800 rounded" />
        </div>
      </div>
    </div>
  );
};
