import Link from "next/link";
import Logo from "./Logo";
import { SmartLink } from "./Arrow";
import { company, nav, services, waLink } from "@/lib/data";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  const cols = [
    ["Services", services.map((s) => [s.title, "/#services"])],
    ["Company", [["Home", "/"], ...nav.map((l) => [l.label, l.href])]],
    ["Get in touch", [[company.phone, company.phoneHref], [company.email, `mailto:${company.email}`], [company.address, company.mapHref]]],
  ];

  return (
    <>
      <footer className="overflow-hidden rounded-t-[40px] bg-ink pt-[90px] pb-28 text-white lg:pb-8">
        <div className="wrap">
          <div className="grid gap-10 border-b border-white/12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
            <div>
              <Link href="/"><Logo light /></Link>
              <p className="mt-[18px] max-w-[300px] text-sm text-white/60">
                Builders and contractors in Delhi since {company.since}. Construction, grey structure, interiors,
                renovation and collaboration projects.
              </p>
              <Link href="/#contact" className="mt-6 inline-flex rounded-[10px] bg-white px-5 py-[11px] text-sm font-medium text-ink transition-colors hover:bg-accent-light">
                Get a free quote
              </Link>
            </div>
            {cols.map(([title, links]) => (
              <div key={title}>
                <h4 className="mb-4 text-xs font-medium tracking-[0.1em] text-white/45 uppercase">{title}</h4>
                <ul className="grid gap-2.5 text-sm text-white/85">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <SmartLink href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className="transition-colors hover:text-accent-light">
                        {label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 mb-2.5 font-serif text-[clamp(56px,12vw,190px)] leading-none tracking-[-0.04em] whitespace-nowrap text-white/92" aria-hidden="true">
            RDS <em className="text-accent-light">Buildtech</em>
          </div>

          <div className="mt-6 flex flex-wrap justify-between gap-4 text-[13px] text-white/50">
            <span>© {new Date().getFullYear()} {company.legal}. All rights reserved.</span>
            <span>Est. {company.since} · Delhi</span>
          </div>
        </div>
      </footer>

      {/* Desktop: floating WhatsApp */}
      <a
        href={waLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-40 hidden size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.35)] transition-transform duration-300 hover:scale-105 lg:grid"
      >
        <WhatsAppIcon size={26} />
      </a>

      {/* Mobile: bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-line bg-bg/95 p-2.5 pb-[max(10px,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <a href={company.phoneHref} className="flex items-center justify-center gap-1.5 rounded-full bg-white py-3 text-sm font-medium"><PhoneIcon size={16} /> Call</a>
        <a href={waLink()} target="_blank" rel="noopener" className="flex items-center justify-center gap-1.5 rounded-full bg-wa py-3 text-sm font-medium text-white"><WhatsAppIcon size={16} /> WhatsApp</a>
        <Link href="/#contact" className="flex items-center justify-center rounded-full bg-ink py-3 text-sm font-medium text-white">Free quote</Link>
      </div>
    </>
  );
}
