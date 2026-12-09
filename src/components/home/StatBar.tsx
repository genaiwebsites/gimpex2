"use client";

import React from "react";
import { StatCounter } from "@/components/ui/StatCounter";
import { Calendar, ClipboardCheck, Users, Globe } from "@/components/ui/Icons";
import { siteConfig } from "@/data/siteConfig";

const stats = [
  {
    value: siteConfig.stats.yearsOfExperience,
    suffix: "",
    label: "Years in business",
    icon: <Calendar size={18} strokeWidth={1.7} />,
    delay: 0,
  },
  {
    value: siteConfig.stats.exportAwards,
    suffix: "",
    label: "EEPC export awards",
    icon: <ClipboardCheck size={18} strokeWidth={1.7} />,
    delay: 100,
  },
  {
    value: siteConfig.stats.majorClients,
    suffix: "",
    label: "Major clients",
    icon: <Users size={18} strokeWidth={1.7} />,
    delay: 200,
  },
  {
    value: siteConfig.stats.countriesExportedTo,
    suffix: "",
    label: "Countries exported to",
    icon: <Globe size={18} strokeWidth={1.7} />,
    delay: 300,
  },
];

export const StatBar: React.FC = () => {
  return (
    <div className="container">
      <div className="statbar rv in">
        {stats.map((stat) => (
          <div key={stat.label}>
            <span className="stat-ic">{stat.icon}</span>
            <b>
              <StatCounter value={stat.value} suffix={stat.suffix} delay={stat.delay} />
            </b>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
