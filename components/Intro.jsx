import { company } from "@/lib/data";
import { PillLink } from "./Arrow";

/* Short statement between the hero and services, framed by two photos. */
export default function Intro() {
  return (
    <section className="relative overflow-hidden py-[clamp(72px,9vw,130px)] max-sm:pt-[250px] max-sm:pb-[290px]">
      <div className="absolute top-[12%] left-0 aspect-[4/3.2] w-[clamp(160px,24vw,340px)] overflow-hidden rounded-r-[40px] max-sm:top-10 max-sm:w-[46vw]" data-reveal>
        <img src="/images/hero.jpg" alt="Contemporary home exterior" loading="lazy" className="size-full object-cover" />
      </div>
      <div className="absolute right-0 bottom-[10%] aspect-[4/4.4] w-[clamp(160px,24vw,340px)] overflow-hidden rounded-l-[40px] max-sm:bottom-8 max-sm:w-[46vw]" data-reveal>
        <img src="/images/house2.jpg" alt="Modern white home with a pool" loading="lazy" className="size-full object-cover" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[640px] flex-col items-center px-5 text-center" data-reveal>
        <span className="mb-4 text-[28px] text-accent" aria-hidden="true">✦</span>
        <h2 className="text-[clamp(36px,4.6vw,62px)] leading-[1.06]">
          From the first brick <br />to the <em>final finish.</em>
        </h2>
        <p className="mt-6 mb-8 max-w-[480px] font-serif text-[17px] leading-relaxed text-[#333]">
          Since {company.since}, {company.legal} has built homes, builder floors and commercial spaces across Delhi,
          with one team taking responsibility for the whole job.
        </p>
        <PillLink href="/#services">See our services</PillLink>
      </div>
    </section>
  );
}
