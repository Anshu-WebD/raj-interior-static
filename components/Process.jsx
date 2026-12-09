"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionTemplate,
  useMotionValueEvent,
} from "motion/react";
import { processSteps } from "@/lib/data";
import { Lines, Reveal, ease, scrollToY } from "./motion";

const n = processSteps.length;

/** Each image after the first wipes up over the previous one at its point in the scroll. */
function StepImage({ step, i, progress }) {
  const at = i / n;
  const inset = useTransform(progress, [at - 0.1, at + 0.02], [i === 0 ? 0 : 100, 0]);
  const clipPath = useMotionTemplate`inset(${inset}% 0% 0% 0%)`;
  const scale = useTransform(progress, [at - 0.1, at + 0.3], [1.3, 1]);
  return (
    <motion.div className="process-img" style={{ clipPath, zIndex: i }}>
      <motion.div className="fill" style={{ scale }}>
        <Image src={step.img} alt={step.title} fill sizes="(max-width: 1000px) 100vw, 50vw" />
      </motion.div>
    </motion.div>
  );
}

export default function Process() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rail = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.floor(v * n))));

  const jump = (i) => {
    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + ((i + 0.5) / n) * (el.offsetHeight - window.innerHeight));
  };

  return (
    <section className="process" ref={ref} style={{ height: `${n * 85 + 30}vh` }}>
      <div className="process-sticky">
        <div className="container process-grid">
          <div className="process-left">
            <Reveal view><span className="slash">/Our approach</span></Reveal>
            <Lines view className="h2" lines={["A clear path from", <>idea to <em>keys.</em></>]} />

            <div className="process-steps">
              <span className="process-rail"><motion.i style={{ scaleY: rail }} /></span>
              <ol>
              {processSteps.map((s, i) => (
                <li key={s.title} className={i === active ? "on" : ""}>
                  <button onClick={() => jump(i)}>
                    <span className="step-n">0{i + 1}</span>
                    <span className="step-t">{s.title}</span>
                  </button>
                  <div className="step-body"><p>{s.text}</p></div>
                </li>
              ))}
              </ol>
            </div>
          </div>

          <div className="process-media">
            {processSteps.map((s, i) => (
              <StepImage key={s.title} step={s} i={i} progress={scrollYProgress} />
            ))}
            <div className="process-count">
              <AnimatePresence mode="wait">
                <motion.span
                  key={active}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.5, ease }}
                >
                  0{active + 1}
                </motion.span>
              </AnimatePresence>
              <small>/ 0{n}</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
