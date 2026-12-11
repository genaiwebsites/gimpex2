import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Award,
  Building2,
  ArrowRight,
  Linkedin,
} from "@/components/ui/Icons";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ft">
      <div className="ft-in">
        <div className="ft-grid">
          <div>
            <Link className="ft-brand-plate" href="/" aria-label={`${siteConfig.fullName} - Home`}>
              <Image
                src="/images/brand/gimpex-overseas-logo-dark.png"
                alt="Gimpex Overseas Pvt. Ltd. | Tea Machinery Manufacturers & Suppliers"
                width={175}
                height={38}
                className="brand-logo"
              />
            </Link>
            <p className="ft-about">
              Manufacturer and exporter of complete CTC, Green Tea, and Orthodox tea processing machinery for producers across Africa, Asia, and Oceania.
            </p>
            <ul className="ft-creds" aria-label="Certifications and credentials">
              <li>
                <ShieldCheck size={15} strokeWidth={1.7} />
                <span>ISO 9001 Certified Quality System</span>
              </li>
              <li>
                <Award size={15} strokeWidth={1.7} />
                <span>Govt. of India Star Export House</span>
              </li>
              <li>
                <Building2 size={15} strokeWidth={1.7} />
                <span>Established {siteConfig.established} · Kolkata</span>
              </li>
            </ul>
          </div>

          <div>
            <h5>Company</h5>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/clients">Clients ({siteConfig.stats.majorClients})</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h5>Machinery</h5>
            <ul>
              <li><Link href="/products/rotorvane">Rotorvane</Link></li>
              <li><Link href="/products/teaman-ctc">Teaman CTC</Link></li>
              <li><Link href="/products/continuous-fermenting-machine-cfm">Continuous fermenter</Link></li>
              <li><Link href="/products/microwave-dryer-machine">Microwave dryer</Link></li>
              <li><Link href="/products/color-sorter">Colour sorter</Link></li>
              <li className="ft-all-link">
                <Link href="/products">
                  <span>All {siteConfig.stats.productLines} machines</span>
                  <ArrowRight size={13} strokeWidth={2} />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5>Kolkata HQ &amp; Export Desk</h5>
            <ul className="ft-contact-list">
              <li>
                <MapPin size={14} strokeWidth={1.7} />
                <address>
                  {siteConfig.address.street}<br />
                  {siteConfig.address.city} {siteConfig.address.postalCode}, {siteConfig.address.country}
                </address>
              </li>
              <li>
                <Phone size={14} strokeWidth={1.7} />
                <div>
                  <a href={`tel:${siteConfig.contact.phoneRaw}`}>
                    {siteConfig.contact.phone}
                  </a>
                  <span className="ft-subline">
                    {siteConfig.contact.landlines.join(" / ")}
                  </span>
                </div>
              </li>
              <li>
                <Mail size={14} strokeWidth={1.7} />
                <a href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <Clock size={14} strokeWidth={1.7} />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="ft-bot">
          <span>© {currentYear} {siteConfig.name}</span>
          <span className="ft-cin">CIN {siteConfig.cin}</span>
          <div className="ft-soc">
            <a
              href={siteConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} strokeWidth={1.8} />
            </a>
            <a href={siteConfig.socialLinks.email} aria-label="Email">
              <Mail size={15} strokeWidth={1.8} />
            </a>
            <a href={`tel:${siteConfig.contact.phoneRaw}`} aria-label="Call Export Desk">
              <Phone size={15} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
