import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import CtaBand from "@/components/CtaBand";
import { projects } from "@/lib/data";

export const metadata = {
  title: "Projects | RDS Buildtech – Homes, Interiors & Buildings in Delhi",
  description: "Construction, grey structure, interior and renovation projects by RDS Buildtech Pvt. Ltd., Delhi.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Projects" }]}
        label="Portfolio"
        title={<>Featured <em>projects.</em></>}
        lede="A look at homes, interiors and buildings across our services. Filter by the kind of work you are planning."
      />
      <section className="pt-[clamp(50px,7vw,90px)]">
        <div className="wrap" data-reveal>
          <ProjectGrid items={projects} filters />
        </div>
      </section>
      <CtaBand title={<>Planning something similar? <em>Let’s talk.</em></>} />
    </>
  );
}
