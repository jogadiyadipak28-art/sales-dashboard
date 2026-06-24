// Atom: Card — Glass container card
"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({
  children,
  className,
  hover = false,
  padding = "md",
}: CardProps) {
  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={cn(
        "bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl",
        "transition-all duration-300",
        hover && "hover:bg-white/[0.08] hover:border-white/20 hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-500/5",
        paddings[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
