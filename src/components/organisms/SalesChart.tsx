// Organism: SalesChart — Full chart component with Recharts and type switching
"use client";

import React from "react";
import {
  PieLabelRenderProps,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from "recharts";
import Card from "@/components/atoms/Card";
import ChartTypeSelector from "@/components/molecules/ChartTypeSelector";
import { SalesRecord, ChartType } from "@/types";
import { PIE_COLORS, YEAR_COLORS } from "@/data/salesData";
import { formatCurrency } from "@/lib/utils";

interface SalesChartProps {
  data: SalesRecord[];
  year: number | "all";
  allYearsData?: { year: number; data: SalesRecord[] }[];
  chartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
  title?: string;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/95 backdrop-blur-sm border border-white/10 rounded-lg p-3 shadow-xl">
        <p className="text-sm font-medium text-white mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};
/* eslint-enable @typescript-eslint/no-explicit-any */

export default function SalesChart({
  data,
  year,
  allYearsData,
  chartType,
  onChartTypeChange,
  title = "Sales Overview",
}: SalesChartProps) {
  const renderBarChart = () => {
    if (year === "all" && allYearsData) {
      // Multi-year comparison
      const mergedData = data.map((record, idx) => {
        const point: Record<string, string | number> = { month: record.month };
        allYearsData.forEach((yd) => {
          point[`sales_${yd.year}`] = yd.data[idx]?.sales || 0;
        });
        return point;
      });

      return (
        <BarChart data={mergedData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          {allYearsData.map((yd) => (
            <Bar
              key={yd.year}
              dataKey={`sales_${yd.year}`}
              name={`${yd.year}`}
              fill={YEAR_COLORS[yd.year]}
              radius={[4, 4, 0, 0]}
              fillOpacity={0.85}
            />
          ))}
        </BarChart>
      );
    }

    return (
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
        <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="sales" name="Sales" fill="#06b6d4" radius={[6, 6, 0, 0]} fillOpacity={0.85}>
          {data.map((_, index) => (
            <Cell
              key={`cell-${index}`}
              fill={`hsl(${185 + index * 8}, 80%, ${55 + index * 2}%)`}
            />
          ))}
        </Bar>
      </BarChart>
    );
  };

  const renderLineChart = () => {
    if (year === "all" && allYearsData) {
      const mergedData = data.map((record, idx) => {
        const point: Record<string, string | number> = { month: record.month };
        allYearsData.forEach((yd) => {
          point[`sales_${yd.year}`] = yd.data[idx]?.sales || 0;
        });
        return point;
      });

      return (
        <AreaChart data={mergedData}>
          <defs>
            {allYearsData.map((yd) => (
              <linearGradient key={yd.year} id={`gradient-${yd.year}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={YEAR_COLORS[yd.year]} stopOpacity={0.3} />
                <stop offset="95%" stopColor={YEAR_COLORS[yd.year]} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          {allYearsData.map((yd) => (
            <Area
              key={yd.year}
              type="monotone"
              dataKey={`sales_${yd.year}`}
              name={`${yd.year}`}
              stroke={YEAR_COLORS[yd.year]}
              fill={`url(#gradient-${yd.year})`}
              strokeWidth={2}
            />
          ))}
        </AreaChart>
      );
    }

    return (
      <AreaChart data={data}>
        <defs>
          <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
        <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="sales"
          name="Sales"
          stroke="#06b6d4"
          fill="url(#salesGradient)"
          strokeWidth={2}
          dot={{ fill: "#06b6d4", strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, stroke: "#06b6d4", strokeWidth: 2, fill: "#0f172a" }}
        />
      </AreaChart>
    );
  };

  const renderPieChart = () => {
    return (
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius="80%"
          innerRadius="40%"
          fill="#8884d8"
          dataKey="sales"
          nameKey="month"
          label={(props: PieLabelRenderProps) => {
            const { name, percent } = props;
            return `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`;
          }}
          stroke="rgba(15,23,42,0.8)"
          strokeWidth={2}
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend />
      </PieChart>
    );
  };

  const renderChart = () => {
    switch (chartType) {
      case "bar":
        return renderBarChart();
      case "line":
        return renderLineChart();
      case "pie":
        return renderPieChart();
      default:
        return renderBarChart();
    }
  };

  return (
    <Card padding="lg" className="animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm text-slate-400 mt-0.5">
            {year === "all" ? "All Years Comparison" : `Year ${year}`}
          </p>
        </div>
        <ChartTypeSelector selected={chartType} onChange={onChartTypeChange} />
      </div>

      <div className="w-full h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
