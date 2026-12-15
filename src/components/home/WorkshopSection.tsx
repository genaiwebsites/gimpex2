"use client";

import React, { useRef, useState } from "react";
import { CheckCircle2, Truck, Handshake } from "@/components/ui/Icons";

interface EngineeringPillar {
  num: string;
  title: string;
  description: string;
  specLabel: string;
  icon: React.ReactNode;
}

const pillars: EngineeringPillar[] = [
  {
    num: "01",
    title: "Manufactured & engineered to industrial standards",
    description:
      "Every machine we manufacture and supply comes with rigorous engineering specifications and established track records in tea processing, with no compromises on quality or reliability.",
    specLabel: "ISO 9001 Fabrication Spec",
    icon: <CheckCircle2 size={20} strokeWidth={1.7} />,
  },
  {
    num: "02",
    title: "Factory-tested before despatch",
    description:
      "Each unit is tested at the manufacturer's facility before it ships. What arrives at your estate is a proven machine, not an untested one.",
    specLabel: "Pre-Despatch Verification",
    icon: <Truck size={20} strokeWidth={1.7} />,
  },
  {
    num: "03",
    title: "Commissioned on-site, spares for life",
    description:
      "Our team installs and hands over at your factory, trains your operators, and keeps pattern-matched spares available for every machine we have ever supplied.",
    specLabel: "Estate Commissioning & Spares",
    icon: <Handshake size={20} strokeWidth={1.7} />,
  },
];

function GridCrosshair({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 13 13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={className}
    >
      <path d="M6.5 1.5v10M1.5 6.5h10" strokeLinecap="round" />
    </svg>
  );
}

export const WorkshopSection: React.FC = () => {
  const matrixRef = useRef<HTMLDivElement>(null);
  const [pointerActive, setPointerActive] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !matrixRef.current) return;
    const rect = matrixRef.current.getBoundingClientRect();
    matrixRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    matrixRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
    if (!pointerActive) setPointerActive(true);
  };

  const handlePointerLeave = () => {
    setPointerActive(false);
  };

  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="sec-hd">
          <div className="rv in">
            <span className="eyebrow">Manufacturing &amp; Engineering</span>
            <h2>
              Manufactured with precision.{" "}
              <em>Delivered to your door.</em>
            </h2>
          </div>
          <p className="lede rv in">
            Gimpex Overseas Pvt. Ltd. manufactures CTC and allied tea machinery and supplies selected equipment as sole distributor or representative, sized to your needs and commissioned at your estate.
          </p>
        </div>

        <div
          ref={matrixRef}
          className="eng-matrix rv in"
          data-active={pointerActive ? "true" : "false"}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          {/* Unified cursor spotlight glow overlay */}
          <div className="eng-glow-overlay" aria-hidden="true" />

          {/* Architectural corner & column intersection crosshairs */}
          <GridCrosshair className="eng-cross eng-cross-tl" />
          <GridCrosshair className="eng-cross eng-cross-tr" />
          <GridCrosshair className="eng-cross eng-cross-bl" />
          <GridCrosshair className="eng-cross eng-cross-br" />
          <GridCrosshair className="eng-cross eng-cross-c1-t" />
          <GridCrosshair className="eng-cross eng-cross-c1-b" />
          <GridCrosshair className="eng-cross eng-cross-c2-t" />
          <GridCrosshair className="eng-cross eng-cross-c2-b" />

          <div className="eng-grid">
            {pillars.map((pillar) => (
              <article key={pillar.num} className="eng-cell">
                <div className="eng-cell-top">
                  <span className="eng-num">{pillar.num}</span>
                  <span className="eng-ic" aria-hidden="true">
                    {pillar.icon}
                  </span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <div className="eng-cell-foot">
                  <span>{pillar.specLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
