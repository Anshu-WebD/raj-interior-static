"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { PhoneIcon } from "./Icons";
import { company, nav } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3">
        <div
          className={`wrap flex h-[60px] items-center justify-between gap-6 rounded-full border bg-white/90 py-0 pr-2 pl-5 backdrop-blur-md transition-shadow duration-300 max-sm:mx-3 max-sm:w-auto max-sm:px-2 max-sm:pl-4 ${
            scrolled && !open ? "border-line shadow-[0_8px_30px_rgba(0,0,0,0.08)]" : "border-line/60"
          }`}
          style={{ maxWidth: "min(1408px, calc(100% - 24px))" }}
        >
          <Link href="/" aria-label="RDS Buildtech home" onClick={close} className="relative z-[60]">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 text-sm font-medium lg:flex" aria-label="Primary">
            {nav.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 transition-colors hover:bg-sand">{l.label}</Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a href={company.phoneHref} className="flex items-center gap-2 text-sm font-medium hover:text-accent">
              <PhoneIcon size={16} /> {company.phone}
            </a>
            <Link href="/#contact" className="btn-dark">Get a free quote</Link>
          </div>

          <button
            className={`relative z-[60] grid size-11 place-items-center rounded-full lg:hidden bg-ink`}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className={`absolute h-[1.6px] w-[18px] transition-transform duration-300 ${open ? "rotate-45 bg-white" : "-translate-y-[4px] bg-white"}`} />
            <span className={`absolute h-[1.6px] w-[18px] transition-transform duration-300 ${open ? "-rotate-45 bg-white" : "translate-y-[4px] bg-white"}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[45] flex flex-col justify-center bg-ink px-[clamp(18px,4vw,48px)] pt-20 text-white transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {nav.map((l) => (
          <Link key={l.href} href={l.href} onClick={close} className="border-b border-white/10 py-2 font-serif text-[44px]">
            {l.label}
          </Link>
        ))}
        <a href={company.phoneHref} className="mt-8 flex items-center gap-2 text-lg text-white/80">
          <PhoneIcon size={18} /> {company.phone}
        </a>
      </div>
    </>
  );
}
