"use client";

import { images, strengths } from "@/lib/data";
import { Lines, Reveal, ImageReveal, ScrubText } from "./motion";

const statement =
  "Two decades of quality construction, honest timelines and expert execution — all under one roof.";

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <Lines className="h2 about-title" lines={["Your Trusted Partner in", <>Construction & <em>Interiors</em></>]} />

        <div className="about-grid">
          <ImageReveal src={images.aboutMain} alt="Finished modern living room interior" className="about-main bw" sizes="(max-width: 900px) 100vw, 45vw" />

          <div className="about-right">
            <div className="about-pair">
              <ImageReveal src={images.aboutA} alt="Construction site" className="bw" sizes="(max-width: 900px) 50vw, 22vw" delay={0.1} />
              <ImageReveal src={images.aboutB} alt="Apartment interior" className="bw" sizes="(max-width: 900px) 50vw, 22vw" delay={0.2} />
            </div>

            <Reveal className="about-copy">
              <h3>About Us</h3>
              <div className="cols">
                <p>
                  Raj Interior Buildac Pvt. Ltd. was established in 2005. Since then we have grown into a full-service
                  company spanning construction, interiors, building development and renovation.
                </p>
                <p>
                  Whether you are planning a family home, an office fit-out or a commercial building, our team
                  delivers practical, quality-focused solutions with clear communication at every step.
                </p>
              </div>
            </Reveal>

            <ScrubText className="statement" text={statement} />
          </div>
        </div>

        <div className="strengths">
          {strengths.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1} className="strength">
              <span className="num">0{i + 1}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
