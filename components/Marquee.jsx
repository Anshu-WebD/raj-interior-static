"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { marqueeRows } from "@/lib/data";

function Row({ items, x }) {
  // Repeat the items so the row is always wider than the screen
  const repeated = [...items, ...items, ...items];
  return (
    <motion.div className="marquee-row" style={{ x }}>
      {repeated.map((it, i) => (
        <span className="marquee-item" key={i}>
          <span className={it.em ? "em" : ""}>{it.word}</span>
          <span className="marquee-pic">
            <Image src={it.img} alt="" fill sizes="160px" />
          </span>
        </span>
      ))}
    </motion.div>
  );
}

/** Two rows of large type that slide in opposite directions as you scroll. */
export default function Marquee() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-28%", "0%"]);
  const skew = useTransform(scrollYProgress, [0, 0.5, 1], [-4, 0, 4]);

  return (
    <section className="marquee" ref={ref} aria-label="Our services">
      <motion.div style={{ skewY: skew }}>
        <Row items={marqueeRows[0]} x={x1} />
        <Row items={marqueeRows[1]} x={x2} />
      </motion.div>
    </section>
  );
}
