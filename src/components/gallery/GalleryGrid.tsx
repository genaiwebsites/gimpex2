"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { GalleryCategory, GalleryItem } from "@/types";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { BackToTop } from "@/components/ui/BackToTop";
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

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

  const closeLightbox = () => {
    setLightboxId(null);
    const trigger = triggerBtnRef.current;
    triggerBtnRef.current = null;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  };

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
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
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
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
              onClick={(e) => {
                triggerBtnRef.current = e.currentTarget;
                setLightboxId(item.id);
              }}
              aria-label={`Open image: ${item.caption}`}
            >
              <ImageWithFallback
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                quality={85}
                sizes="(max-width: 579px) 100vw, (max-width: 959px) 50vw, 400px"
                className="gitem-img !w-full !h-auto !object-contain"
              />
            </button>
          </figure>
        ))}
      </div>

      <BackToTop />

      {activeItem && (
        <div
          ref={dialogRef}
          className="glbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={closeLightbox}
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
                ref={closeBtnRef}
                type="button"
                className="glbox-close"
                onClick={closeLightbox}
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
                  quality={90}
                  sizes="(max-width: 960px) 95vw, 1020px"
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
