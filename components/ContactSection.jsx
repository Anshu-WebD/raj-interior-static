import QuoteForm from "./QuoteForm";
import { company, waLink } from "@/lib/data";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

/* Contact details, map and the quote form. */
export default function ContactSection({ heading = true, id }) {
  const rows = [
    { icon: <PhoneIcon />, label: "Call us", text: company.phone, href: company.phoneHref },
    { icon: <WhatsAppIcon />, label: "WhatsApp", text: "Chat with us", href: waLink(), ext: true },
    { icon: <MailIcon />, label: "Email", text: company.email, href: `mailto:${company.email}` },
    { icon: <PinIcon />, label: "Office", text: company.address, href: company.mapHref, ext: true },
  ];

  return (
    <section id={id} className="py-[clamp(52px,6vw,88px)]">
      <div className="wrap">
        {heading && (
          <div className="mb-12" data-reveal>
            <span className="slash">/Contact</span>
            <h2 className="h2">Let’s talk about <em>your project.</em></h2>
            <p className="mt-5 max-w-[460px] text-muted">
              Share a few details and we will plan a site visit and send you a written estimate.
            </p>
          </div>
        )}

        <div className="grid gap-[clamp(32px,5vw,70px)] lg:grid-cols-[1fr_1.15fr]">
          <div className="grid h-fit gap-3" data-reveal>
            {rows.map((r) => (
              <a
                key={r.label}
                href={r.href}
                {...(r.ext ? { target: "_blank", rel: "noopener" } : {})}
                className="flex items-center gap-4 rounded-[22px] border border-line bg-white p-5 transition-colors hover:border-ink"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-bg text-accent">{r.icon}</span>
                <span className="min-w-0">
                  <small className="block text-[13px] text-muted">{r.label}</small>
                  <span className="block font-medium break-words">{r.text}</span>
                </span>
              </a>
            ))}
            <div className="media mt-2 aspect-[4/3]">
              <iframe
                src={company.mapEmbed}
                title="RDS Buildtech office location on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full border-0"
              />
            </div>
          </div>

          <div id="quote" className="scroll-mt-28" data-reveal>
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
