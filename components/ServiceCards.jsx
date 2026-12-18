import Link from "next/link";
import { services, serviceHref } from "@/lib/data";
import { Arrow } from "./Arrow";

const pad = (i) => String(i + 1).padStart(2, "0");

/*
  Service cards.
  Default: full-photo cards with the text over the image, three to a row;
  the featured service (Collaboration) takes two cards' width, so five
  services fit in two rows.
  compact: small photo-on-top cards, used for "other services".
*/
export default function ServiceCards({ items, compact = false }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${compact ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((s) => {
        const n = services.findIndex((x) => x.id === s.id);

        if (compact) {
          return (
            <Link key={s.id} href={serviceHref(s)} className="group flex flex-col rounded-[22px] bg-white p-2.5" data-reveal>
              <div className="media aspect-[4/3] rounded-[16px]">
                <img src={s.img} alt={s.alt} loading="lazy" className="transition-transform duration-1000 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 items-end justify-between gap-3 px-2 pt-5 pb-2">
                <div>
                  <span className="font-serif text-sm text-accent italic">{pad(n)}</span>
                  <h3 className="font-serif text-[28px] leading-none">{s.title}</h3>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:-rotate-45">
                  <Arrow size={14} />
                </span>
              </div>
            </Link>
          );
        }

        const wide = s.featured;
        return (
          <Link
            key={s.id}
            href="/#contact"
            data-service={s.title}
            aria-label={`${s.cta}: ${s.title}`}
            className={`group relative flex min-h-[290px] items-end sm:min-h-[340px] overflow-hidden rounded-[var(--radius-card)] bg-[#222] text-white lg:min-h-[380px] ${
              wide ? "sm:col-span-2" : ""
            }`}
            data-reveal
          >
            <img
              src={s.img}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div
              className={`absolute inset-0 ${
                wide
                  ? "bg-[linear-gradient(90deg,rgba(8,10,14,0.88),rgba(8,10,14,0.4)_70%,rgba(8,10,14,0.1))]"
                  : "bg-[linear-gradient(0deg,rgba(8,10,14,0.92)_0%,rgba(8,10,14,0.7)_45%,rgba(8,10,14,0.1)_100%)]"
              }`}
            />

            <div className={`relative z-10 flex w-full items-end justify-between gap-4 ${wide ? "max-sm:flex-wrap" : ""} p-[clamp(22px,3vw,40px)]`}>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-3">
                  <span className="font-serif text-[15px] text-accent-light italic">{pad(n)}</span>
                  {s.tag && <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium">{s.tag}</span>}
                </p>
                <h3 className={`mt-2 font-serif leading-none ${wide ? "text-[clamp(40px,5vw,72px)]" : "text-[clamp(34px,3vw,46px)]"}`}>
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[440px] text-[15px] text-white/80">{s.short}</p>
              </div>

              {wide ? (
                <span className="pill pill-light">
                  <span>{s.cta}</span>
                  <span className="pill-icon"><Arrow size={14} /></span>
                </span>
              ) : (
                <span className="mb-1 grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:-rotate-45">
                  <Arrow size={16} />
                </span>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
