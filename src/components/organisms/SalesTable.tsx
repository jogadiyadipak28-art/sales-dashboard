// Organism: SalesTable — Tabular view of monthly sales data
"use client";

import React from "react";
import Card from "@/components/atoms/Card";
import Badge from "@/components/atoms/Badge";
import { SalesRecord } from "@/types";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface SalesTableProps {
  data: SalesRecord[];
  year: number | "all";
  threshold: number | null;
}

export default function SalesTable({ data, year, threshold }: SalesTableProps) {
  const totalSales = data.reduce((sum, r) => sum + r.sales, 0);
  const totalOrders = data.reduce((sum, r) => sum + r.orders, 0);
  const totalProfit = data.reduce((sum, r) => sum + r.profit, 0);

  return (
    <Card padding="none" className="animate-fade-in overflow-hidden">
      <div className="p-6 pb-4 border-b border-white/5">
        <h3 className="text-lg font-semibold text-white">Monthly Breakdown</h3>
        <p className="text-sm text-slate-400 mt-0.5">
          {year === "all" ? "2024 Data" : `Year ${year}`}
          {threshold !== null && (
            <span className="ml-2 text-cyan-400">
              (filtered: &gt; {formatCurrency(threshold)})
            </span>
          )}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Month
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                Sales
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                Orders
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                Profit
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                Margin
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.map((record, index) => {
              const margin = ((record.profit / record.sales) * 100).toFixed(1);
              const isAboveThreshold = threshold === null || record.sales > threshold;

              return (
                <tr
                  key={`${record.month}-${index}`}
                  className={`transition-colors duration-150 hover:bg-white/5 ${
                    !isAboveThreshold ? "opacity-40" : ""
                  }`}
                >
                  <td className="px-6 py-4 text-sm font-medium text-white">
                    {record.month}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="info">{record.category}</Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-slate-300">
                    {formatCurrency(record.sales)}
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-slate-300">
                    {formatNumber(record.orders)}
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-emerald-400">
                    {formatCurrency(record.profit)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Badge
                      variant={
                        parseFloat(margin) >= 22
                          ? "success"
                          : parseFloat(margin) >= 20
                          ? "warning"
                          : "danger"
                      }
                    >
                      {margin}%
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-white/10 bg-white/[0.02]">
              <td className="px-6 py-4 text-sm font-bold text-white">Total</td>
              <td className="px-6 py-4"></td>
              <td className="px-6 py-4 text-sm font-bold text-right text-white">
                {formatCurrency(totalSales)}
              </td>
              <td className="px-6 py-4 text-sm font-bold text-right text-white">
                {formatNumber(totalOrders)}
              </td>
              <td className="px-6 py-4 text-sm font-bold text-right text-emerald-400">
                {formatCurrency(totalProfit)}
              </td>
              <td className="px-6 py-4 text-right">
                <Badge variant="success">
                  {((totalProfit / totalSales) * 100).toFixed(1)}%
                </Badge>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </Card>
  );
}
