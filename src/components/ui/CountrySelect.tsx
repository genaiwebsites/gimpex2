"use client";

import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useId,
} from "react";
import { countries, Country } from "@/data/countries";
import { cn } from "@/lib/utils";

interface CountrySelectProps {
  id?: string;
  value: string;
  onChange: (name: string) => void;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

function flagSrc(iso2: string) {
  return `/images/flags/${iso2.toLowerCase()}.png`;
}

export const CountrySelect: React.FC<CountrySelectProps> = ({
  id,
  value,
  onChange,
  required,
  invalid,
  describedBy,
  triggerRef: externalTriggerRef,
}) => {
  const uid = useId();
  const inputId = id ?? uid;

  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const internalTriggerRef = useRef<HTMLButtonElement>(null);
  const triggerRef = externalTriggerRef ?? internalTriggerRef;
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected =
    countries.find((c) => c.name.toLowerCase() === value.toLowerCase()) ?? null;

  const filtered = query.trim()
    ? countries.filter((c) =>
        c.name.toLowerCase().includes(query.trim().toLowerCase())
      )
    : countries;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const item = listRef.current.children[highlighted] as HTMLElement | undefined;
    item?.scrollIntoView({ block: "nearest" });
  }, [highlighted, open]);

  const closeAndFocusTrigger = useCallback(() => {
    setOpen(false);
    setQuery("");
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, [triggerRef]);

  const select = useCallback(
    (country: Country) => {
      onChange(country.name);
      closeAndFocusTrigger();
      setHighlighted(0);
    },
    [onChange, closeAndFocusTrigger]
  );

  const openDropdown = () => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      setOpenUp(spaceBelow < 270 && spaceAbove > spaceBelow);
    }
    setOpen(true);
    setHighlighted(0);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        openDropdown();
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlighted((h) => Math.min(h + 1, filtered.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlighted((h) => Math.max(h - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (filtered[highlighted]) select(filtered[highlighted]);
        break;
      case "Escape":
        e.preventDefault();
        closeAndFocusTrigger();
        break;
    }
  };

  return (
    <div ref={containerRef} className="cs-wrap" onKeyDown={handleKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        id={inputId}
        className="cs-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-required={required}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? closeAndFocusTrigger() : openDropdown())}
      >
        {selected ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={flagSrc(selected.iso2)}
              alt={`${selected.name} flag`}
              className="cs-flag"
              width={20}
              height={15}
              loading="lazy"
            />
            <span className="cs-label">{selected.name}</span>
          </>
        ) : (
          <span className="cs-placeholder">Select country</span>
        )}
        <svg className="cs-chevron" viewBox="0 0 10 6" fill="none" aria-hidden="true">
          <path
            d="M1 1l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open && (
        <div
          className={cn("cs-panel", openUp && "open-up")}
          role="dialog"
          aria-label="Select country"
        >
          <div className="cs-search">
            <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M12.5 12.5l3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <input
              ref={inputRef}
              type="text"
              className="cs-input"
              placeholder="Search countries"
              aria-label="Filter countries by name"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setHighlighted(0);
              }}
              autoComplete="off"
              spellCheck={false}
            />
          </div>

          <ul ref={listRef} className="cs-list" role="listbox" aria-label="Countries">
            {filtered.length === 0 ? (
              <li className="cs-empty">No countries found</li>
            ) : (
              filtered.map((country, i) => (
                <li
                  key={country.iso2}
                  role="option"
                  aria-selected={country.name === value}
                  className={[
                    "cs-option",
                    country.name === value ? "cs-selected" : "",
                    i === highlighted ? "cs-hi" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onMouseEnter={() => setHighlighted(i)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    select(country);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={flagSrc(country.iso2)}
                    alt=""
                    aria-hidden="true"
                    className="cs-flag"
                    width={20}
                    height={15}
                    loading="lazy"
                  />
                  {country.name}
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
