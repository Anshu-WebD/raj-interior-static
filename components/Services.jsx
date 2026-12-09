"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { services } from "@/lib/data";
import { Lines, Reveal, PillLink, Arrow, ease, scrollToY } from "./motion";

const pad = (n) => String(n + 1).padStart(2, "0");
const n = services.length;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// Part of the pinned scroll used for sliding (a little hold at each end)
const RANGE = [0.06, 0.94];

/*
  Desktop: the section pins and vertical scroll slides the cards sideways.
  Small screens / reduced motion: a normal swipeable slider with arrows.
*/
export default function Services() {
  const reduce = useReducedMotion();
  const section = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);

  const [pinned, setPinned] = useState(false);
  const [dist, setDist] = useState(0);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [maxIndex, setMaxIndex] = useState(n - 1);

  useEffect(() => {
    const measure = () => {
      const card = track.current?.firstElementChild;
      if (!card || !viewport.current) return;
      const gap = parseFloat(getComputedStyle(track.current).columnGap) || 0;
      const s = card.offsetWidth + gap;
      const visible = Math.max(1, Math.floor((viewport.current.offsetWidth + gap) / s));
      setStep(s);
      setMaxIndex(Math.max(0, n - visible));
      setDist(Math.max(0, track.current.scrollWidth - viewport.current.offsetWidth));
      setPinned(window.innerWidth > 1000 && !reduce);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, RANGE, [0, -dist]);
  const bar = useTransform(scrollYProgress, RANGE, [1 / n, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!pinned) return;
    const p = clamp((v - RANGE[0]) / (RANGE[1] - RANGE[0]), 0, 1);
    setIndex(Math.round(p * (n - 1)));
  });

  const go = (i) => {
    if (pinned) {
      i = clamp(i, 0, n - 1);
      const el = section.current;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const p = RANGE[0] + (i / (n - 1)) * (RANGE[1] - RANGE[0]);
      scrollToY(top + p * (el.offsetHeight - window.innerHeight));
    } else {
      setIndex(clamp(i, 0, maxIndex));
    }
  };

  const trackProps = pinned
    ? { style: { x } }
    : {
        animate: { x: -index * step },
        transition: { duration: 0.9, ease },
        drag: "x",
        dragConstraints: { left: -maxIndex * step, right: 0 },
        dragElastic: 0.12,
        onDragEnd: (_, info) => {
          if (info.offset.x < -60 || info.velocity.x < -400) go(index + 1);
          else if (info.offset.x > 60 || info.velocity.x > 400) go(index - 1);
          else go(index);
        },
      };

  return (
    <section
      className={`services ${pinned ? "is-pinned" : "section"}`}
      id="services"
      ref={section}
      style={pinned ? { height: `calc(100vh + ${Math.round(dist * 1.7)}px)` } : undefined}
    >
      <div className="services-sticky">
        <div className="container services-grid">
          <div className="services-intro">
            <div className="counter-row">
              <span className="counter-active">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={index}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {pad(index)}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="counter-line">
                {pinned ? (
                  <motion.i style={{ scaleX: bar }} />
                ) : (
                  <motion.i animate={{ scaleX: (index + 1) / n }} transition={{ duration: 0.8, ease }} />
                )}
              </span>
              <span className="counter-rest">
                {services.map((_, i) => (
                  <button key={i} onClick={() => go(i)} className={i === index ? "on" : ""} aria-label={`Go to service ${i + 1}`}>
                    {pad(i)}
                  </button>
                ))}
              </span>
            </div>

            <Reveal view>
              <p className="muted intro-copy">
                Five integrated services, one accountable team — taking your project from the first drawing to the final handover.
              </p>
            </Reveal>

            <div className="intro-bottom">
              <Reveal view><span className="slash">/Services</span></Reveal>
              <Lines view className="h2" lines={["Everything you", "need, under", <em key="e">one roof.</em>]} />
              <Reveal view delay={0.2}>
                <PillLink href="#contact">Start today</PillLink>
              </Reveal>
            </div>
          </div>

          <div className="slider" ref={viewport}>
            <motion.div className="slider-track" ref={track} {...trackProps}>
              {services.map((s, i) => (
                <article className={`svc-card ${i === index ? "active" : ""}`} key={s.title}>
                  <Image src={s.img} alt={s.title} fill sizes="(max-width: 700px) 85vw, 400px" draggable={false} />
                  <div className="svc-top">
                    <h3>{s.title}-<em>{s.accent}</em></h3>
                    <span>Our<br />Services</span>
                  </div>
                  <div className="svc-bottom">
                    <h4>{s.sub}</h4>
                    <p>{s.desc}</p>
                    <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    <a href="#contact" className="svc-more">Learn more <span><Arrow size={12} /></span></a>
                  </div>
                  <span className="svc-num" aria-hidden="true">{pad(i)}</span>
                </article>
              ))}
            </motion.div>

            <div className="slider-nav">
              <button onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous service">←</button>
              <button
                onClick={() => go(index + 1)}
                disabled={index >= (pinned ? n - 1 : maxIndex)}
                aria-label="Next service"
                className="dark"
              >
                →
              </button>
              {pinned && <span className="scroll-hint">Scroll to explore</span>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
