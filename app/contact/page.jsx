import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqList";
import { company, faqs } from "@/lib/data";

export const metadata = {
  title: "Contact | RDS Buildtech – Get a Free Quote",
  description: `Call ${company.phone}, WhatsApp or send an enquiry to RDS Buildtech Pvt. Ltd., ${company.address}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        label="Contact"
        title={<>Let’s talk about <em>your project.</em></>}
        lede="Share a few details and we will plan a site visit and send you a written estimate."
        quote="#quote"
      />
      <ContactSection heading={false} />
      <FaqSection items={faqs} className="bg-white" />
    </>
  );
}
