"use client";

import { useEffect, useState } from "react";
import { company, services, waLink } from "@/lib/data";
import { Arrow } from "./Arrow";
import { WhatsAppIcon } from "./Icons";

const field =
  "w-full rounded-[14px] border border-line bg-bg px-4 py-3.5 text-base text-ink outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15";
const label = "flex flex-col gap-1.5 text-[13px] font-medium text-muted";

/*
  Static site, so there is no server to receive the form.
  On submit it opens WhatsApp with the enquiry already written out.
  To collect enquiries by email instead, point it at Formspree or Web3Forms.
  A ?service=… link (from a service page) pre-selects the service.
*/
export default function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState("");

  useEffect(() => {
    const valid = (s) => s && services.some((x) => x.title === s);
    // From a link such as /contact/?service=Renovation
    const q = new URLSearchParams(window.location.search).get("service");
    if (valid(q)) setService(q);
    // From a service card on the same page (<a data-service="…" href="/#contact">)
    const onClick = (e) => {
      const s = e.target.closest?.("a[data-service]")?.dataset.service;
      if (!valid(s)) return;
      setService(s);
      // Scroll even when the address already ends in #contact
      setTimeout(() => document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "Hi RDS Buildtech, I would like a quote.",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Service: ${f.get("service")}`,
      f.get("location") && `Location: ${f.get("location")}`,
      f.get("message") && `Details: ${f.get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener");
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="rounded-[30px] border border-line bg-white p-[clamp(24px,4vw,44px)]">
      <h2 className="mb-1.5 font-serif text-[32px] leading-tight">Get a free quote</h2>
      <p className="mb-7 text-sm text-muted">Tell us about your project and we will get back to you to discuss it.</p>
      <div className="mb-7 grid gap-4 sm:grid-cols-2">
        <label className={label}>Full name<input name="name" autoComplete="name" required className={field} /></label>
        <label className={label}>Phone<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={field} /></label>
        <label className={label}>
          Service needed
          <select name="service" required value={service} onChange={(e) => setService(e.target.value)} className={field}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => <option key={s.id}>{s.title}</option>)}
            <option>Not sure yet</option>
          </select>
        </label>
        <label className={label}>Site location<input name="location" placeholder="Area, Delhi" className={field} /></label>
        <label className={`${label} sm:col-span-2`}>
          Project details (optional)
          <textarea name="message" rows={4} placeholder="Plot size, floors, budget, timeline…" className={`${field} resize-y`} />
        </label>
      </div>
      <button type="submit" className="pill pill-dark">
        <span className="flex items-center gap-2"><WhatsAppIcon size={16} /> Send enquiry on WhatsApp</span>
        <span className="pill-icon"><Arrow size={14} /></span>
      </button>
      <p className="mt-4 text-sm text-muted" role="status">
        {sent ? (
          <span className="font-medium text-accent">WhatsApp opened with your enquiry. Press send there and we will reply soon.</span>
        ) : (
          <>Prefer email? <a href={`mailto:${company.email}`} className="text-ink underline underline-offset-4">{company.email}</a></>
        )}
      </p>
    </form>
  );
}
