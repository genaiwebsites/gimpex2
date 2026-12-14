import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ClientDirectory } from "@/components/clients/ClientDirectory";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const metadata: Metadata = {
  title: "Clients",
  description: "66 major clients across twenty countries run Gimpex machinery.",
};

export default function ClientsPage() {
  return (
    <>
      <section className="pbanner">
        <div className="pbanner-card imgbox rv in relative">
          <ImageWithFallback
            src="/images/banners/gimpex-clients-estates-hero.jpg"
            alt="Commercial steel tea processing factory complex with loading containers surrounded by twilight highland tea estate terraces"
            fill
            priority
            unoptimized
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <div className="pbanner-blur-layer" aria-hidden="true" />
          <div className="pbanner-in">
            <div className="container">
              <div className="crumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span>Clients</span>
              </div>
              <h1>
                66 major clients.
                <br />
                <em>Twenty tea-producing countries.</em>
              </h1>
              <p className="lede">
                From KTDA in Kenya to Tata Tea in India.{" "}
                <br className="hero-br" />
                The estates and factories running Gimpex machinery across Africa, Asia, and Oceania.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <ClientDirectory />
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <CtaBanner
            eyebrow="Join the list"
            title="A new estate, a new factory, a new line: same engineering desk."
            buttonText="Start a conversation"
            buttonHref="/contact"
          />
        </div>
      </section>
    </>
  );
}
