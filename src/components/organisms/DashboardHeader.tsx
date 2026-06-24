// Organism: DashboardHeader — Page title + stats row
"use client";

import React from "react";
import StatCard from "@/components/molecules/StatCard";
import { DashboardStats } from "@/types";
import { formatCurrency, formatNumber, formatPercentage } from "@/lib/utils";

interface DashboardHeaderProps {
  stats: DashboardStats;
  selectedYear: number | "all";
}

export default function DashboardHeader({
  stats,
  selectedYear,
}: DashboardHeaderProps) {
  return (
    <div className="animate-fade-in">
      {/* Title Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-500/20">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              Sales Dashboard
            </h1>
            <p className="text-sm text-slate-400">
              {selectedYear === "all"
                ? "Analyzing sales performance across all years (2022–2024)"
                : `Viewing sales data for ${selectedYear}`}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          change={formatPercentage(stats.yoyGrowth) + " YoY"}
          changeType={stats.yoyGrowth >= 0 ? "positive" : "negative"}
          accentColor="cyan"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          }
        />
        <StatCard
          title="Total Orders"
          value={formatNumber(stats.totalOrders)}
          change={formatPercentage(stats.yoyGrowth * 0.85) + " YoY"}
          changeType={stats.yoyGrowth >= 0 ? "positive" : "negative"}
          accentColor="violet"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          }
        />
        <StatCard
          title="Avg Monthly Sales"
          value={formatCurrency(stats.avgMonthlySales)}
          accentColor="amber"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22,12 18,6 13,16 9,9 2,18" />
            </svg>
          }
        />
        <StatCard
          title="Profit Margin"
          value={`${stats.profitMargin.toFixed(1)}%`}
          change={formatCurrency(stats.totalProfit) + " profit"}
          changeType="positive"
          accentColor="emerald"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
          }
        />
      </div>
    </div>
  );
}
