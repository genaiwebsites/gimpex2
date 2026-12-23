import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore the Gimpex Overseas Pvt. Ltd. archive of tea factory commissioning photos, EEPC export award trophies, ISO certifications, and international client appreciation letters.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="pbanner">
        <div className="pbanner-card imgbox rv in relative">
          <ImageWithFallback
            src="/images/banners/gimpex-fabrication-bay.jpg"
            alt="Precision machined stainless-steel tea dryer drums and helical grooved rollers in fabrication bay"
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
                <span>Gallery</span>
              </div>
              <h1>
                In the field.
                <br />
                <em>And on the record.</em>
              </h1>
              <p className="lede">
                Factory commissioning photographs, EEPC export award trophies, ISO{" "}
                <br className="hero-br" />
                quality certifications, and client appreciation letters worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <GalleryGrid />
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <CtaBanner
            eyebrow="See it in person"
            title="The Kolkata works are open to clients by appointment."
            buttonText="Arrange a visit"
            buttonHref="/contact"
          />
        </div>
      </section>
    </>
  );
}
