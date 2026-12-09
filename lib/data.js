// All site copy and imagery lives here so it is easy to edit.
// Images are Unsplash stock photos — swap for real project photography before launch.
const u = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const company = {
  name: "Raj Interior Buildac",
  legal: "Raj Interior Buildac Pvt. Ltd.",
  since: 2005,
  // Placeholder contact details — replace once confirmed
  phone: "+91 00000 00000",
  email: "info@rajinteriorbuildac.com",
  address: "Address to be provided",
  whatsapp: "910000000000",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Collaborate", href: "#collaborate" },
];

export const images = {
  hero: u("1600585154340-be6161a56a0c", 2000),
  dreamLeft: u("1600047509807-ba8f99d2cdde", 1000),
  dreamRight: u("1600585154526-990dced4db0d", 1000),
  interiors: u("1600121848594-d8644e57abab", 2000),
  aboutMain: u("1600607687939-ce8a6c25118c", 1400),
  aboutA: u("1541888946425-d81bb19240f5", 900),
  aboutB: u("1600210492486-724fe5c67fb0", 900),
  collab: u("1545324418-cc1a3fa10c00", 2000),
};

export const services = [
  {
    title: "Construction",
    accent: "built",
    sub: "Strong foundations, on schedule",
    desc: "Residential and commercial construction, civil works and complete turnkey projects.",
    tags: ["Residential", "Commercial", "Civil Works", "Turnkey"],
    img: u("1504307651254-35680f356dfd", 1000),
  },
  {
    title: "Interiors",
    accent: "crafted",
    sub: "Design & execution, end to end",
    desc: "Homes, offices and commercial spaces — space planning, interior execution and finishing.",
    tags: ["Residential", "Office", "Space Planning", "Finishing"],
    img: u("1618221195710-dd6b41faaea6", 1000),
  },
  {
    title: "Development",
    accent: "planned",
    sub: "Builder & developer projects",
    desc: "Residential and commercial building projects, property planning and real estate development.",
    tags: ["Property Planning", "Real Estate", "Buildings"],
    img: u("1486406146926-c627a92ad1ab", 1000),
  },
  {
    title: "Renovation",
    accent: "renewed",
    sub: "New life for existing spaces",
    desc: "Home, office and commercial renovation — remodelling, upgrades and structural improvements.",
    tags: ["Remodelling", "Upgrades", "Structural"],
    img: u("1556911220-bff31c812dba", 1000),
  },
  {
    title: "Collaboration",
    accent: "shared",
    sub: "Partnerships that create value",
    desc: "Joint development, builder–developer partnerships and landowner collaborations.",
    tags: ["Joint Development", "Landowners", "Partnerships"],
    img: u("1503387762-592deb58ef4e", 1000),
  },
];

export const stats = [
  { value: 20, suffix: "+", label: "Years of experience" },
  { value: 5, suffix: "", label: "Integrated services" },
  { value: 2005, suffix: "", label: "Year established", plain: true },
];

export const strengths = [
  { title: "Experience since 2005", text: "Two decades of hands-on work across construction, interiors and development." },
  { title: "One accountable team", text: "Design, civil work, interiors and finishing under one roof — fewer hand-offs." },
  { title: "Quality-first materials", text: "Proven methods and carefully selected materials that keep spaces durable." },
  { title: "Transparent timelines", text: "Clear scopes, honest estimates and regular progress updates." },
];

// Sample portfolio — replace with real projects
export const projectFilters = ["All", "Construction", "Interiors", "Renovation", "Development"];
export const projects = [
  { title: "Residential Villa", cat: "Development", status: "Ongoing", img: u("1512917774080-9991f1c4c750", 1400), wide: true },
  { title: "Apartment Interiors", cat: "Interiors", status: "Completed", img: u("1600210492486-724fe5c67fb0", 900) },
  { title: "Corporate Office Fit-out", cat: "Interiors", status: "Completed", img: u("1497366811353-6870744d04b2", 900) },
  { title: "Commercial Complex", cat: "Construction", status: "Ongoing", img: u("1429497419816-9ca5cfb4571a", 900) },
  { title: "Kitchen Remodel", cat: "Renovation", status: "Completed", img: u("1484154218962-a197022b5858", 900) },
  { title: "Independent Residence", cat: "Construction", status: "Completed", img: u("1600047509807-ba8f99d2cdde", 900) },
  { title: "Open-Plan Home Renovation", cat: "Renovation", status: "Completed", img: u("1522708323590-d24dbb6b0267", 1400), wide: true },
];

export const processSteps = [
  { title: "Consultation", text: "We understand your requirements, site, budget and timeline to define a clear project scope.", img: u("1503387762-592deb58ef4e", 1400) },
  { title: "Planning & Design", text: "Drawings, space plans, material selections and detailed estimates — reviewed and refined with you.", img: u("1616486338812-3dadae4b4ace", 1400) },
  { title: "Execution", text: "Our team manages construction and interior work with on-site supervision and regular progress updates.", img: u("1541888946425-d81bb19240f5", 1400) },
  { title: "Handover", text: "Thorough quality checks and finishing touches before we hand over a space ready to live or work in.", img: u("1613490493576-7fde63acd811", 1400) },
];

// Two rows of words with small inline photos, moved by scroll
export const marqueeRows = [
  [
    { word: "Construction", img: u("1504307651254-35680f356dfd", 400) },
    { word: "Interiors", em: true, img: u("1618221195710-dd6b41faaea6", 400) },
    { word: "Development", img: u("1486406146926-c627a92ad1ab", 400) },
  ],
  [
    { word: "Renovation", em: true, img: u("1556911220-bff31c812dba", 400) },
    { word: "Collaboration", img: u("1545324418-cc1a3fa10c00", 400) },
    { word: "Since 2005", em: true, img: u("1600585154526-990dced4db0d", 400) },
  ],
];

export const partnerships = [
  "Joint Development",
  "Landowner Collaboration",
  "Builder & Developer Partnerships",
  "Construction Project Partnerships",
];
