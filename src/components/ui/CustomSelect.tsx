"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  placeholder?: string;
  className?: string;
}

export function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  className = "",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl border text-left text-sm sm:text-base transition-colors ${
          open
            ? "bg-white border-[#A8E62D] text-[#181C12]"
            : "bg-[#F5F6F7] border-[#E5E8EC] text-[#1F2428] hover:border-[#C7EF54]"
        }`}
      >
        <span className={`truncate ${selected ? "text-[#181C12]" : "text-[#52525b]"}`}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#52525b] shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#4A5E00]" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full mt-2 z-40 w-full rounded-2xl bg-white border border-[#E5E8EC] shadow-[0_14px_34px_rgba(0,0,0,0.1)] py-1.5 max-h-60 overflow-y-auto">
          {options.map((opt) => {
            const isSelected = opt.value === value && value !== "";
            return (
              <button
                key={opt.value + opt.label}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left text-sm transition-colors ${
                  isSelected
                    ? "bg-[#F4FBE3] text-[#4A5E00] font-semibold"
                    : "text-[#181C12] hover:bg-[#F5F6F7]"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="w-4 h-4 text-[#4A5E00] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
