"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { images } from "@/lib/data";
import { Lines, Reveal, PillLink } from "./motion";

export default function Interiors() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [80, 32]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(pass, [0, 1], ["-8%", "8%"]);

  return (
    <section className="interiors" ref={ref}>
      <div className="container">
        <motion.div className="interiors-card" style={{ scale, borderRadius: radius }}>
          <motion.div className="fill" style={{ scale: imgScale, y: imgY }}>
            <Image src={images.interiors} alt="Contemporary living room interior" fill sizes="100vw" />
          </motion.div>
          <div className="interiors-content">
            <Lines className="display h2 light" lines={["Interiors that", <>feel <em>timeless.</em></>]} />
            <Reveal delay={0.2}>
              <p>
                From space planning to the final finish, we design and execute residential, office and commercial
                interiors with hand-picked materials and meticulous detailing.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <PillLink href="#projects" variant="light">View projects</PillLink>
            </Reveal>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
