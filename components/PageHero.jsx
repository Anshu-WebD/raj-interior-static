import Link from "next/link";
import { company } from "@/lib/data";
import { PillLink } from "./Arrow";
import { PhoneIcon } from "./Icons";

/*
  Top of every inner page: breadcrumb, label, big serif title, intro,
  the two main actions, then an optional wide photo.
*/
export default function PageHero({ crumbs = [], label, title, lede, img, alt = "", quote = "/contact/", tag, children }) {
  return (
    <section className="pt-[clamp(120px,14vw,170px)]">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="rise mb-8 flex flex-wrap items-center gap-2 text-[13px] text-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {c.href ? <Link href={c.href} className="hover:text-ink">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
            </span>
          ))}
        </nav>

        <div className="rise grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="flex items-center gap-3">
              <span className="slash mb-0">/{label}</span>
              {tag && <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">{tag}</span>}
            </p>
            <h1 className="mt-3 text-[clamp(48px,7.4vw,112px)] leading-[0.98]">{title}</h1>
          </div>
          <div className="lg:pb-3">
            {lede && <p className="max-w-[440px] text-[17px] text-muted">{lede}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PillLink href={quote}>Get a free quote</PillLink>
              <a href={company.phoneHref} className="flex items-center gap-2 border-b border-ink/25 pb-0.5 text-sm font-medium hover:border-ink">
                <PhoneIcon size={15} /> {company.phone}
              </a>
            </div>
          </div>
        </div>

        {children}

        {img && (
          <div className="media rise mt-[clamp(40px,6vw,72px)] aspect-[16/10] [animation-delay:0.15s] sm:aspect-[21/9]">
            <img src={img} alt={alt} fetchPriority="high" />
          </div>
        )}
      </div>
    </section>
  );
}
