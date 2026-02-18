"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "danger";
}

export const Button = ({ className, variant = "primary", ...props }: ButtonProps) => {
  const variants = {
    primary: "bg-violet-600 hover:bg-violet-500 text-white shadow-[0_10px_20px_-10px_rgba(139,92,246,0.5)]",
    secondary: "bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white",
    danger: "bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500/20",
  };
  return (
    <motion.button
      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
      className={cn("px-5 py-2.5 rounded-xl font-medium transition-all flex items-center justify-center gap-2 text-sm", variants[variant], className)}
      {...props}
    />
  );
};
