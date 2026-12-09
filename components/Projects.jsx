"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { projects, projectFilters } from "@/lib/data";
import { Lines, Reveal, PillLink, Arrow, ImageReveal, ease } from "./motion";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const list = projects.filter((p) => filter === "All" || p.cat === filter);

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal><span className="slash">/Portfolio</span></Reveal>
            <Lines className="h2" lines={["Featured", <em key="p">projects.</em>]} />
          </div>
          <Reveal delay={0.2}>
            <PillLink href="#contact">Start your project</PillLink>
          </Reveal>
        </div>

        <Reveal>
          <LayoutGroup>
            <div className="filters" role="tablist">
              {projectFilters.map((f) => (
                <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className={filter === f ? "on" : ""}>
                  {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ duration: 0.5, ease }} />}
                  <span className="label">{f}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </Reveal>

        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                layout
                key={p.title}
                className={`project ${p.wide && filter === "All" ? "wide" : ""}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease }}
              >
                <ImageReveal src={p.img} alt={p.title} className="project-img" sizes="(max-width: 900px) 100vw, 50vw" delay={(i % 3) * 0.08}>
                  <span className={`status ${p.status === "Ongoing" ? "ongoing" : ""}`}>{p.status}</span>
                  <span className="project-go"><Arrow /></span>
                </ImageReveal>
                <Reveal className="project-meta" y={20} delay={(i % 3) * 0.08}>
                  <h3>{p.title}</h3>
                  <span>{p.cat}</span>
                </Reveal>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
