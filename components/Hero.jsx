import { company, stats } from "@/lib/data";
import { PillLink } from "./Arrow";
import { PhoneIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="pt-24 max-sm:pt-[84px]">
      <div className="wrap">
        <div className="relative flex min-h-[min(84vh,760px)] flex-col overflow-hidden rounded-[32px] bg-[linear-gradient(115deg,var(--color-steel-1)_0%,#34506f_45%,var(--color-steel-2)_100%)] text-white max-sm:min-h-[calc(100svh-170px)] sm:justify-center">
          {/* Photo fades into the blue on the left (desktop) or the top (mobile) */}
          <div className="absolute inset-x-0 bottom-0 h-[58%] [mask-image:linear-gradient(180deg,transparent_0%,#000_40%)] sm:inset-y-0 sm:right-0 sm:left-auto sm:h-auto sm:w-[62%] sm:[mask-image:linear-gradient(90deg,transparent_0%,#000_32%)]">
            <img src="/images/house.jpg" alt="Modern two-storey house with timber cladding" fetchPriority="high" className="size-full object-cover" />
          </div>

          <div className="rise relative z-10 max-w-[720px] p-[clamp(28px,6vw,80px)] max-sm:pt-10">
            <p className="text-[13px] opacity-85">Construction · Interiors · Renovation, Delhi, since {company.since}</p>
            <h1 className="mt-[18px] mb-8 text-[clamp(44px,6.6vw,96px)] leading-[1.02]">
              We build spaces <br />
              <em>made to last.</em>
            </h1>
            <div className="flex flex-wrap items-center gap-6">
              <PillLink href="/#contact" variant="light">Get a free quote</PillLink>
              <a href={company.phoneHref} className="flex items-center gap-2 border-b border-white/35 pb-0.5 text-sm text-white/85 transition-colors hover:text-white">
                <PhoneIcon size={15} /> Call {company.phone}
              </a>
            </div>
          </div>

          <div className="rise relative z-10 mx-4 mt-auto mb-4 flex gap-2 [animation-delay:0.2s] sm:absolute sm:right-6 sm:bottom-6 sm:m-0 sm:gap-2.5">
            {stats.map((s) => (
              <div key={s.label} className="min-w-0 flex-1 rounded-[18px] border border-white/20 bg-steel-1/55 px-3 py-3 backdrop-blur-lg sm:min-w-[150px] sm:px-5 sm:py-4">
                <b className="block font-serif text-2xl leading-tight font-normal sm:text-[34px]">{s.value}</b>
                <span className="block text-[11px] leading-tight opacity-80 sm:text-xs">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
