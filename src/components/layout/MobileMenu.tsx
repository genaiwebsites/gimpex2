"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const mobileLinks = [
  { label: "Home", href: "/", number: "01" },
  { label: "About", href: "/about", number: "02" },
  { label: "Products", href: "/products", number: "03" },
  { label: "Clients", href: "/clients", number: "04" },
  { label: "Gallery", href: "/gallery", number: "05" },
  { label: "Contact", href: "/contact", number: "06" },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      if (prevFocusRef.current) {
        prevFocusRef.current.focus();
        prevFocusRef.current = null;
      }
      return;
    }

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && menuRef.current) {
        const focusable = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      ref={menuRef}
      className={cn("mmenu", isOpen && "open")}
      role="dialog"
      aria-modal={isOpen}
      aria-label="Site navigation"
      aria-hidden={!isOpen}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          marginBottom: "28px",
        }}
      >
        <Link
          href="/"
          onClick={onClose}
          tabIndex={isOpen ? 0 : -1}
          aria-label="Gimpex Overseas Pvt. Ltd. Home"
        >
          <Image
            src="/images/brand/gimpex-overseas-logo-white.png"
            alt="Gimpex Overseas Pvt. Ltd."
            width={140}
            height={32}
            style={{ height: "28px", width: "auto" }}
          />
        </Link>
        <button
          ref={closeBtnRef}
          type="button"
          className="x"
          style={{ position: "static" }}
          aria-label="Close menu"
          tabIndex={isOpen ? 0 : -1}
          onClick={onClose}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      {mobileLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onClose}
          tabIndex={isOpen ? 0 : -1}
        >
          {link.label}
          <i>{link.number}</i>
        </Link>
      ))}
    </div>
  );
};
