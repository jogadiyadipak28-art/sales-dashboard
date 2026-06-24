// Molecule: StatCard — Icon + value + label metric card
"use client";

import React from "react";
import Card from "@/components/atoms/Card";
import Badge from "@/components/atoms/Badge";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
  accentColor?: string;
}

export default function StatCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon,
  accentColor = "cyan",
}: StatCardProps) {
  const badgeVariant =
    changeType === "positive"
      ? "success"
      : changeType === "negative"
      ? "danger"
      : "neutral";

  return (
    <Card hover className="relative overflow-hidden group">
      {/* Gradient accent line */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r opacity-60 group-hover:opacity-100 transition-opacity",
          accentColor === "cyan" && "from-cyan-500 to-blue-500",
          accentColor === "violet" && "from-violet-500 to-purple-500",
          accentColor === "amber" && "from-amber-500 to-orange-500",
          accentColor === "emerald" && "from-emerald-500 to-teal-500"
        )}
      />

      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            {title}
          </span>
          <span className="text-2xl font-bold text-white">{value}</span>
          {change && (
            <Badge variant={badgeVariant}>
              {change}
            </Badge>
          )}
        </div>
        <div
          className={cn(
            "p-3 rounded-xl bg-gradient-to-br",
            accentColor === "cyan" && "from-cyan-500/20 to-blue-500/20 text-cyan-400",
            accentColor === "violet" && "from-violet-500/20 to-purple-500/20 text-violet-400",
            accentColor === "amber" && "from-amber-500/20 to-orange-500/20 text-amber-400",
            accentColor === "emerald" && "from-emerald-500/20 to-teal-500/20 text-emerald-400"
          )}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}
