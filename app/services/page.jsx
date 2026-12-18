import PageHero from "@/components/PageHero";
import ServiceRows from "@/components/ServiceRows";
import ProcessSteps from "@/components/ProcessSteps";
import CtaBand from "@/components/CtaBand";
import { services, serviceHref, company, waLink } from "@/lib/data";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import Link from "next/link";

export const metadata = {
  title: "Services | RDS Buildtech – Construction, Interiors, Renovation in Delhi",
  description:
    "Construction, interior design, renovation, grey structure and builder–landowner collaboration in Delhi. One accountable team since 2005.",
};

const pad = (i) => String(i + 1).padStart(2, "0");

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        label="Services"
        title={<>Everything you need, <em>under one roof.</em></>}
        lede="Five services and one accountable team, from the first drawing to the final handover. Pick one, or hand us the whole project."
      >
        {/* Jump links */}
        <nav className="rise mt-10 flex flex-wrap gap-2" aria-label="Services on this page">
          {services.map((s, i) => (
            <Link key={s.id} href={serviceHref(s)} className="rounded-full bg-white px-[18px] py-2.5 text-sm transition-colors hover:bg-ink hover:text-white">
              <span className="mr-1.5 font-serif text-accent italic">{pad(i)}</span>
              {s.title}
            </Link>
          ))}
        </nav>
      </PageHero>

      <section className="pt-[clamp(50px,7vw,90px)]">
        <div className="wrap">
          <ServiceRows />

          <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-card)] bg-ink p-[clamp(24px,4vw,48px)] text-white lg:flex-row lg:items-center" data-reveal>
            <div>
              <h2 className="text-[clamp(28px,3vw,40px)] leading-tight">Not sure which service <em>you need?</em></h2>
              <p className="mt-2 text-white/70">Tell us about your plot or property and we will suggest the right starting point.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={company.phoneHref} className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-ink hover:bg-[#ece7df]">
                <PhoneIcon size={16} /> Call us
              </a>
              <a href={waLink()} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-wa px-5 py-3 text-sm font-medium text-white hover:brightness-95">
                <WhatsAppIcon size={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps className="" />
      <CtaBand />
    </>
  );
}
