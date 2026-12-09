"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { images, stats } from "@/lib/data";
import { Lines, Counter, PillLink, ease } from "./motion";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const imgZoom = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const statsY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const radius = useTransform(scrollYProgress, [0, 1], [32, 64]);

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="container">
        <motion.div
          className="hero-card"
          style={{ scale: cardScale, borderRadius: radius }}
          initial={{ clipPath: "inset(8% 5% 8% 5% round 40px)", opacity: 0 }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 }}
          transition={{ duration: 1.5, ease }}
        >
          <motion.div className="hero-img" style={{ y: imgY, scale: imgZoom }}>
            <motion.div
              className="fill"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.2, ease }}
            >
              <Image src={images.hero} alt="Modern residential building at dusk" fill priority sizes="(max-width: 900px) 100vw, 60vw" />
            </motion.div>
          </motion.div>

          <motion.div className="hero-content" style={{ y: textY, opacity: textOpacity }}>
            <motion.p
              className="eyebrow light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1, ease }}
            >
              Construction · Interiors · Development — Since 2005
            </motion.p>
            <Lines
              as="h1"
              immediate
              delay={0.5}
              className="display hero-title"
              lines={["Building Spaces", <>with <em>Modern</em></>, "Precision"]}
            />
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 1, ease }}
            >
              <PillLink href="#projects" variant="light">Explore our work</PillLink>
              <a href="#contact" className="link-light">Get a free consultation →</a>
            </motion.div>
          </motion.div>

          <motion.div className="hero-stats" style={{ y: statsY }}>
            <motion.div
              className="hero-stats-inner"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 1, ease }}
            >
            {stats.map((s) => (
              <div className="glass-stat" key={s.label}>
                <b>{s.plain ? s.value : <Counter to={s.value} suffix={s.suffix} />}</b>
                <span>{s.label}</span>
              </div>
            ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
