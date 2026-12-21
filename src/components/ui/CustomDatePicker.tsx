"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

interface CustomDatePickerProps {
  value: string; // ISO YYYY-MM-DD or ""
  onChange: (isoDate: string) => void;
  minDate?: string; // ISO YYYY-MM-DD
  required?: boolean;
  placeholder?: string;
  inputClassName?: string;
  className?: string;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function formatDisplay(iso: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  }
  return iso;
}

function parseTypedToIso(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const dmy = /^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/.exec(trimmed);
  if (dmy) {
    const dd = dmy[1].padStart(2, "0");
    const mm = dmy[2].padStart(2, "0");
    const yyyy = dmy[3];
    const mNum = Number(mm);
    const dNum = Number(dd);
    if (mNum >= 1 && mNum <= 12 && dNum >= 1 && dNum <= 31) {
      return `${yyyy}-${mm}-${dd}`;
    }
  }
  return null;
}

export function CustomDatePicker({
  value,
  onChange,
  minDate,
  required = false,
  placeholder = "DD/MM/YYYY",
  inputClassName = "",
  className = "",
}: CustomDatePickerProps) {
  const [open, setOpen] = useState(false);
  const [textValue, setTextValue] = useState(() => formatDisplay(value));
  const containerRef = useRef<HTMLDivElement>(null);

  const initialDate = useMemo(() => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [y, m, d] = value.split("-").map(Number);
      return new Date(y, m - 1, d);
    }
    return new Date();
  }, [value]);

  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  useEffect(() => {
    setTextValue(formatDisplay(value));
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [y, m] = value.split("-").map(Number);
      setViewYear(y);
      setViewMonth(m - 1);
    }
  }, [value]);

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

  const todayIso = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate()
    ).padStart(2, "0")}`;
  }, []);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  function selectDay(day: number) {
    const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(
      2,
      "0"
    )}`;
    if (minDate && iso < minDate) return;
    onChange(iso);
    setTextValue(formatDisplay(iso));
    setOpen(false);
  }

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="relative flex items-center w-full">
        <input
          type="text"
          required={required}
          value={textValue}
          onChange={(e) => {
            const raw = e.target.value;
            setTextValue(raw);
            const parsed = parseTypedToIso(raw);
            if (parsed !== null) {
              onChange(parsed);
            }
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          className={
            inputClassName ||
            "w-full pl-4 pr-11 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] placeholder:text-[#5C6570]/60 focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
          }
        />
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle calendar"
          className="absolute right-3 p-1.5 rounded-lg text-[#4A5E00] hover:bg-[#eef4e2] transition-colors"
        >
          <Calendar className="w-4 h-4" />
        </button>
      </div>

      {open && (
        <div className="absolute left-0 sm:left-0 right-0 sm:right-auto top-full mt-2 z-50 w-full sm:w-[300px] rounded-2xl bg-white border border-[#E5E8EC] shadow-[0_14px_34px_rgba(0,0,0,0.12)] p-4 space-y-3">
          {/* Month / Year Header */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="w-8 h-8 rounded-full bg-[#f5f5f5] hover:bg-[#C7EF54] flex items-center justify-center text-[#181C12] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-bold text-[#181C12]">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="w-8 h-8 rounded-full bg-[#f5f5f5] hover:bg-[#C7EF54] flex items-center justify-center text-[#181C12] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((wd) => (
              <span key={wd} className="text-[11px] font-semibold text-[#71717a] py-1">
                {wd}
              </span>
            ))}
          </div>

          {/* Day Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
              <span key={`empty-${idx}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(
                day
              ).padStart(2, "0")}`;
              const isSelected = value === iso;
              const isToday = todayIso === iso;
              const isDisabled = Boolean(minDate && iso < minDate);

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => selectDay(day)}
                  className={`h-9 rounded-xl text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-[#C7EF54] text-[#181C12] font-bold"
                      : isDisabled
                      ? "text-[#a1a1aa] opacity-40 cursor-not-allowed"
                      : isToday
                      ? "bg-[#F4FBE3] text-[#4A5E00] ring-1 ring-[#B3DC3E]"
                      : "text-[#181C12] hover:bg-[#F4FBE3] hover:text-[#4A5E00]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Footer Quick Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-[#e5e7eb] text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                onChange("");
                setTextValue("");
                setOpen(false);
              }}
              className="text-[#71717a] hover:text-[#181C12]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                if (minDate && todayIso < minDate) return;
                onChange(todayIso);
                setTextValue(formatDisplay(todayIso));
                setOpen(false);
              }}
              className="text-[#4A5E00] hover:underline"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
