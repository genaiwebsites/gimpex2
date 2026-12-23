"use client";

import React, { useEffect, useState } from "react";
import { Palette, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ThemeId = "blue" | "indigo" | "estate";

interface ThemeSpec {
  id: ThemeId;
  shortName: string;
  name: string;
  origin: string;
  rationale: string;
  swatches: {
    label: string;
    hex: string;
  }[];
  darkHex: string;
  accentHex: string;
  surfaceHex: string;
}

const THEMES: ThemeSpec[] = [
  {
    id: "blue",
    shortName: "Obsidian",
    name: "Obsidian Steel & Burnished Gold",
    origin: "Steel Export Standard",
    rationale:
      "Pairs heavy steel-navy machinery frames with high-contrast harvest gold accents for decisive CTA visibility and calm white spec-sheet reading.",
    darkHex: "#0E1726",
    accentHex: "#ECA838",
    surfaceHex: "#F6F7F8",
    swatches: [
      { label: "Dark Frame", hex: "#0E1726" },
      { label: "Canvas", hex: "#F6F7F8" },
      { label: "Card", hex: "#FFFFFF" },
      { label: "CTA Gold", hex: "#ECA838" },
    ],
  },
  {
    id: "indigo",
    shortName: "Cobalt",
    name: "Logo Cobalt & Satin Gold",
    origin: "Drawn from Gimpex Gear Mark",
    rationale:
      "Anchored directly by your logo gear's royal cobalt (#29339B / #151B4C) across light accents, borders, and dark frames, paired with satin gold on key CTAs.",
    darkHex: "#151B4C",
    accentHex: "#EBB042",
    surfaceHex: "#F6F8FC",
    swatches: [
      { label: "Deep Cobalt", hex: "#151B4C" },
      { label: "Royal Cobalt", hex: "#29339B" },
      { label: "Canvas", hex: "#F6F8FC" },
      { label: "Satin Gold", hex: "#EBB042" },
    ],
  },
  {
    id: "estate",
    shortName: "Assam Pine",
    name: "Assam Botanical Pine & Harvest Brass",
    origin: "Drawn from Gimpex Wordmark & Tea Leaf",
    rationale:
      "Pulls from your logo wordmark's deep botanical pine-black and Assam estate foliage, warmed by orthodox tea-factory brass accents on cool mineral mist.",
    darkHex: "#0F261D",
    accentHex: "#E6AE3C",
    surfaceHex: "#F4F7F5",
    swatches: [
      { label: "Tea Pine", hex: "#0F261D" },
      { label: "Estate Mist", hex: "#F4F7F5" },
      { label: "Card", hex: "#FFFFFF" },
      { label: "Brass", hex: "#E6AE3C" },
    ],
  },
];

const STORAGE_KEY = "gimpex-theme";

export const ThemeSwitcher: React.FC = () => {
  const [theme, setTheme] = useState<ThemeId>("blue");
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
    const domTheme = document.documentElement.getAttribute("data-theme") as ThemeId | null;
    const initial =
      saved && THEMES.some((t) => t.id === saved)
        ? saved
        : domTheme && THEMES.some((t) => t.id === domTheme)
        ? domTheme
        : "blue";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  useEffect(() => {
    if (!guideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGuideOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [guideOpen]);

  const applyTheme = (id: ThemeId) => {
    setTheme(id);
    document.documentElement.setAttribute("data-theme", id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage failures in private browsing
    }
  };

  const activeSpec = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <aside className="tsw" aria-label="Color pairing selector">
      {guideOpen && (
        <div className="tsw-card" role="region" aria-label="Active color pairing breakdown">
          <div className="tsw-card-head">
            <div>
              <span className="tsw-origin">{activeSpec.origin}</span>
              <h4 className="tsw-title">{activeSpec.name}</h4>
            </div>
            <button
              type="button"
              className="tsw-close"
              onClick={() => setGuideOpen(false)}
              aria-label="Close palette guide"
            >
              <X size={16} strokeWidth={2} />
            </button>
          </div>

          <p className="tsw-rationale">{activeSpec.rationale}</p>

          <div className="tsw-swatches">
            {activeSpec.swatches.map((sw) => (
              <div key={sw.label} className="tsw-swatch">
                <span className="tsw-chip" style={{ background: sw.hex }} aria-hidden="true" />
                <div className="tsw-swatch-meta">
                  <span className="tsw-swatch-lbl">{sw.label}</span>
                  <code className="tsw-swatch-hex">{sw.hex}</code>
                </div>
              </div>
            ))}
          </div>

          <div className="tsw-mobile-list" role="radiogroup" aria-label="Choose color theme">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={theme === t.id}
                className={cn("tsw-mbtn", theme === t.id && "on")}
                onClick={() => applyTheme(t.id)}
              >
                <span className="tsw-split" aria-hidden="true">
                  <i style={{ background: t.darkHex }} />
                  <i style={{ background: t.accentHex }} />
                </span>
                <span>{t.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="tsw-dock">
        <div className="tsw-btns" role="radiogroup" aria-label="Choose color theme">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={theme === t.id}
              className={cn("tsw-btn", theme === t.id && "on")}
              onClick={() => applyTheme(t.id)}
              title={`${t.name}: ${t.origin}`}
            >
              <span className="tsw-split" aria-hidden="true">
                <i style={{ background: t.darkHex }} />
                <i style={{ background: t.accentHex }} />
              </span>
              <span className="tsw-lbl">{t.shortName}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className={cn("tsw-info", guideOpen && "on")}
          onClick={() => setGuideOpen((v) => !v)}
          aria-expanded={guideOpen}
          aria-label="Toggle color pairing guide and mobile selector"
          title="Why this pairing?"
        >
          <Palette size={15} strokeWidth={2} aria-hidden="true" />
          <span className="tsw-info-mobile">{activeSpec.shortName}</span>
        </button>
      </div>
    </aside>
  );
};
