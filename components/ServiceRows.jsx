import { services, serviceHref, quoteHref, waLink } from "@/lib/data";
import { PillLink, TextLink, Arrow } from "./Arrow";
import { WhatsAppIcon } from "./Icons";

const pad = (i) => String(i + 1).padStart(2, "0");

/* Full-width row per service, used on the Services page. */
export default function ServiceRows() {
  return (
    <div className="space-y-4">
      {services.map((s, i) =>
        s.featured ? (
          <article
            key={s.id}
            id={s.id}
            className="relative flex min-h-[min(80vh,700px)] items-end overflow-hidden rounded-[36px] bg-[#222] text-white"
            data-reveal
          >
            <img src={s.img} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,10,14,0.88),rgba(8,10,14,0.5)_65%,rgba(8,10,14,0.2))]" />
            <div className="relative z-10 grid w-full gap-10 p-[clamp(24px,5vw,72px)] lg:grid-cols-[1.2fr_1fr] lg:items-end">
              <div>
                <p className="flex items-center gap-3">
                  <span className="font-serif text-[15px] text-accent-light italic">{pad(i)}</span>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium">{s.tag}</span>
                </p>
                <h2 className="mt-3 text-[clamp(44px,5.4vw,76px)] leading-none">{s.title}</h2>
                <p className="mt-5 max-w-[480px] text-white/80">{s.text}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <PillLink href={serviceHref(s)} variant="light">Explore {s.title}</PillLink>
                  <TextLink href={quoteHref(s)} light>{s.cta}</TextLink>
                </div>
              </div>
              <ul className="grid gap-2.5">
                {s.included.slice(0, 4).map((p) => (
                  <li key={p.t} className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-[22px] py-[18px] backdrop-blur-md">
                    {p.t} <Arrow size={14} />
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ) : (
          <article
            key={s.id}
            id={s.id}
            className="grid gap-[clamp(24px,4vw,60px)] rounded-[var(--radius-card)] bg-white p-3 sm:p-4 lg:grid-cols-2 lg:items-center"
            data-reveal
          >
            <div className={`media aspect-[4/3] ${i % 2 ? "lg:order-2" : ""}`}>
              <img src={s.img} alt={s.alt} loading="lazy" />
            </div>
            <div className="px-3 pt-2 pb-6 sm:px-6 lg:py-8">
              <span className="font-serif text-[15px] text-accent italic">{pad(i)}</span>
              <h2 className="mt-2 text-[clamp(44px,5.4vw,76px)] leading-none">{s.title}</h2>
              <p className="mt-5 text-lg font-semibold tracking-[-0.01em]">{s.lede}</p>
              <p className="mt-2 max-w-[480px] text-[15px] text-muted">{s.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.tags.map((t) => <li key={t} className="rounded-full bg-bg px-3.5 py-1.5 text-[13px]">{t}</li>)}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <PillLink href={serviceHref(s)}>Explore {s.title}</PillLink>
                <a
                  href={waLink(`Hi RDS Buildtech, I would like to know more about ${s.title}.`)}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-2 border-b border-ink/25 pb-0.5 text-sm hover:border-ink"
                >
                  <span className="text-wa"><WhatsAppIcon size={16} /></span> Ask on WhatsApp
                </a>
              </div>
            </div>
          </article>
        )
      )}
    </div>
  );
}
