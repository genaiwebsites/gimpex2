import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const metadata: Metadata = {
  title: "Products",
  description: "Seventeen specialised tea machinery systems: withering, maceration, fermentation, drying, sorting, packing, and maintenance.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="pbanner">
        <div className="pbanner-card imgbox rv in relative">
          <ImageWithFallback
            src="/images/banners/gimpex-assam-ctc-tea-line-hero.jpg"
            alt="Senior Indian tea plant engineer inspecting modern brushed stainless-steel and obsidian-navy CTC multi-roller machines processing fresh green tea dhool"
            fill
            priority
            quality={88}
            style={{ objectPosition: "center 54%" }}
            sizes="(max-width: 1280px) 100vw, 1440px"
          />
          <div className="pbanner-blur-layer" aria-hidden="true" />
          <div className="pbanner-in">
            <div className="container">
              <div className="crumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span>Products</span>
              </div>
              <h1>
                Seventeen machines.
                <br />
                <em>One complete processing line.</em>
              </h1>
              <p className="lede">
                Manufactured by Gimpex or supplied as sole distributor, commissioned on-site.{" "}
                <br className="hero-br" />
                Filter by processing stage below or browse our full inventory.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <ProductCatalogue />
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <CtaBanner
            eyebrow="Not sure which unit?"
            title="Send us your throughput and leaf data: we'll size the line."
            buttonText="Get a recommendation"
            buttonHref="/contact"
          />
        </div>
      </section>
    </>
  );
}
