import { steps } from "@/lib/data";
import { PillLink } from "./Arrow";

/* The four-step process as a row of cards. */
export default function ProcessSteps({ title = <>A clear path from idea to <em>keys.</em></>, className = "bg-white", id }) {
  return (
    <section id={id} className={`py-[clamp(52px,6vw,88px)] ${className}`}>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8" data-reveal>
          <div>
            <span className="slash">/Our process</span>
            <h2 className="h2 max-w-[700px]">{title}</h2>
          </div>
          <PillLink href="/#contact">Start with step one</PillLink>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-[22px] border border-line bg-white px-6 py-7" data-reveal>
              <span className="font-serif text-[40px] leading-none text-accent italic">0{i + 1}</span>
              <h3 className="mt-6 mb-2 text-lg font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
