import React, { useCallback, useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

interface Option {
  label: string;
  value: string;
}

interface SelectProps {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  "aria-label"?: string;
}

export const Select: React.FC<SelectProps> = ({
  value,
  options,
  onChange,
  "aria-label": ariaLabel,
}) => {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const selected = options.find((opt) => opt.value === value);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        !buttonRef.current?.contains(e.target as Node) &&
        !listRef.current?.contains(e.target as Node)
      ) {
        close();
      }
    };
    window.addEventListener("mousedown", handler);
    return () => window.removeEventListener("mousedown", handler);
  }, [open, close]);

  return (
    <div className="relative inline-block text-sm">
      <button
        ref={buttonRef}
        type="button"
        className={clsx(
          "w-full min-w-[120px] inline-flex items-center justify-between",
          "rounded-xl border border-muted-200 bg-white px-3 py-1.5 text-left text-muted-900 shadow-soft",
          "hover:bg-muted-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{selected?.label ?? "Select…"}</span>
        <span className="ml-2 text-xs text-muted-500">▾</span>
      </button>

      {open && (
        <ul
          ref={listRef}
          role="listbox"
          className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-muted-200 bg-white shadow-soft"
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              role="option"
              aria-selected={opt.value === value}
              className={clsx(
                "px-3 py-1.5 cursor-pointer text-sm",
                opt.value === value && "bg-primary-50 text-primary-700"
              )}
              onMouseDown={(e) => {
                e.preventDefault();
                onChange(opt.value);
                close();
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
