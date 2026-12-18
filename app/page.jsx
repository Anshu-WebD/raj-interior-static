import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import ServiceCards from "@/components/ServiceCards";
import ProcessSteps from "@/components/ProcessSteps";
import ProjectGrid from "@/components/ProjectGrid";
import ContactSection from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqList";
import { PillLink } from "@/components/Arrow";
import { services, strengths, projects, faqs, company } from "@/lib/data";

/*
  For now the whole site is this one page; the menu, footer and
  buttons link to the sections below (#services, #about, #process,
  #projects, #faq, #contact).
*/
export default function Home() {
  return (
    <>
      <Hero />
      <Intro />

      <section id="services" className="bg-sand py-[clamp(52px,6vw,88px)]">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-8" data-reveal>
            <div>
              <span className="slash">/Services</span>
              <h2 className="h2">Everything you need, <em>under one roof.</em></h2>
            </div>
            <p className="max-w-[360px] text-[15px] text-muted">
              Five services, one accountable team. Pick a service to get a quote for it.
            </p>
          </div>
          <ServiceCards items={services} />
        </div>
      </section>

      <section id="about" className="py-[clamp(52px,6vw,88px)]">
        <div className="wrap grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-2 lg:items-center">
          <div className="media aspect-[4/3.6]" data-reveal>
            <img src="/images/grey2.jpg" alt="Site team reviewing a large construction site" loading="lazy" />
            <div className="absolute top-5 left-5 rounded-[18px] bg-white/90 px-5 py-3 backdrop-blur">
              <span className="block text-xs text-muted">Established</span>
              <b className="font-serif text-3xl font-normal">{company.since}</b>
            </div>
          </div>
          <div data-reveal>
            <span className="slash">/About</span>
            <h2 className="h2">Your trusted builder in Delhi <em>since {company.since}.</em></h2>
            <p className="mt-5 max-w-[500px] text-muted">
              {company.legal} has built homes, builder floors and commercial spaces across Delhi for two decades. One
              team, one point of contact and a clear plan before work begins.
            </p>
            <ul className="mt-8 grid gap-x-6 border-t border-line sm:grid-cols-2">
              {strengths.map((s, i) => (
                <li key={s.title} className="flex gap-3 border-b border-line py-4">
                  <span className="pt-0.5 font-serif text-sm text-accent italic">0{i + 1}</span>
                  <span>
                    <span className="block text-[15px] font-medium">{s.title}</span>
                    <span className="block text-sm text-muted">{s.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PillLink href="/#contact">Talk to our team</PillLink>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps id="process" />

      <section id="projects" className="py-[clamp(52px,6vw,88px)]">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-8" data-reveal>
            <div>
              <span className="slash">/Portfolio</span>
              <h2 className="h2">Featured <em>projects.</em></h2>
            </div>
            <PillLink href="/#contact">Plan a similar project</PillLink>
          </div>
          <div data-reveal>
            <ProjectGrid items={projects.slice(0, 6)} />
          </div>
        </div>
      </section>

      <FaqSection id="faq" items={faqs} className="bg-white" />
      <ContactSection id="contact" />
    </>
  );
}
