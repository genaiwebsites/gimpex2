"use client";

import React, { useEffect, useRef, useState } from "react";
import { Milestone } from "@/types";
import { cn } from "@/lib/utils";

interface MilestoneTimelineProps {
  milestones: Milestone[];
}

export const MilestoneTimeline: React.FC<MilestoneTimelineProps> = ({
  milestones,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setProgress(1);
      return;
    }

    let frameId = 0;

    const updateProgress = () => {
      frameId = 0;
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.62;
      const total = Math.max(rect.height, 1);
      const passed = triggerY - rect.top;
      const next = Math.max(0, Math.min(1, passed / total));
      setProgress(next);
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    target.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={containerRef} className="mtl">
      {/* Continuous vertical architectural track & scroll-drawn progress beam */}
      <div className="mtl-track" aria-hidden="true">
        <div
          className="mtl-track-fill"
          style={{ transform: `scaleY(${progress})` }}
        />
      </div>

      <ol className="mtl-list">
        {milestones.map((item, idx) => {
          const threshold =
            milestones.length > 1 ? idx / (milestones.length - 1) : 0;
          const reached = progress >= threshold - 0.04;
          const stepNum = String(idx + 1).padStart(2, "0");
          const totalNum = String(milestones.length).padStart(2, "0");

          return (
            <li
              key={item.year}
              className={cn("mtl-row", reached && "is-reached")}
            >
              {/* Desktop left chronological year column */}
              <div className="mtl-year-col">
                <span className="mtl-step">
                  {stepNum} / {totalNum}
                </span>
                <time className="mtl-year">{item.year}</time>
              </div>

              {/* Spine intersection marker */}
              <div className="mtl-node-wrap" aria-hidden="true">
                <span className="mtl-node" />
              </div>

              {/* Milestone body with subtle pointer spotlight */}
              <div
                className="mtl-card"
                onPointerMove={handleCardPointerMove}
              >
                <div className="mtl-card-mobile-meta">
                  <time className="mtl-year-sm">{item.year}</time>
                  <span className="mtl-step-sm">
                    {stepNum} / {totalNum}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
