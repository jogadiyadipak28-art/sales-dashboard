// Template: DashboardTemplate — Grid layout composing organisms
"use client";

import React, { useState, useEffect, useCallback } from "react";
import DashboardHeader from "@/components/organisms/DashboardHeader";
import FilterBar from "@/components/organisms/FilterBar";
import SalesChart from "@/components/organisms/SalesChart";
import SalesTable from "@/components/organisms/SalesTable";
import { SalesRecord, ChartType, DashboardStats, YearlyData, SalesApiResponse } from "@/types";
import { calculateYoYGrowth } from "@/lib/utils";

export default function DashboardTemplate() {
  const [allData, setAllData] = useState<YearlyData[]>([]);
  const [filteredData, setFilteredData] = useState<SalesRecord[]>([]);
  const [selectedYear, setSelectedYear] = useState<string>("2024");
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data from API
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (selectedYear !== "all") {
        params.set("year", selectedYear);
      }
      if (threshold !== null) {
        params.set("threshold", threshold.toString());
      }

      const res = await fetch(`/api/sales?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch sales data");

      const json: SalesApiResponse = await res.json();
      setAllData(json.data);

      // For display, use the selected year's data or all
      if (selectedYear === "all") {
        // Show 2024 data in chart/table, but pass all for comparison
        const latestYear = json.data.find((d) => d.year === 2024);
        setFilteredData(latestYear?.data || []);
      } else {
        const yearData = json.data.find(
          (d) => d.year === parseInt(selectedYear)
        );
        setFilteredData(yearData?.data || []);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [selectedYear, threshold]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Calculate stats
  const calculateStats = (): DashboardStats => {
    const currentYearNum = selectedYear === "all" ? 2024 : parseInt(selectedYear);
    const currentYearData = allData.find((d) => d.year === currentYearNum);
    const previousYearData = allData.find((d) => d.year === currentYearNum - 1);

    const data = currentYearData?.data || filteredData;
    const totalRevenue = data.reduce((sum, r) => sum + r.sales, 0);
    const totalOrders = data.reduce((sum, r) => sum + r.orders, 0);
    const totalProfit = data.reduce((sum, r) => sum + r.profit, 0);
    const avgMonthlySales = data.length > 0 ? totalRevenue / data.length : 0;

    const yoyGrowth = previousYearData
      ? calculateYoYGrowth(
          data.map((r) => r.sales),
          previousYearData.data.map((r) => r.sales)
        )
      : 0;

    const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

    return {
      totalRevenue,
      totalOrders,
      avgMonthlySales,
      yoyGrowth,
      totalProfit,
      profitMargin,
    };
  };

  const stats = calculateStats();
  const yearValue = selectedYear === "all" ? "all" : parseInt(selectedYear);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
          <p className="text-slate-400 text-sm">Loading sales data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-red-400 text-lg font-medium">Error loading data</p>
          <p className="text-slate-400 text-sm mt-1">{error}</p>
          <button
            onClick={fetchData}
            className="mt-4 px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardHeader stats={stats} selectedYear={yearValue} />

      <FilterBar
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
        threshold={threshold}
        onThresholdApply={setThreshold}
        onThresholdClear={() => setThreshold(null)}
      />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SalesChart
          data={filteredData}
          year={yearValue}
          allYearsData={selectedYear === "all" ? allData : undefined}
          chartType={chartType}
          onChartTypeChange={setChartType}
          title="Revenue Trends"
        />
        <SalesChart
          data={filteredData.map((r) => ({
            ...r,
            sales: r.profit,
          }))}
          year={yearValue}
          allYearsData={
            selectedYear === "all"
              ? allData.map((yd) => ({
                  ...yd,
                  data: yd.data.map((r) => ({ ...r, sales: r.profit })),
                }))
              : undefined
          }
          chartType={chartType}
          onChartTypeChange={setChartType}
          title="Profit Trends"
        />
      </div>

      <SalesTable
        data={filteredData}
        year={yearValue}
        threshold={threshold}
      />
    </div>
  );
}
