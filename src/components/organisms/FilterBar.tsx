// Organism: FilterBar — Year filter + threshold input + chart type selector
"use client";

import React from "react";
import Card from "@/components/atoms/Card";
import Select from "@/components/atoms/Select";
import FilterInput from "@/components/molecules/FilterInput";

interface FilterBarProps {
  selectedYear: string;
  onYearChange: (year: string) => void;
  threshold: number | null;
  onThresholdApply: (threshold: number) => void;
  onThresholdClear: () => void;
}

const yearOptions = [
  { value: "all", label: "All Years" },
  { value: "2024", label: "2024" },
  { value: "2023", label: "2023" },
  { value: "2022", label: "2022" },
];

export default function FilterBar({
  selectedYear,
  onYearChange,
  threshold,
  onThresholdApply,
  onThresholdClear,
}: FilterBarProps) {
  return (
    <Card className="animate-fade-in">
      <div className="flex flex-col md:flex-row items-start md:items-end gap-4">
        <Select
          label="Year"
          options={yearOptions}
          value={selectedYear}
          onChange={onYearChange}
          id="year-filter"
        />
        <div className="h-px md:h-auto md:w-px bg-white/10 self-stretch" />
        <FilterInput
          onApply={onThresholdApply}
          onClear={onThresholdClear}
          currentThreshold={threshold}
        />
        {threshold !== null && (
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 px-3 py-2 rounded-lg border border-white/10">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            Showing months with sales &gt; ${threshold.toLocaleString()}
          </div>
        )}
      </div>
    </Card>
  );
}
