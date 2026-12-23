"use client";

import React, { useState } from "react";
import Image from "next/image";
import { clients } from "@/data/clients";
import { BackToTop } from "@/components/ui/BackToTop";
import { cn } from "@/lib/utils";

const tabIso2: Record<string, string> = {
  india: "in",
  kenya: "ke",
  rwanda: "rw",
  tanzania: "tz",
  uganda: "ug",
  srilanka: "lk",
  vietnam: "vn",
  indonesia: "id",
  china: "cn",
};

const clientTabs = [
  { key: "all", label: "All" },
  { key: "india", label: "India" },
  { key: "kenya", label: "Kenya" },
  { key: "rwanda", label: "Rwanda" },
  { key: "tanzania", label: "Tanzania" },
  { key: "uganda", label: "Uganda" },
  { key: "srilanka", label: "Sri Lanka" },
  { key: "vietnam", label: "Vietnam" },
  { key: "indonesia", label: "Indonesia" },
  { key: "china", label: "China" },
  { key: "other", label: "Other" },
];

const Flag = ({
  iso2,
  label,
  w = 24,
  h = 18,
  className = "cflag",
  style,
}: {
  iso2: string;
  label: string;
  w?: number;
  h?: number;
  className?: string;
  style?: React.CSSProperties;
}) => (
  <Image
    src={`/images/flags/${iso2.toLowerCase()}.png`}
    alt={label ? `${label} flag` : ""}
    aria-hidden={!label}
    className={className}
    width={w}
    height={h}
    style={style}
  />
);

export const ClientDirectory: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState("all");

  const filteredClients = clients.filter((client) =>
    selectedCountry === "all" ? true : client.countryCode === selectedCountry
  );

  return (
    <div className="container">
      <div className="tabs rv in" role="tablist" aria-label="Filter clients by country">
        {clientTabs.map((tab) => {
          const iso = tabIso2[tab.key];
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selectedCountry === tab.key}
              className={cn("tab", selectedCountry === tab.key && "on")}
              onClick={() => setSelectedCountry(tab.key)}
            >
              {iso && <Flag iso2={iso} label={tab.label} className="tab-flag" w={18} h={13} />}
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="clist rv in">
        {filteredClients.map((client) => (
          <div key={client.id} className="crow" data-cats={client.countryCode}>
            <span className="cn">{client.name}</span>
            <span className="cc">
              <Flag
                iso2={client.iso2}
                label=""
                w={14}
                h={10}
                style={{ borderRadius: 2, height: 10 }}
              />
              {client.country}
            </span>
          </div>
        ))}
      </div>

      <BackToTop />
    </div>
  );
};
