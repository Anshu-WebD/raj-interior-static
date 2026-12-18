// All site copy lives here so it is easy to edit.
// Images in /public/images are stock photos — replace with real RDS project photos before launch.

export const company = {
  name: "RDS Buildtech",
  legal: "RDS Buildtech Pvt. Ltd.",
  since: 2005,
  phone: "+91 88510 52325",
  phoneHref: "tel:+918851052325",
  whatsapp: "918851052325",
  email: "rdsbpl1985@gmail.com",
  address: "A-762, Shastri Nagar, Delhi – 110052",
  mapHref: "https://www.google.com/maps/search/?api=1&query=A-762%2C+Shastri+Nagar%2C+Delhi+110052",
  mapEmbed: "https://maps.google.com/maps?q=A-762%2C%20Shastri%20Nagar%2C%20Delhi%20110052&z=15&output=embed",
};

export const waLink = (text = "Hi RDS Buildtech, I would like to discuss a project.") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

// For now the site is one page: the menu links to sections of the home page.
// (The separate pages in /app still exist; link them here again when ready.)
export const nav = [
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const serviceHref = (s) => `/services/${s.id}/`;
export const quoteHref = (s) => (s ? `/contact/?service=${encodeURIComponent(s.title)}` : "/contact/");

/* ------------------------------------------------------------------ */
/* Services: the five services, with everything their pages need.     */
/* ------------------------------------------------------------------ */
export const services = [
  {
    id: "construction",
    title: "Construction",
    short: "Houses, builder floors and commercial buildings, from foundation to handover.",
    lede: "Complete building work, from foundation to handover.",
    text: "Houses, builder floors and commercial buildings, built by our own site team. We handle drawings, materials, labour and supervision, so you deal with one company for the whole job.",
    tags: ["Residential houses", "Builder floors", "Commercial buildings", "Turnkey projects"],
    img: "/images/construction.jpg",
    sideImg: "/images/house.jpg",
    alt: "Construction workers fixing steel reinforcement on site",
    cta: "Get a construction quote",
    intro: [
      "We take on residential and commercial construction across Delhi, from an empty plot to a finished building. Our site team handles the civil work, coordinates every trade and keeps you updated at each stage.",
      "Hand us the complete project on a turnkey basis, or bring your architect’s drawings and have us build them.",
    ],
    included: [
      { t: "Independent houses", d: "Family homes built to your plan, from foundation to finishing." },
      { t: "Builder floors", d: "Multi-floor residential buildings planned as comfortable, separate units." },
      { t: "Commercial buildings", d: "Shops, offices and mixed-use buildings made for daily use." },
      { t: "Turnkey projects", d: "One contract covering structure, services, finishing and handover." },
      { t: "Civil & structural work", d: "Foundations, RCC frame, masonry and plaster, built to drawing." },
      { t: "Site supervision", d: "An experienced supervisor checking quality as the work progresses." },
    ],
    forYou: [
      "You own a plot and want to build a home or builder floor",
      "You are rebuilding an old house from the ground up",
      "You need a commercial building on a clear timeline",
      "You want one company responsible for the whole job",
    ],
    faqs: [
      { q: "Do you work with my own architect’s drawings?", a: "Yes. We can build to your architect’s drawings, or help arrange the design if you need it." },
      { q: "Can I see the estimate before deciding?", a: "Yes. After a site visit we share a written estimate with the scope, materials and timeline before any work starts." },
      { q: "Do you handle the finishing as well?", a: "We can. Many clients have us take the building from foundation through finishing and interiors, so one team handles the whole job." },
    ],
  },
  {
    id: "interior-design",
    title: "Interior Design",
    short: "Space planning, design and execution for homes and offices.",
    lede: "Rooms planned around how you live and work.",
    text: "Space planning, design and execution for homes and offices. You see the layout and materials before work starts, and our team carries it through to the last fitting.",
    tags: ["Space planning", "Modular kitchens", "False ceilings", "Flooring & finishes"],
    img: "/images/living.jpg",
    sideImg: "/images/house2.jpg",
    alt: "Bright living room with a timber feature wall",
    cta: "Plan my interiors",
    intro: [
      "We design and build interiors for homes and offices, starting from how you actually use each room.",
      "You see the layouts and material choices before work begins, and the same team that plans it carries it out on site.",
    ],
    included: [
      { t: "Space planning", d: "Layouts that make the most of every room and how you move through it." },
      { t: "Modular kitchens", d: "Practical, easy-to-clean kitchens with storage where you need it." },
      { t: "Wardrobes & storage", d: "Built-in wardrobes, cabinets and units made to fit your space." },
      { t: "False ceilings & lighting", d: "Ceilings and lighting plans that set the mood of each room." },
      { t: "Flooring & wall finishes", d: "Tiles, stone, wood and wall finishes chosen with you." },
      { t: "Painting & finishing", d: "Clean, careful finishing so the space is ready to move into." },
    ],
    forYou: [
      "Your construction is done and you need interiors",
      "You are moving into a new flat or builder floor",
      "Your office needs a better layout for your team",
      "You want design and execution from one team",
    ],
    faqs: [
      { q: "Do you handle both design and execution?", a: "Yes. We plan the layout and materials with you, then our own team carries out the work." },
      { q: "Can you work within my budget?", a: "Yes. Tell us your budget at the start and we will plan the scope and materials around it." },
      { q: "Do you take on single rooms?", a: "Yes, we take on single rooms such as a kitchen or bedroom as well as complete homes and offices." },
    ],
  },
  {
    id: "renovation",
    title: "Renovation",
    short: "Remodelling, upgrades and repairs for existing homes and offices.",
    lede: "New life for an existing home or office.",
    text: "From a single kitchen or bathroom to a full remodel. We assess the structure first, then upgrade what needs it, keeping the work tidy and on a clear schedule.",
    tags: ["Home remodelling", "Kitchen & bath", "Waterproofing", "Structural repairs"],
    img: "/images/renovation.jpg",
    sideImg: "/images/apartment.jpg",
    alt: "Renovated modern kitchen with white cabinets",
    cta: "Get a renovation estimate",
    intro: [
      "Renovation gives an existing home or office a new life without starting from scratch.",
      "We check the condition of the structure first, then plan the work in stages so it stays tidy and on schedule.",
    ],
    included: [
      { t: "Home remodelling", d: "New layouts, finishes and fittings for a home that fits your family today." },
      { t: "Kitchen upgrades", d: "Modern, practical kitchens that replace old, worn-out ones." },
      { t: "Bathroom upgrades", d: "New tiles, fittings and plumbing for clean, efficient bathrooms." },
      { t: "Waterproofing & repairs", d: "Fixes for leakage, dampness and cracks before they get worse." },
      { t: "Structural improvements", d: "Strengthening work where the existing structure needs it." },
      { t: "Office renovation", d: "Refreshed workspaces planned around how your team works." },
    ],
    forYou: [
      "Your home feels dated or no longer fits your family",
      "You have leakage, dampness or cracks to fix",
      "You want a new kitchen or bathroom",
      "You are preparing a property to rent or sell",
    ],
    faqs: [
      { q: "Can we stay in the house during the work?", a: "It depends on the scope. For smaller jobs it is often possible. We plan the work in stages and tell you upfront." },
      { q: "Do you check the structure first?", a: "Yes. We assess the condition of the existing structure before planning any renovation work." },
      { q: "How long does a renovation take?", a: "It depends on the scope. After the site visit we give you a timeline along with the written estimate." },
    ],
  },
  {
    id: "grey-structure",
    title: "Grey Structure",
    short: "Foundation, RCC frame, slabs and brickwork, the core shell of your building.",
    lede: "A strong frame, built right the first time.",
    text: "The foundation, columns, beams, slabs and brickwork that everything else depends on. Have us build only the grey structure, or continue with us through finishing.",
    tags: ["Foundations", "RCC frame & slabs", "Brickwork", "Staircases"],
    img: "/images/grey.jpg",
    sideImg: "/images/bldg.jpg",
    alt: "Concrete building frame under construction with cranes",
    cta: "Quote for grey structure",
    intro: [
      "Grey structure is the core shell of a building: the foundation, columns, beams, slabs and walls, before any finishing work.",
      "It decides how strong your building is, so we build it carefully to the structural drawings, with supervision at every stage.",
    ],
    included: [
      { t: "Excavation & foundation", d: "Site excavation and foundations built for your soil and load." },
      { t: "RCC columns & beams", d: "The reinforced concrete frame that carries the building." },
      { t: "Roof slabs", d: "Floor and roof slabs cast to the structural design." },
      { t: "Brickwork & masonry", d: "External and internal walls built true and level." },
      { t: "Staircases", d: "Strong, well-proportioned staircases cast with the frame." },
      { t: "Stage-wise supervision", d: "Checks at each stage, before the next one begins." },
    ],
    forYou: [
      "You want to build the structure now and finish later",
      "You plan to handle the finishing with your own team",
      "You are a builder who needs a reliable structure contractor",
      "You want a strong, well-supervised frame",
    ],
    faqs: [
      { q: "What does grey structure include?", a: "Typically the foundation, RCC frame, slabs, brickwork and staircases. The exact scope is written into your estimate." },
      { q: "Can you do the finishing later?", a: "Yes. You can continue with us for finishing and interiors whenever you are ready." },
      { q: "Do you follow structural drawings?", a: "Yes. We build to the structural engineer’s drawings for your project." },
    ],
  },
  {
    id: "collaboration",
    title: "Collaboration",
    tag: "Specialist service",
    featured: true,
    short: "Builder–landowner collaboration and joint development in Delhi.",
    lede: "For landowners and developers in Delhi.",
    text: "Own a plot or an old property in Delhi? We partner with landowners and developers to plan, build and deliver new floors, with clear terms agreed in writing before work begins.",
    tags: ["Builder–landowner", "Joint development", "Redevelopment", "Partnerships"],
    img: "/images/collab.jpg",
    sideImg: "/images/house.jpg",
    alt: "Architect drawing building plans",
    cta: "Discuss a collaboration",
    intro: [
      "Builder–landowner collaboration lets you develop your plot without taking on the construction yourself.",
      "You contribute the land, we handle design and construction, and the finished floors are shared on terms agreed in writing before any work begins.",
    ],
    included: [
      { t: "Builder–landowner collaboration", d: "Your land, our construction, with the new floors shared as agreed." },
      { t: "Joint development", d: "Partnerships with landowners and developers on new projects." },
      { t: "Old property redevelopment", d: "Replacing an old house with a new, modern building." },
      { t: "Project partnerships", d: "Construction partnership for developers who need a build team." },
      { t: "Clear written terms", d: "Shares, timelines and responsibilities agreed upfront, in writing." },
      { t: "Construction & delivery", d: "Our team builds and delivers the project from start to finish." },
    ],
    forYou: [
      "You own a plot or an old house in Delhi",
      "You want new floors without managing the construction",
      "You are a developer looking for a construction partner",
      "You want the terms agreed clearly before work starts",
    ],
    faqs: [
      { q: "How is the share decided?", a: "It depends on the plot, its location and the project. We discuss it openly and put the agreed terms in writing." },
      { q: "What happens to the existing building?", a: "For redevelopment, the old structure is taken down and the new building is planned in its place, as agreed with you." },
      { q: "How do we start?", a: "Share your plot details on a call or WhatsApp. We will visit, assess the site and discuss what is possible." },
    ],
  },
];

export const getService = (id) => services.find((s) => s.id === id);

/* ------------------------------------------------------------------ */

export const stats = [
  { value: "2005", label: "Year established" },
  { value: "20+", label: "Years building in Delhi" },
  { value: "5", label: "Services, one team" },
];

export const strengths = [
  { title: "Experience since 2005", text: "Two decades of hands-on building work in Delhi." },
  { title: "One accountable team", text: "Structure, interiors and finishing under one roof. Fewer hand-offs, fewer delays." },
  { title: "Written estimates", text: "A clear scope of work and cost breakdown before anything starts." },
  { title: "Regular site updates", text: "You always know what stage your project is at and what comes next." },
];

export const steps = [
  { title: "Tell us what you need", text: "Call, WhatsApp or fill the form with your plot, project and budget." },
  { title: "Site visit & estimate", text: "We visit, understand the requirement and share a written estimate." },
  { title: "We build", text: "Our team executes the work with on-site supervision and regular updates." },
  { title: "Handover", text: "Final quality checks, then the keys to a space that is ready to use." },
];

// Sample portfolio — replace with real RDS projects. `cat` matches a service title.
export const projects = [
  { title: "Modern Residence", cat: "Construction", img: "/images/hero.jpg", wide: true },
  { title: "Apartment Living Room", cat: "Interior Design", img: "/images/apartment.jpg" },
  { title: "Kitchen Upgrade", cat: "Renovation", img: "/images/kitchen.jpg" },
  { title: "Residential Block", cat: "Construction", img: "/images/bldg.jpg" },
  { title: "Office Fit-out", cat: "Interior Design", img: "/images/office.jpg" },
  { title: "Independent House", cat: "Construction", img: "/images/house2.jpg" },
  { title: "Multi-storey Frame", cat: "Grey Structure", img: "/images/grey.jpg" },
  { title: "Kitchen Remodel", cat: "Renovation", img: "/images/renovation.jpg" },
  { title: "Foundation & Slab Works", cat: "Grey Structure", img: "/images/grey2.jpg" },
];
export const projectFilters = ["All", "Construction", "Grey Structure", "Interior Design", "Renovation"];

export const faqs = [
  { q: "Which areas do you work in?", a: "Our office is in Shastri Nagar, Delhi, and we take on projects across Delhi. Call us with your location and we will confirm." },
  { q: "Can you build only the grey structure?", a: "Yes. We can build only the grey structure, or take the project all the way through finishing and interiors." },
  { q: "How do you estimate the cost?", a: "After a site visit and a discussion of your requirement, we share a written estimate with the scope of work, materials and timeline, before any work begins." },
  { q: "How does a builder–landowner collaboration work?", a: "You contribute the land, we handle design and construction, and the finished floors or units are shared on terms agreed in writing upfront." },
  { q: "How do I get started?", a: "Call or WhatsApp us on +91 88510 52325, or fill the enquiry form. We will get back to you to understand your project and plan a site visit." },
];
