import PageHero from "@/components/PageHero";
import ProcessSteps from "@/components/ProcessSteps";
import CtaBand from "@/components/CtaBand";
import { TextLink } from "@/components/Arrow";
import { company, stats, strengths, services, serviceHref } from "@/lib/data";
import Link from "next/link";

export const metadata = {
  title: "About | RDS Buildtech Pvt. Ltd. – Builders in Delhi Since 2005",
  description:
    "RDS Buildtech Pvt. Ltd. has built homes, builder floors and commercial spaces in Delhi since 2005. One accountable team from structure to finish.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        label="About"
        title={<>Building in Delhi <em>since {company.since}.</em></>}
        lede="Two decades of honest work, clear estimates and solid construction, run by one accountable team."
        img="/images/grey2.jpg"
        alt="RDS site team on a large construction site"
      />

      {/* Story */}
      <section className="py-[clamp(52px,6vw,88px)]">
        <div className="wrap grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-[1fr_1.2fr]">
          <div data-reveal>
            <span className="slash">/Our story</span>
            <h2 className="h2">One team, from <em>structure to finish.</em></h2>
          </div>
          <div className="grid gap-5 text-[17px] text-[#444]" data-reveal>
            <p>
              {company.legal} was established in {company.since}. Since then we have built homes, builder floors and
              commercial spaces across Delhi, from the grey structure to the finished interior.
            </p>
            <p>
              Over the years we have grown from construction into interior design, renovation and builder–landowner
              collaboration, so our clients can keep working with one team as their project moves from stage to stage.
            </p>
            <p>
              The way we work has stayed the same: understand the requirement properly, put the scope and cost in writing,
              supervise the work closely, and keep the client informed until the keys are handed over.
            </p>
          </div>
        </div>

        <div className="wrap mt-[clamp(50px,7vw,90px)]">
          <dl className="grid overflow-hidden rounded-[var(--radius-card)] border border-line bg-white sm:grid-cols-3" data-reveal>
            {stats.map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse p-8 ${i ? "border-t border-line sm:border-t-0 sm:border-l" : ""}`}>
                <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                <dd className="font-serif text-[clamp(44px,5vw,64px)] leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section className="bg-sand py-[clamp(52px,6vw,88px)]">
        <div className="wrap">
          <div data-reveal>
            <span className="slash">/Why RDS</span>
            <h2 className="h2 max-w-[760px]">What you can expect <em>from us.</em></h2>
          </div>
          <div className="mt-12 grid gap-[clamp(20px,3vw,40px)] lg:grid-cols-2">
            <div className="media aspect-[4/3] lg:aspect-auto lg:min-h-[460px]" data-reveal>
              <img src="/images/construction.jpg" alt="Steel reinforcement work on site" loading="lazy" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {strengths.map((s, i) => (
                <div key={s.title} className="rounded-[22px] bg-white px-6 py-7" data-reveal>
                  <span className="font-serif text-accent italic">0{i + 1}</span>
                  <h3 className="mt-6 mb-2 text-lg font-semibold tracking-[-0.01em]">{s.title}</h3>
                  <p className="text-sm text-muted">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="py-[clamp(52px,6vw,88px)]">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal>
            <span className="slash">/What we do</span>
            <h2 className="h2">Five services, <em>one roof.</em></h2>
            <div className="mt-7"><TextLink href="/services/">See all services</TextLink></div>
          </div>
          <ul className="border-t border-line" data-reveal>
            {services.map((s, i) => (
              <li key={s.id} className="border-b border-line">
                <Link href={serviceHref(s)} className="group flex items-center justify-between gap-6 py-6">
                  <span className="flex items-baseline gap-4">
                    <span className="font-serif text-sm text-accent italic">0{i + 1}</span>
                    <span className="font-serif text-[clamp(28px,3vw,42px)] leading-none transition-colors group-hover:text-accent">{s.title}</span>
                  </span>
                  <span className="hidden max-w-[300px] text-right text-sm text-muted md:block">{s.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps />
      <CtaBand />
    </>
  );
}
