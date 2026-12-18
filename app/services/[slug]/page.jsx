import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ServiceCards from "@/components/ServiceCards";
import ProcessSteps from "@/components/ProcessSteps";
import ProjectGrid from "@/components/ProjectGrid";
import CtaBand from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqList";
import { PillLink, TextLink } from "@/components/Arrow";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { services, getService, projects, quoteHref, company, waLink } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.title} in Delhi | RDS Buildtech`,
    description: `${s.lede} ${s.short} RDS Buildtech Pvt. Ltd., Delhi, since 2005.`,
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const index = services.indexOf(s);
  const related = projects.filter((p) => p.cat === s.title && p.img !== s.img).slice(0, 3);
  const others = services.filter((x) => x.id !== s.id);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services/" }, { label: s.title }]}
        label={`Service ${String(index + 1).padStart(2, "0")}`}
        tag={s.tag}
        title={s.title}
        lede={s.lede}
        quote={quoteHref(s)}
        img={s.img}
        alt={s.alt}
      />

      {/* Overview + sticky contact card */}
      <section className="py-[clamp(70px,9vw,120px)]">
        <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div data-reveal>
            <span className="slash">/Overview</span>
            <p className="text-[clamp(26px,2.6vw,36px)] leading-[1.25] tracking-[-0.02em]">{s.intro[0]}</p>
            <p className="mt-6 max-w-[620px] text-muted">{s.intro[1]}</p>
          </div>

          <aside className="h-fit rounded-[var(--radius-card)] bg-white p-7 lg:sticky lg:top-28" data-reveal>
            <h2 className="font-serif text-[28px] leading-tight">Talk to us about {s.title.toLowerCase()}</h2>
            <p className="mt-2 text-sm text-muted">We will plan a site visit and send you a written estimate.</p>
            <div className="mt-6 grid gap-2.5">
              <PillLink href={quoteHref(s)} className="justify-between">{s.cta}</PillLink>
              <a href={company.phoneHref} className="flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium hover:border-ink">
                <PhoneIcon size={16} /> {company.phone}
              </a>
              <a
                href={waLink(`Hi RDS Buildtech, I would like to know more about ${s.title}.`)}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 rounded-full bg-wa px-5 py-3 text-sm font-medium text-white hover:brightness-95"
              >
                <WhatsAppIcon size={16} /> Ask on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-sand py-[clamp(52px,6vw,88px)]">
        <div className="wrap">
          <div data-reveal>
            <span className="slash">/What’s included</span>
            <h2 className="h2 max-w-[760px]">What our <em>{s.title.toLowerCase()}</em> work covers.</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.included.map((item, i) => (
              <div key={item.t} className="rounded-[22px] bg-white px-6 py-7" data-reveal>
                <span className="font-serif text-accent italic">0{i + 1}</span>
                <h3 className="mt-6 mb-2 text-lg font-semibold tracking-[-0.01em]">{item.t}</h3>
                <p className="text-sm text-muted">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-[clamp(52px,6vw,88px)]">
        <div className="wrap grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <span className="slash">/Is it right for you?</span>
            <h2 className="h2">This service is <em>for you if…</em></h2>
            <ul className="mt-9 border-t border-line">
              {s.forYou.map((f) => (
                <li key={f} className="flex items-start gap-4 border-b border-line py-5 text-[17px]">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ink text-white"><CheckIcon size={14} /></span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <PillLink href={quoteHref(s)}>{s.cta}</PillLink>
            </div>
          </div>
          <div className="media aspect-[4/4.4]" data-reveal>
            <img src={s.sideImg} alt="" loading="lazy" />
          </div>
        </div>
      </section>

      <ProcessSteps title={<>How a {s.title.toLowerCase()} project <em>runs.</em></>} />

      {related.length > 0 && (
        <section className="py-[clamp(52px,6vw,88px)]">
          <div className="wrap">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-8" data-reveal>
              <div>
                <span className="slash">/Our work</span>
                <h2 className="h2">{s.title} <em>projects.</em></h2>
              </div>
              <TextLink href="/projects/">View all projects</TextLink>
            </div>
            <div data-reveal><ProjectGrid items={related} /></div>
          </div>
        </section>
      )}

      <FaqSection items={s.faqs} title={<>{s.title}: <em>your questions.</em></>} className="bg-white" />

      {/* Other services */}
      <section className="bg-sand py-[clamp(52px,6vw,88px)]">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-8" data-reveal>
            <div>
              <span className="slash">/More services</span>
              <h2 className="h2">Explore our <em>other services.</em></h2>
            </div>
            <TextLink href="/services/">All services</TextLink>
          </div>
          <ServiceCards items={others} compact />
        </div>
      </section>

      <CtaBand quote={quoteHref(s)} title={<>Planning {s.title.toLowerCase()} work? <em>Let’s talk.</em></>} />
    </>
  );
}
