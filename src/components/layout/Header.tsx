"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

import Image from "next/image";

interface HeaderProps {
  onOpenMobileMenu: () => void;
  isSolid?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn("hd", scrolled && "scrolled")}>
      <div className="hd-in">
        <Link className="brand" href="/" aria-label={`${siteConfig.fullName} - Home`}>
          <div className="brand-logo-wrap">
            <Image
              src="/images/brand/gimpex-overseas-logo-dark.png"
              alt="Gimpex Overseas Pvt. Ltd. | Tea Machinery Manufacturers & Suppliers"
              width={185}
              height={40}
              priority
              className="brand-logo"
            />
          </div>
        </Link>

        <nav className="nav" aria-label="Primary">
          {siteConfig.navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(isActive && "active")}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link className="btn btn-hd" href="/contact">
          <span>Contact us</span>
          <svg
            className="btn-arr"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h13M12 5l7 7-7 7" />
          </svg>
        </Link>

        <button
          className="burger"
          aria-label="Open menu"
          onClick={onOpenMobileMenu}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  );
};
