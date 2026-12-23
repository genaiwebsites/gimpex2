import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

import { MapPin, Phone, Mail, Clock } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Gimpex Overseas Pvt. Ltd. in Kolkata for tea machinery manufacturing, quotations, spares and engineering support.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pbanner">
        <div className="pbanner-card imgbox rv in relative">
          <ImageWithFallback
            src="/images/banners/gimpex-kolkata-engineering-desk-hero.jpg"
            alt="Kolkata heritage engineering desk with unrolled tea factory floor-plan blueprints, vernier caliper, steaming tea cup, and louvered teak windows at dusk"
            fill
            priority
            quality={88}
            style={{ objectPosition: "center 62%" }}
            sizes="(max-width: 1280px) 100vw, 1440px"
          />
          <div className="pbanner-blur-layer" aria-hidden="true" />
          <div className="pbanner-in">
            <div className="container">
              <div className="crumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span>Contact</span>
              </div>
              <h1>
                Talk to our team.
                <br />
                <em>Direct engineering &amp; export desk.</em>
              </h1>
              <p className="lede">
                A complete new line, a plant upgrade, or a single spare.{" "}
                <br className="hero-br" />
                One enquiry reaches the Kolkata engineering desk directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="cwrap">
            <ContactForm />

            <div className="cside rv in">
              <div className="cbox green">
                <div className="iline">
                  <span className="ic">
                    <MapPin size={20} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="lb">Office &amp; works</div>
                    <div className="vl">
                      {siteConfig.address.street}
                      <br />
                      {siteConfig.address.city} {siteConfig.address.postalCode}, {siteConfig.address.country}
                    </div>
                  </div>
                </div>

                <div className="iline">
                  <span className="ic">
                    <Phone size={20} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="lb">Phone</div>
                    <div className="vl">
                      <a href={`tel:${siteConfig.contact.phoneRaw}`}>
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                    <div className="vl">
                      {siteConfig.contact.landlines.join(" / ")}
                    </div>
                  </div>
                </div>

                <div className="iline">
                  <span className="ic">
                    <Mail size={20} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="lb">Email</div>
                    <div className="vl">
                      <a href={`mailto:${siteConfig.contact.email}`}>
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="iline">
                  <span className="ic">
                    <Clock size={20} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="lb">Hours</div>
                    <div className="vl">{siteConfig.contact.hours}</div>
                  </div>
                </div>
              </div>

              <MapEmbed />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
