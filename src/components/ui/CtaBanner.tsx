import React from "react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/siteConfig";
import { Phone, Mail, Clock } from "@/components/ui/Icons";

interface CtaBannerProps {
  eyebrow?: string;
  title: string;
  buttonText?: string;
  buttonHref?: string;
  className?: string;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  eyebrow = "Start a project",
  title,
  buttonText = "Talk to our engineering desk",
  buttonHref = "/contact",
  className,
}) => {
  return (
    <div className={cn("cta rv in", className)}>
      <div className="cta-main">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <div className="cta-meta">
          <Clock size={13} strokeWidth={1.8} />
          <span>Kolkata Works &amp; Export Desk · {siteConfig.contact.hours}</span>
        </div>
      </div>

      <div className="cta-actions">
        <Button variant="lime" href={buttonHref}>
          {buttonText}
        </Button>
        <div className="cta-direct">
          <a href={`tel:${siteConfig.contact.phoneRaw}`}>
            <Phone size={13} strokeWidth={1.8} />
            <span>{siteConfig.contact.phone}</span>
          </a>
          <a href={`mailto:${siteConfig.contact.email}`}>
            <Mail size={13} strokeWidth={1.8} />
            <span>{siteConfig.contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
