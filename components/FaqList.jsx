import { PlusIcon } from "./Icons";

export default function FaqList({ items }) {
  return (
    <div className="border-t border-line">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(18px,1.6vw,22px)] font-medium tracking-[-0.01em]">
            {f.q}
            <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-bg transition-transform duration-300">
              <PlusIcon size={16} />
            </span>
          </summary>
          <p className="-mt-1 max-w-[620px] pb-6 text-[15px] text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** FAQ block with a heading on the left. */
export function FaqSection({ items, title = <>Good to <em>know.</em></>, className = "", id }) {
  return (
    <section id={id} className={`py-[clamp(52px,6vw,88px)] ${className}`}>
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal>
          <span className="slash">/FAQ</span>
          <h2 className="h2">{title}</h2>
          <p className="mt-5 max-w-[340px] text-[15px] text-muted">Have a question that isn’t answered here? Call us, we’re happy to talk it through.</p>
        </div>
        <div data-reveal><FaqList items={items} /></div>
      </div>
    </section>
  );
}
