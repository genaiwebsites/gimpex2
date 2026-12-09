"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { cn } from "@/lib/utils";

type TabKey = "who" | "supply" | "how" | "reach";

interface TabContent {
  eyebrow: string;
  badge: string;
  heading: string;
  leadText: string;
  highlightStat: { number: string; label: string };
  ctaText: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

const tabData: Record<TabKey, TabContent> = {
  who: {
    eyebrow: "Since 1995 · Kolkata",
    badge: "Government of India Star Export House",
    heading: "Thirty-one years manufacturing and supplying machinery for the global tea industry.",
    leadText:
      "Gimpex Overseas Pvt. Ltd. is a Kolkata-based manufacturer, authorised supplier and exporter of complete tea processing machinery. Certified under ISO 9001 and recognized as a Star Export House, we manufacture CTC and allied machinery and the SuperScan colour sorter, and supply and commission processing lines for CTC, Green Tea, and Orthodox manufacture to estates across Uganda, Rwanda, Sri Lanka, Vietnam, Indonesia, China and beyond.",
    highlightStat: { number: "31", label: "Years in business" },
    ctaText: "Explore our story & credentials",
    ctaHref: "/about",
    image: "/images/factory/tea-machinery-commissioning.jpg",
    imageAlt: "Gimpex engineering team inspecting and commissioning industrial tea processing machinery",
  },
  supply: {
    eyebrow: "Comprehensive Manufacturing & Inventory",
    badge: "17 Complete Machine Lines",
    heading: "Complete CTC, Green Tea, and Orthodox machinery lines from withering trough to packaged chest.",
    leadText:
      "From Rotorvanes, Teaman CTC machines and continuous fermenters to vibro fluid bed dryers, colour sorters, and workshop machinery for roller sharpening. Gimpex manufactures its CTC and allied machinery and the SuperScan sorter, and supplies selected equipment as sole distributor or representative, with spares and installation support.",
    highlightStat: { number: "17", label: "Full machinery lines available" },
    ctaText: "Browse all 17 machines",
    ctaHref: "/products",
    image: "/images/products/terman-ctc.jpg",
    imageAlt: "Teaman CTC continuous tea processing cutting rollers",
  },
  how: {
    eyebrow: "Technical Sourcing & Service",
    badge: "Installation & Commissioning",
    heading: "Sized to your harvest data, factory-tested, and commissioned by our own engineers.",
    leadText:
      "We analyze your green leaf throughput, ambient humidity, and estate altitude to match the exact machine specifications for CTC, Green Tea, or Orthodox processing. Gimpex executes installation and commissioning contracts at the customer's factory, including operational training of local staff.",
    highlightStat: { number: "100", label: "Colour sorters commissioned in India, 2024–26" },
    ctaText: "Get an equipment recommendation",
    ctaHref: "/contact",
    image: "/images/factory/green-leaf-withering-line.jpg",
    imageAlt: "Industrial tea withering trough lines and ventilation ducting",
  },
  reach: {
    eyebrow: "International Operations",
    badge: "20 Countries",
    heading: "Gimpex machinery runs at 66 major clients across twenty countries.",
    leadText:
      "From KTDA in Kenya and Uganda Tea Corporation to Tata Tea in India, Finlay in Vietnam, and PT. Melania in Indonesia. Gimpex has supplied complete CTC lines and turnkey factories across Africa and Asia since 1996, and spares and service from its Kolkata office.",
    highlightStat: { number: "66", label: "Major clients" },
    ctaText: "View our clients",
    ctaHref: "/clients",
    image: "/images/hero/tea-machinery-plant-hero.jpg",
    imageAlt: "Global tea processing machinery installation in high-capacity plant",
  },
};

export const AboutTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("who");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "who", label: "Who we are" },
    { key: "supply", label: "What we supply" },
    { key: "how", label: "How we work" },
    { key: "reach", label: "Global reach" },
  ];

  const current = tabData[activeTab];

  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="container">
        {/* Section Heading with responsive pill tab bar */}
        <div className="about-tabs-head">
          <div className="about-tabs-title-box rv in">
            <span className="eyebrow">Enterprise Overview</span>
            <h2>
              Manufacturing & supplying <em>world-class tea machinery</em> for high-yield estates.
            </h2>
          </div>
          <div className="about-tabs-nav-box rv in">
            {/* Pill Navigation Bar */}
            <div className="about-tab-nav" role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={activeTab === tab.key}
                  className={cn("about-tab-pill", activeTab === tab.key && "active")}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Unified Premium Split Showcase Card */}
        <div className="about-showcase-card rv in">
          <div className="about-showcase-grid">
            {/* Left Content Column */}
            <div className="about-showcase-content">
              <div className="about-showcase-meta">
                <span className="about-chip-badge">{current.badge}</span>
                <span className="about-eyebrow-text">{current.eyebrow}</span>
              </div>

              <h3 className="about-showcase-heading">{current.heading}</h3>

              <p className="about-showcase-text">{current.leadText}</p>

              <div className="about-showcase-footer">
                <div className="about-stat-pill">
                  <span className="about-stat-num">{current.highlightStat.number}</span>
                  <span className="about-stat-label">{current.highlightStat.label}</span>
                </div>

                <Link className="btn btn-ink" href={current.ctaHref}>
                  <span>{current.ctaText}</span>
                  <span className="circ">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h13M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Visual Image Column */}
            <div className="about-showcase-visual">
              <ImageWithFallback
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 980px) 100vw, 45vw"
                className="about-showcase-img"
              />
              <div className="about-visual-overlay" aria-hidden="true" />
              <div className="about-visual-tag">
                <span>{tabs.find((t) => t.key === activeTab)?.label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
