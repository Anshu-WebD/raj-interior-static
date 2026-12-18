import { company, waLink } from "@/lib/data";
import { PillLink } from "./Arrow";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/* The closing call to action used at the bottom of every page. */
export default function CtaBand({
  title = <>Ready to build? <em>Let’s plan it together.</em></>,
  text = "Share your requirement and we will plan a site visit and send a written estimate.",
  quote = "/#contact",
  img = "/images/villa.jpg",
}) {
  return (
    <section className="py-[clamp(60px,8vw,100px)]">
      <div className="wrap">
        <div className="relative flex min-h-[min(70vh,600px)] items-end overflow-hidden rounded-[36px] bg-[#222] text-white" data-reveal>
          <img src={img} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,10,14,0.88),rgba(8,10,14,0.45)_70%,rgba(8,10,14,0.15))]" />
          <div className="relative z-10 max-w-[760px] p-[clamp(24px,5vw,72px)]">
            <span className="slash text-white/70">/Get started</span>
            <h2 className="text-[clamp(36px,4.6vw,64px)] leading-[1.04]">{title}</h2>
            <p className="mt-5 max-w-[480px] text-white/80">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href={quote} variant="light">Get a free quote</PillLink>
              <a href={company.phoneHref} className="flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-medium backdrop-blur transition-colors hover:bg-white/10">
                <PhoneIcon size={16} /> {company.phone}
              </a>
              <a href={waLink()} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-wa px-5 py-3 text-sm font-medium transition hover:brightness-95">
                <WhatsAppIcon size={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
