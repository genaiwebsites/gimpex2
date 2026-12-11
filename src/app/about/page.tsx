import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { milestones } from "@/data/milestones";
import { siteConfig } from "@/data/siteConfig";
import { StatCounter } from "@/components/ui/StatCounter";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const metadata: Metadata = {
  title: "About",
  description: "A Kolkata manufacturer and exporter of tea processing machinery since 1995, supplying tea producers across Africa, Asia and Oceania.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pbanner">
        <div className="pbanner-card imgbox rv in relative">
          <ImageWithFallback
            src="/images/about/gimpex-misty-tea-estate.jpg"
            alt="Misty highland tea estate slopes and deep green plantations at twilight"
            fill
            priority
            unoptimized
            sizes="(max-width: 1280px) 100vw, 1440px"
          />
          <div className="pbanner-blur-layer" aria-hidden="true" />
          <div className="pbanner-in">
            <div className="container">
              <div className="crumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span>About</span>
              </div>
              <h1>
                A Kolkata enterprise.
                <br />
                <em>Global tea machinery manufacturer &amp; exporter.</em>
              </h1>
              <p className="lede">
                Operating from Kolkata since 1995 as an ISO 9001-certified Star Export House.{" "}
                <br className="hero-br" />
                Supplying CTC, Green Tea, and Orthodox machinery to producers in twenty countries.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="statement rv in">
            <div className="statement-head">
              <span className="eyebrow">Our story</span>
              <p className="big">
                Gimpex Overseas Pvt. Ltd. began where trust in machinery usually begins: a solid relationship with the right manufacturers, and customers who{" "}
                <em>could not afford a machine that failed mid-season.</em>
              </p>
              <div className="statement-meta">
                <span>Est. 1995 · Kolkata</span>
                <span>ISO 9001 · Govt. of India Star Export House</span>
              </div>
            </div>

            <div className="statement-cols">
              <div className="statement-col">
                <h3>1995–1999 · Early Exports &amp; Manufacturing</h3>
                <p className="small">
                  Gimpex commenced in 1995, and export orders followed within two years: two CTC lines for Rwenzori Commodities in Uganda (1996–97), a turnkey tea factory for Katiyo Tea Estates in Zimbabwe (1998) and two CTC lines at Ha Hoa in Vietnam (1998–99). In 1999 the company began manufacturing the SuperScan colour sorter for orthodox tea.
                </p>
              </div>

              <div className="statement-col">
                <h3>Global Expansion · Africa &amp; Asia</h3>
                <p className="small">
                  Since then the order book has widened across Africa and Asia: complete CTC lines in Indonesia, China, Myanmar, Sri Lanka, Congo and Vietnam, an orthodox and green tea line for OCIR THE in Rwanda, and, in recent years, Rotorvanes, vibro fluid bed dryers and over a hundred colour sorters.
                </p>
              </div>
            </div>
          </div>

          <div className="statbar rv in" style={{ marginTop: "18px" }}>
            <div>
              <b><StatCounter value={siteConfig.stats.yearsOfExperience} delay={0} /></b>
              <span>Years in business</span>
            </div>
            <div>
              <b><StatCounter value={siteConfig.stats.exportAwards} delay={100} /></b>
              <span>EEPC export awards</span>
            </div>
            <div>
              <b><StatCounter value={siteConfig.stats.majorClients} delay={200} /></b>
              <span>Major clients</span>
            </div>
            <div>
              <b><StatCounter value={siteConfig.stats.countriesExportedTo} delay={300} /></b>
              <span>Countries served</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="split">
            <div className="split-bd rv in">
              <span className="eyebrow">Milestones</span>
              <h2 style={{ marginTop: "16px" }}>
                Three decades,{" "}
                <em style={{ fontStyle: "normal", color: "var(--grey)" }}>
                  in brief.
                </em>
              </h2>
              <p className="lede" style={{ marginTop: "16px" }}>
                From a Kolkata start in 1995 to machinery installed across Africa, Asia and Oceania.
              </p>
            </div>
            <div className="split-fig imgbox rv in relative">
              <ImageWithFallback
                src="/images/banners/gimpex-export-dispatch-bay.jpg"
                alt="Industrial export timber shipping crates and dispatch bay prepared for global estate deliveries"
                fill
                unoptimized
                sizes="(max-width: 980px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="tl rvg in" style={{ marginTop: "22px" }}>
            {milestones.map((m) => (
              <div key={m.year} className="tlc">
                <span className="yr">{m.year}</span>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <CtaBanner
            eyebrow="Visit our office"
            title="Our Kolkata office is open to clients by appointment."
            buttonText="Arrange a meeting"
            buttonHref="/contact"
          />
        </div>
      </section>
    </>
  );
}
