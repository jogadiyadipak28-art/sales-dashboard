// Molecule: ChartTypeSelector — Button group to switch chart types
"use client";

import React from "react";
import Button from "@/components/atoms/Button";
import { ChartType } from "@/types";

interface ChartTypeSelectorProps {
  selected: ChartType;
  onChange: (type: ChartType) => void;
}

const chartTypes: { type: ChartType; label: string; icon: React.ReactNode }[] = [
  {
    type: "bar",
    label: "Bar",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="12" width="4" height="9" rx="1" />
        <rect x="10" y="7" width="4" height="14" rx="1" />
        <rect x="17" y="3" width="4" height="18" rx="1" />
      </svg>
    ),
  },
  {
    type: "line",
    label: "Line",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22,12 18,6 13,16 9,9 2,18" />
      </svg>
    ),
  },
  {
    type: "pie",
    label: "Pie",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
        <path d="M22 12A10 10 0 0 0 12 2v10z" />
      </svg>
    ),
  },
];

export default function ChartTypeSelector({
  selected,
  onChange,
}: ChartTypeSelectorProps) {
  return (
    <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-white/10">
      {chartTypes.map(({ type, label, icon }) => (
        <Button
          key={type}
          variant="ghost"
          size="sm"
          active={selected === type}
          onClick={() => onChange(type)}
          className="flex items-center gap-1.5"
        >
          {icon}
          {label}
        </Button>
      ))}
    </div>
  );
}
