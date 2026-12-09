"use client";

/*
  Scroll-controlled animation primitives.
  Everything here is "scrubbed": progress is tied to the scroll position,
  so animations play forward when scrolling down and reverse when scrolling up.
*/

import {
  motion,
  useInView,
  animate,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";

export const ease = [0.22, 1, 0.36, 1];

// Element enters: from the moment its top hits the bottom of the screen
// until its top reaches ~55% of the screen height.
const ENTER = ["start 0.95", "start 0.55"];
const startFor = (delay) => Math.min(delay * 1.5, 0.6);

/** Fade, rise and un-blur, scrubbed by scroll. */
export function Reveal({ view, ...props }) {
  return view ? <ViewReveal {...props} /> : <ScrollReveal {...props} />;
}

/** Plays once when it comes into view — for content inside pinned (sticky) sections,
    which stops moving on screen and so cannot be driven by its own scroll position. */
function ViewReveal({ children, delay = 0, y = 40, blur = 6, className, as = "div" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </M>
  );
}

function ScrollReveal({ children, delay = 0, y = 60, blur = 6, className, as = "div", offset = ENTER }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const p = useTransform(scrollYProgress, [startFor(delay), 1], [0, 1]);
  const ty = useTransform(p, [0, 1], [y, 0]);
  const opacity = useTransform(p, [0, 0.7], [0, 1]);
  const b = useTransform(p, [0, 1], [blur, 0]);
  const filter = useMotionTemplate`blur(${b}px)`;
  const M = motion[as];
  return (
    <M ref={ref} className={className} style={reduce ? undefined : { y: ty, opacity, filter }}>
      {children}
    </M>
  );
}

/* ---------- Headlines: lines rise from behind a mask ---------- */

function ScrollLine({ children, progress, i, n }) {
  const s = (i / n) * 0.45;
  const y = useTransform(progress, [s, s + 0.55], ["115%", "0%"]);
  const rotate = useTransform(progress, [s, s + 0.55], [5, 0]);
  return (
    <span className="line">
      <motion.span className="line-inner" style={{ y, rotate }}>{children}</motion.span>
    </span>
  );
}

function ScrollLines({ lines, as, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.45"] });
  const M = motion[as];
  return (
    <M ref={ref} className={className}>
      {lines.map((line, i) =>
        reduce ? (
          <span className="line" key={i}><span className="line-inner">{line}</span></span>
        ) : (
          <ScrollLine key={i} progress={scrollYProgress} i={i} n={lines.length}>{line}</ScrollLine>
        )
      )}
    </M>
  );
}

/** Intro version used above the fold, plays once on load. */
function IntroLines({ lines, as, className, delay, onView }) {
  const M = motion[as];
  const trigger = onView
    ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } }
    : { animate: "show" };
  return (
    <M className={className} initial="hidden" {...trigger} transition={{ staggerChildren: 0.12, delayChildren: delay }}>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <motion.span
            className="line-inner"
            variants={{ hidden: { y: "115%", rotate: 5 }, show: { y: "0%", rotate: 0 } }}
            transition={{ duration: 1.2, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </M>
  );
}

export function Lines({ lines, as = "h2", className, delay = 0, immediate = false, view = false }) {
  return immediate || view ? (
    <IntroLines lines={lines} as={as} className={className} delay={delay} onView={view} />
  ) : (
    <ScrollLines lines={lines} as={as} className={className} />
  );
}

/* ---------- Words that light up one by one ---------- */

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return <motion.span style={{ opacity, y, display: "inline-block" }}>{children}&nbsp;</motion.span>;
}

export function ScrubText({ text, className, as = "p", offset = ["start 0.85", "end 0.45"] }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const words = text.split(" ");
  const M = motion[as];
  if (reduce) return <M className={className}>{text}</M>;
  return (
    <M ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </M>
  );
}

/* ---------- Images: wipe up, settle and drift ---------- */

export function ImageReveal({ src, alt, className = "", sizes = "50vw", priority, delay = 0, parallax = 6, children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start 1", "start 0.4"] });
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const s = startFor(delay);
  const inset = useTransform(enter, [s, 1], [100, 0]);
  const clipPath = useMotionTemplate`inset(${inset}% 0% 0% 0% round 26px)`;
  const scale = useTransform(enter, [s, 1], [1.4, 1.14]);
  const y = useTransform(pass, [0, 1], [`-${parallax}%`, `${parallax}%`]);
  return (
    <motion.div ref={ref} className={`media ${className}`} style={reduce ? undefined : { clipPath }}>
      <motion.div className="media-inner" style={reduce ? undefined : { scale, y }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      </motion.div>
      {children}
    </motion.div>
  );
}

/* ---------- Small pieces ---------- */

export function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, { duration: 1.8, ease, onUpdate: (v) => (node.textContent = Math.round(v) + suffix) });
    return () => controls.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export function Arrow({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 12L12 4M5 4h7v7" />
    </svg>
  );
}

export function PillLink({ href, children, variant = "dark", className = "" }) {
  return (
    <a href={href} className={`pill pill-${variant} ${className}`}>
      <span>{children}</span>
      <span className="pill-icon"><Arrow size={14} /></span>
    </a>
  );
}

/** Smooth-scroll to a pixel position, using Lenis when it is running. */
export function scrollToY(top) {
  if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1.2 });
  else window.scrollTo({ top, behavior: "smooth" });
}
