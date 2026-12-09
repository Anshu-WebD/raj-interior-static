"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { images } from "@/lib/data";
import { Lines, Reveal, PillLink, ease } from "./motion";

export default function Dream() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const leftY = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  const rightY = useTransform(scrollYProgress, [0, 1], [140, -80]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 270]);
  const leftRot = useTransform(scrollYProgress, [0, 1], [-8, 6]);
  const rightRot = useTransform(scrollYProgress, [0, 1], [8, -6]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9]);
  const sparkleScale = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const shown = { clipPath: "inset(0% 0% 0% 0%)" };

  return (
    <section className="dream" ref={ref}>
      <motion.div
        className="dream-img dream-left"
        style={{ y: leftY, rotate: leftRot, scale: imgScale }}
        initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
        animate={inView ? shown : undefined}
        transition={{ duration: 1.4, ease }}
      >
        <Image src={images.dreamLeft} alt="Contemporary home exterior" fill sizes="30vw" />
      </motion.div>
      <motion.div
        className="dream-img dream-right"
        style={{ y: rightY, rotate: rightRot, scale: imgScale }}
        initial={{ clipPath: "inset(0% 0% 0% 100%)" }}
        animate={inView ? shown : undefined}
        transition={{ duration: 1.4, ease, delay: 0.15 }}
      >
        <Image src={images.dreamRight} alt="Modern home with timber and dark facade" fill sizes="30vw" />
      </motion.div>

      <div className="dream-center">
        <motion.span className="sparkle" style={{ rotate: spin, scale: sparkleScale }} aria-hidden="true">✦</motion.span>
        <Lines
          className="display dream-title"
          lines={[<>If you can <em>dream it</em>,</>, <>we can <em>build it.</em></>]}
        />
        <Reveal delay={0.2}>
          <p className="dream-text">
            Since 2005 we have brought a practical, personal approach to every project — pairing sound
            engineering with thoughtful design to deliver homes, offices and commercial spaces built to last.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <PillLink href="#contact">Get in touch</PillLink>
        </Reveal>
      </div>
    </section>
  );
}
