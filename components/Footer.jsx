"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { company, nav, services } from "@/lib/data";

const WORD = [..."Raj Interior "].map((c) => ({ c })).concat([..."Buildac"].map((c) => ({ c, em: true })));

function Letter({ c, em, i, progress }) {
  const s = (i / WORD.length) * 0.5;
  const y = useTransform(progress, [s, s + 0.5], ["110%", "0%"]);
  const rotate = useTransform(progress, [s, s + 0.5], [12, 0]);
  const Tag = em ? motion.em : motion.span;
  return <Tag style={{ y, rotate, display: "inline-block" }}>{c === " " ? " " : c}</Tag>;
}

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress: word } = useScroll({ target: ref, offset: ["start 0.6", "end end"] });

  return (
    <footer className="footer" ref={ref}>
      <div className="container">
        <div className="footer-top">
          <div>
            <a href="#top" className="logo light">
              <span className="logo-mark">R</span>
              <span className="logo-text">Raj Interior <b>Buildac</b></span>
            </a>
            <p>Construction · Interiors · Building · Development. Practical, quality-focused solutions since {company.since}.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>{services.map((s) => <li key={s.title}><a href="#services">{s.title}</a></li>)}</ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              {nav.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li>{company.phone}</li>
              <li>{company.email}</li>
              <li>{company.address}</li>
            </ul>
          </div>
        </div>
        <div className="footer-word" aria-hidden="true">
          {WORD.map((l, i) => <Letter key={i} i={i} {...l} progress={word} />)}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {company.legal}. All rights reserved.</span>
          <span>Est. {company.since}</span>
        </div>
      </div>

      {/* WhatsApp — replace number in lib/data.js */}
      <a className="whatsapp" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
        </svg>
      </a>
    </footer>
  );
}
