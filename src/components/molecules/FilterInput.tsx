// Molecule: FilterInput — Input + Button for custom threshold filtering
"use client";

import React, { useState } from "react";
import Input from "@/components/atoms/Input";
import Button from "@/components/atoms/Button";

interface FilterInputProps {
  onApply: (threshold: number) => void;
  onClear: () => void;
  currentThreshold: number | null;
}

export default function FilterInput({
  onApply,
  onClear,
  currentThreshold,
}: FilterInputProps) {
  const [value, setValue] = useState(
    currentThreshold ? currentThreshold.toString() : ""
  );

  const handleApply = () => {
    const num = parseFloat(value);
    if (!isNaN(num) && num > 0) {
      onApply(num);
    }
  };

  const handleClear = () => {
    setValue("");
    onClear();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleApply();
  };

  return (
    <div className="flex items-end gap-2">
      <Input
        label="Sales Threshold ($)"
        type="number"
        placeholder="e.g. 50000"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        min="0"
        icon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        }
      />
      <Button variant="primary" size="md" onClick={handleApply}>
        Apply
      </Button>
      {currentThreshold !== null && (
        <Button variant="ghost" size="md" onClick={handleClear}>
          Clear
        </Button>
      )}
    </div>
  );
}
