// Atom: Select — Styled dropdown select
"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
  id?: string;
}

export default function Select({
  options,
  value,
  onChange,
  label,
  className,
  id,
}: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-xs font-medium text-slate-400 uppercase tracking-wider"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white",
          "focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50",
          "transition-all duration-200 cursor-pointer appearance-none",
          "bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%2394a3b8%22%20d%3D%22M2%204l4%204%204-4%22%2F%3E%3C%2Fsvg%3E')]",
          "bg-no-repeat bg-[position:right_12px_center]",
          className
        )}
      >
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-slate-800 text-white"
          >
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
