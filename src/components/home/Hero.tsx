"use client";

import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { StatBar } from "./StatBar";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const Hero: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);
  const heroCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (heroCardRef.current) {
            const rect = heroCardRef.current.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
              const scrolled = Math.max(0, -rect.top);
              setOffsetY(scrolled * 0.18);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="hero">
      <div ref={heroCardRef} className="hero-card imgbox rv in">
        <div
          className="hero-parallax-layer"
          style={{
            transform: `translate3d(0, ${offsetY}px, 0)`,
          }}
        >
          <div className="hero-kenburns-wrap">
            <ImageWithFallback
              src="/images/hero/gimpex-ctc-plant-hero.jpg"
              alt="Industrial stainless-steel CTC and rotorvane tea processing machinery inside a modern manufacturing facility"
              fill
              priority
              unoptimized
              className="hero-bg-img"
              sizes="100vw"
            />
          </div>
        </div>

        <div className="hero-blur-layer" aria-hidden="true" />

        <div className="hero-inner">
          <div className="container">
            <div className="hero-grid">
              <div>
                <span className="eyebrow">
                  The Tea Machinery People · Tea Leaf to Tea
                </span>
                <h1>
                  Quality tea machinery.
                  <br />
                  <em>Manufactured, supplied and commissioned.</em>
                </h1>
                <p className="hero-sub">
                  Gimpex Overseas Pvt. Ltd. manufactures and supplies CTC, Green Tea, and Orthodox processing machinery from Kolkata.{" "}
                  <br className="hero-br" />
                  Trusted by tea estates in more than twenty countries.
                </p>
                <div className="hero-cta">
                  <Button variant="lime" href="/products">
                    Explore our machines
                  </Button>
                  <Button variant="ghost" arrow={false} href="/contact">
                    Talk to our team
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <StatBar />
    </section>
  );
};
