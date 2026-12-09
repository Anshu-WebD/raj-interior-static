"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { company, services } from "@/lib/data";
import { Lines, Reveal, Arrow, ease } from "./motion";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // Front-end only: connect this to an email service, CRM or API route before launch.
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section className="contact section" id="contact">
      <div className="container contact-grid">
        <div>
          <Reveal><span className="slash">/Contact</span></Reveal>
          <Lines className="h2" lines={["Let's talk about", <em key="c">your project.</em>]} />
          <Reveal delay={0.2}>
            <p className="muted contact-lead">
              Share a few details and our team will get back to you to discuss scope, timelines and next steps.
            </p>
          </Reveal>
          <div className="info">
            {[
              ["Phone", company.phone, `tel:${company.phone.replace(/\s/g, "")}`],
              ["Email", company.email, `mailto:${company.email}`],
              ["Office", company.address],
            ].map(([k, v, href], i) => (
              <Reveal key={k} delay={0.1 * i} className="info-row">
                <small>{k}</small>
                {href ? <a href={href}>{v}</a> : <span>{v}</span>}
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15}>
          <form className="form" onSubmit={onSubmit}>
            <h3>Send an enquiry</h3>
            <div className="form-grid">
              <label>Full name<input name="name" autoComplete="name" required /></label>
              <label>Phone<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required /></label>
              <label className="full">Email<input name="email" type="email" autoComplete="email" /></label>
              <label className="full">
                I&apos;m interested in
                <select name="service" defaultValue={services[0].title}>
                  {services.map((s) => <option key={s.title}>{s.title}</option>)}
                </select>
              </label>
              <label className="full">
                Project details
                <textarea name="message" rows={4} placeholder="Location, size, budget, timeline…" />
              </label>
            </div>
            <button type="submit" className="pill pill-dark">
              <span>Submit enquiry</span>
              <span className="pill-icon"><Arrow size={14} /></span>
            </button>
            <AnimatePresence>
              {sent && (
                <motion.p
                  className="form-note"
                  role="status"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                >
                  Thank you! Our team will contact you shortly.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
