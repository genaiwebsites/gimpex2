"use client";

import React, { useRef, useState } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CountrySelect } from "@/components/ui/CountrySelect";
import { siteConfig } from "@/data/siteConfig";
import { CheckCircle2 } from "@/components/ui/Icons";

const machineryOptions = [
  "Complete CTC line",
  "Complete orthodox line",
  "Rotorvane",
  "Teaman CTC",
  "Continuous fermenting machine",
  "Microwave dryer",
  "Vibro fluid bed dryer",
  "Colour sorter",
  "Tea bag machine",
  "Spares & service",
  "Other (to discuss)",
];

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    machinery: machineryOptions[0],
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [countryError, setCountryError] = useState<string | null>(null);
  const countryTriggerRef = useRef<HTMLButtonElement | null>(null);

  const updateField = <K extends keyof typeof formData>(
    key: K,
    value: (typeof formData)[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (submitted) setSubmitted(false);
    if (errorMessage) setErrorMessage(null);
    if (key === "country" && value) setCountryError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);
    setErrorMessage(null);

    if (!formData.country.trim()) {
      setCountryError("Please select your country.");
      countryTriggerRef.current?.focus();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setErrorMessage(
          data?.error ||
            `Could not submit your enquiry right now. Reach us directly at ${siteConfig.contact.email}.`
        );
        return;
      }

      setSubmitted(true);
      setCountryError(null);
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        country: "",
        machinery: machineryOptions[0],
        message: "",
      });
    } catch {
      setErrorMessage(
        `Network error sending your enquiry. Please check your connection or email ${siteConfig.contact.email}.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="cform rv in" onSubmit={handleSubmit}>
      <div>
        <span className="eyebrow">Enquiry form</span>
        <h3 style={{ marginTop: "12px", fontSize: "22px" }}>
          Tell us about your project
        </h3>
      </div>

      <div className="frow">
        <div className="fld">
          <label htmlFor="f1">Your name</label>
          <input
            id="f1"
            type="text"
            placeholder="Full name"
            required
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
          />
        </div>
        <div className="fld">
          <label htmlFor="f2">Company or estate</label>
          <input
            id="f2"
            type="text"
            placeholder="Estate or factory name"
            value={formData.company}
            onChange={(e) => updateField("company", e.target.value)}
          />
        </div>
      </div>

      <div className="frow">
        <div className="fld">
          <label htmlFor="f3">Email</label>
          <input
            id="f3"
            type="email"
            placeholder="you@company.com"
            required
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
        </div>
        <div className="fld">
          <label htmlFor="f4">Phone</label>
          <input
            id="f4"
            type="tel"
            placeholder="+00 000 000 0000"
            value={formData.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
        </div>
      </div>

      <div className="frow">
        <div className="fld">
          <label htmlFor="f5">Country</label>
          <CountrySelect
            id="f5"
            value={formData.country}
            onChange={(name) => updateField("country", name)}
            required
            invalid={Boolean(countryError)}
            describedBy={countryError ? "f5-error" : undefined}
            triggerRef={countryTriggerRef}
          />
          {countryError && (
            <p id="f5-error" className="fld-err" role="alert">
              {countryError}
            </p>
          )}
        </div>
        <div className="fld">
          <label htmlFor="f6">Machinery of interest</label>
          <select
            id="f6"
            value={formData.machinery}
            onChange={(e) => updateField("machinery", e.target.value)}
          >
            {machineryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="fld">
        <label htmlFor="f7">Project brief</label>
        <textarea
          id="f7"
          placeholder="Estate size, current setup, target throughput, and timeline"
          value={formData.message}
          onChange={(e) => updateField("message", e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
        <Button variant="ink" type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send enquiry"}
        </Button>
        <span className="small">We reply within 24 hours, Monday to Saturday.</span>
      </div>

      {errorMessage && (
        <div className="err-note" role="alert">
          <AlertCircle size={20} strokeWidth={2} style={{ flexShrink: 0 }} />
          <span>{errorMessage}</span>
        </div>
      )}

      {submitted && (
        <div className="ok-note show" role="status">
          <CheckCircle2 size={20} strokeWidth={2} style={{ color: "var(--lime-bright)", flexShrink: 0 }} />
          <span>Thank you. The engineering desk will be in touch shortly.</span>
        </div>
      )}
    </form>
  );
};
