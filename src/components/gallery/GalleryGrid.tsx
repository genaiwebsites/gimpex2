"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { GalleryCategory, GalleryItem } from "@/types";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { cn } from "@/lib/utils";

const CATEGORY_LABELS: Record<GalleryItem["category"], string> = {
  photos: "Photo Archive",
  awards: "Export Award",
  certificates: "Certificate",
  "client-appreciation": "Client Letter",
};

const ORDER_GROUPS: GalleryItem["category"][] = [
  "photos",
  "awards",
  "certificates",
  "client-appreciation",
];

export const GalleryGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category") as GalleryCategory | null;
    if (cat && galleryCategories.some((c) => c.id === cat)) {
      setActiveCategory(cat);
    }
  }, []);

  const selectCategory = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setLightboxId(null);
    const url = new URL(window.location.href);
    if (cat === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", cat);
    }
    window.history.replaceState({}, "", url.toString());
  };

  const counts = useMemo(() => {
    const map: Record<GalleryCategory, number> = {
      all: galleryItems.length,
      photos: 0,
      awards: 0,
      certificates: 0,
      "client-appreciation": 0,
    };
    for (const item of galleryItems) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory !== "all") {
      return galleryItems.filter((item) => item.category === activeCategory);
    }
    // Interleave categories evenly so multi-column masonry stays balanced across heights
    const buckets = ORDER_GROUPS.map((cat) =>
      galleryItems.filter((item) => item.category === cat)
    );
    const interleaved: GalleryItem[] = [];
    const maxLen = Math.max(...buckets.map((b) => b.length));
    for (let i = 0; i < maxLen; i += 1) {
      for (const bucket of buckets) {
        if (i < bucket.length) interleaved.push(bucket[i]);
      }
    }
    return interleaved;
  }, [activeCategory]);

  const activeIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredItems.findIndex((item) => item.id === lightboxId);
  }, [filteredItems, lightboxId]);

  const activeItem = activeIndex >= 0 ? filteredItems[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxId(null);
      } else if (e.key === "ArrowRight") {
        setLightboxId((curr) => {
          const idx = filteredItems.findIndex((i) => i.id === curr);
          if (idx < 0 || filteredItems.length === 0) return curr;
          return filteredItems[(idx + 1) % filteredItems.length].id;
        });
      } else if (e.key === "ArrowLeft") {
        setLightboxId((curr) => {
          const idx = filteredItems.findIndex((i) => i.id === curr);
          if (idx < 0 || filteredItems.length === 0) return curr;
          return filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length].id;
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem, filteredItems]);

  const goPrev = () => {
    if (activeIndex < 0 || filteredItems.length === 0) return;
    setLightboxId(
      filteredItems[(activeIndex - 1 + filteredItems.length) % filteredItems.length].id
    );
  };

  const goNext = () => {
    if (activeIndex < 0 || filteredItems.length === 0) return;
    setLightboxId(filteredItems[(activeIndex + 1) % filteredItems.length].id);
  };

  return (
    <div className="container">
      <div className="gal-toolbar rvg in">
        <div className="tabs" role="tablist" aria-label="Filter gallery archive by category">
          {galleryCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectCategory(cat.id)}
                className={cn("tab", isSelected && "on")}
              >
                <span>{cat.label}</span>
                <span className="tab-count">{counts[cat.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="gal">
        {filteredItems.map((item) => (
          <figure key={item.id} className="gitem">
            <button
              type="button"
              className="gitem-btn"
              onClick={() => setLightboxId(item.id)}
              aria-label={`Open image: ${item.caption}`}
            >
              <ImageWithFallback
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                unoptimized
                sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
                className="gitem-img !w-full !h-auto !object-contain"
              />
            </button>
          </figure>
        ))}
      </div>

      {activeItem && (
        <div
          className="glbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setLightboxId(null)}
        >
          <div className="glbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="glbox-bar">
              <div className="glbox-status">
                <span>{CATEGORY_LABELS[activeItem.category]}</span>
                {activeItem.year && <span>{activeItem.year}</span>}
                {activeItem.location && <span>{activeItem.location}</span>}
                <span className="glbox-counter">
                  {activeIndex + 1} / {filteredItems.length}
                </span>
              </div>
              <button
                type="button"
                className="glbox-close"
                onClick={() => setLightboxId(null)}
                aria-label="Close full screen preview"
              >
                <X size={20} strokeWidth={2} />
              </button>
            </div>

            <div className="glbox-stage">
              <button
                type="button"
                className="glbox-nav glbox-prev"
                onClick={goPrev}
                aria-label="Previous item"
              >
                <ChevronLeft size={22} strokeWidth={2} />
              </button>

              <div className="glbox-frame">
                <ImageWithFallback
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  unoptimized
                  className="glbox-img !w-auto !h-auto !object-contain"
                />
              </div>

              <button
                type="button"
                className="glbox-nav glbox-next"
                onClick={goNext}
                aria-label="Next item"
              >
                <ChevronRight size={22} strokeWidth={2} />
              </button>
            </div>

            <div className="glbox-desc">
              <p className="glbox-caption">{activeItem.caption}</p>
              {activeItem.alt && activeItem.alt !== activeItem.caption && (
                <p className="glbox-sub">{activeItem.alt}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
