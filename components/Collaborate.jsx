"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { images, partnerships } from "@/lib/data";
import { Lines, Reveal, PillLink, Arrow } from "./motion";

export default function Collaborate() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.88, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.4], [90, 36]);

  return (
    <section className="collab" id="collaborate" ref={ref}>
      <div className="container">
        <motion.div className="collab-card" style={{ scale, borderRadius: radius }}>
          <motion.div className="collab-bg" style={{ y }}>
            <Image src={images.collab} alt="" fill sizes="100vw" />
          </motion.div>
          <div className="collab-inner">
            <div>
              <Reveal><span className="slash light">/Collaboration</span></Reveal>
              <Lines className="display h2 light" lines={["Own land?", <>Let&apos;s <em>build</em> together.</>]} />
              <Reveal delay={0.2}>
                <p>
                  We partner with landowners, builders and developers on joint development and construction
                  projects — combining your assets with our experience to create lasting value.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <PillLink href="#contact" variant="light">Discuss a partnership</PillLink>
              </Reveal>
            </div>
            <ul className="collab-list">
              {partnerships.map((p, i) => (
                <Reveal as="li" key={p} delay={0.1 * i}>
                  <span>{p}</span>
                  <Arrow size={14} />
                </Reveal>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
