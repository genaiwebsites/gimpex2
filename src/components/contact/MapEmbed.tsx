"use client";

import React, { useState } from "react";

export const MapEmbed: React.FC = () => {
  const [interactive, setInteractive] = useState(false);

  return (
    <div
      className="mapcard rv in"
      onMouseLeave={() => setInteractive(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setInteractive(false);
      }}
    >
      <iframe
        src="https://www.openstreetmap.org/export/embed.html?bbox=88.355%2C22.535%2C88.385%2C22.556&layer=mapnik&marker=22.5455%2C88.3703"
        loading="lazy"
        title="Gimpex Overseas office location, Kolkata"
        style={{ pointerEvents: interactive ? "auto" : "none" }}
      />

      {!interactive ? (
        <button
          type="button"
          className="mapcard-shield"
          aria-label="Click to zoom and pan map"
          onClick={() => setInteractive(true)}
        >
          <span className="mapcard-hint">Click to zoom map</span>
        </button>
      ) : (
        <button
          type="button"
          className="mapcard-lock"
          aria-label="Lock map scroll"
          onClick={() => setInteractive(false)}
        >
          Done
        </button>
      )}
    </div>
  );
};
