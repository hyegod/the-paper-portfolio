export interface GalleryItem {
  src: string;
  caption: string;
  imageFilter?: string;
  objectPosition?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  client: string;
  year: string;
  isNew: boolean;
  categories: [string, string];
  summary: string;
  storyParagraphs: string[];
  role: string;
  deliverables: string[];
  heroImage: string;
  thumbImage: string;
  imageFilter?: string;
  objectPosition?: string;
  galleryImages: GalleryItem[];
  liveLabel: string;
}

export const PROFILE = {
  name: "Godlift Farrelio",
  masthead: "FARRELIO",
  paperTitle: "The Farrelio Paper",
  location: "Jakarta, ID",
  email: "hello@godliftfarrelio.example",
  editionDate: "2026",
  editionLabel: "Specimen Edition · Selected Archive",
  roles: [
    "Digital Art Director",
    "Interactive Designer",
    "Creative Developer",
    "Based in Jakarta, ID.",
  ],
  bioLead:
    "Jakarta-based independent Designer & Developer focused on Art Direction, Motion, and Editorial Web Systems.",
  socials: [
    { label: "Twitter", href: "https://example.com/twitter" },
    { label: "Instagram", href: "https://example.com/instagram" },
    { label: "Dribbble", href: "https://example.com/dribbble" },
    { label: "GitHub", href: "https://example.com/github" },
  ],
};

export const MEDIA = {
  portraitMain: "/images/portrait-main.jpg",
  portraitSide: "/images/portrait-side.jpg",
  craftCollage: "/images/craft-studio.jpg",
  editorialTrophy: "/images/editorial-sculpture.jpg",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "solaris-atelier",
    title: "Solaris Atelier",
    shortTitle: "Solaris Atelier",
    client: "Solaris Flagship Concept",
    year: "2026",
    isNew: true,
    categories: ["Ecommerce", "Fashion"],
    summary:
      "Solaris Atelier is an editorial flagship store concept blending cool alabaster architecture with crisp broadsheet grids and tactile browsing transitions.",
    storyParagraphs: [
      "Designed as an antidote to cluttered storefront templates, Solaris Atelier frames each garment zone like a calm gallery vitrine. Generous margins, strict hairline dividers, and condensed titles guide the eye straight to product craft.",
      "Desktop visitors traverse seasonal editions horizontally while mobile shoppers get a streamlined vertical catalog index with fast thumb-friendly controls.",
      "Prepared as an original specimen case study inside The Farrelio Paper.",
    ],
    role: "Interactive Design & Frontend Architecture",
    deliverables: ["Flagship Layout", "Lookbook Transitions", "Responsive Catalog"],
    heroImage: "/images/proj-solaris.jpg",
    thumbImage: "/images/proj-solaris.jpg",
    objectPosition: "center center",
    galleryImages: [
      {
        src: "/images/proj-solaris.jpg",
        caption: "Plate 01 · Pale cobalt showroom and sculptural shelving.",
      },
      {
        src: "/images/proj-monolith.jpg",
        caption: "Plate 02 · Concrete exhibition room lighting exploration.",
      },
      {
        src: "/images/proj-kinetika.jpg",
        caption: "Plate 03 · Warm travertine material cross-study.",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "monolith-archive",
    title: "Monolith Archive",
    shortTitle: "Monolith Archive",
    client: "Monolith Foundation",
    year: "2026",
    isNew: true,
    categories: ["Digital", "Experience"],
    summary:
      "Monolith Archive is a stark monochrome exhibition index organizing architectural concrete studies through disciplined typography and diagonal light.",
    storyParagraphs: [
      "Inspired by mid-century museum catalogues, Monolith Archive strips ornament back to pure structure: ink, raw stone photography, and measured column grids.",
      "The reading interface preserves strict contrast ratios while introducing tactile ink-toggle controls for archival viewing.",
      "Prepared as an original specimen study for Godlift Farrelio.",
    ],
    role: "Design Direction & Interaction Engineering",
    deliverables: ["Archive Index", "Reading Mode", "Case Study Template"],
    heroImage: "/images/proj-monolith.jpg",
    thumbImage: "/images/proj-monolith.jpg",
    objectPosition: "center center",
    galleryImages: [
      {
        src: "/images/proj-monolith.jpg",
        caption: "Plate 01 · Main concrete hall with skylight shadows.",
      },
      {
        src: "/images/proj-monolith.jpg",
        caption: "Plate 02 · Sculpted travertine plinth crop study.",
        imageFilter: "contrast(1.18) brightness(0.96)",
        objectPosition: "right bottom",
      },
      {
        src: "/images/proj-solaris.jpg",
        caption: "Plate 03 · Daylight spatial balance cross-reference.",
        imageFilter: "saturate(0.35) contrast(1.05)",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "kinetika-house",
    title: "Kinetika House",
    shortTitle: "Kinetika House",
    client: "Kinetika Spatial Lab",
    year: "2026",
    isNew: true,
    categories: ["Architecture", "Editorial"],
    summary:
      "Kinetika House is a sunlit terracotta architectural monograph pairing warm golden-hour photography with calm broadsheet chapter pacing.",
    storyParagraphs: [
      "Conceived as a printed architectural quarterly translated into the browser, Kinetika House balances monumental display typography with calm photographic rests. Every section mirrors the tactile rhythm of turning heavy uncoated stock.",
      "Navigation treats each pavilion room as a chapter spread, pairing hairline indexes with gentle horizontal drag strips and restrained motion curves designed to feel grounded rather than flashy.",
      "Prepared as an editorial specimen build inside The Farrelio Paper.",
    ],
    role: "Art Direction, Design & Creative Dev",
    deliverables: ["Editorial Web System", "Motion Choreography", "Gallery Drawer UI"],
    heroImage: "/images/proj-kinetika.jpg",
    thumbImage: "/images/proj-kinetika.jpg",
    objectPosition: "center center",
    galleryImages: [
      {
        src: "/images/proj-kinetika.jpg",
        caption: "Plate 01 · Sunlit terracotta pavilion with diagonal light beams.",
      },
      {
        src: "/images/craft-studio.jpg",
        caption: "Plate 02 · Proportion studies and grid drafting sheet.",
      },
      {
        src: "/images/proj-monolith.jpg",
        caption: "Plate 03 · Shadow rhythm study in monochrome concrete.",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "vesper-sound",
    title: "Vesper Sound",
    shortTitle: "Vesper Sound",
    client: "Vesper Audio Instruments",
    year: "2025",
    isNew: false,
    categories: ["Audio", "Interactive"],
    summary:
      "Vesper Sound documents an acoustic studio identity through sculptural brass materiality, chiaroscuro framing, and disciplined editorial pacing.",
    storyParagraphs: [
      "Product storytelling works best when materiality and shadow speak before a single specification sheet appears.",
      "Large headline blocks alternate with cropped sculptural studies, pacing technical notes like liner notes inside a heavy vinyl sleeve.",
      "Prepared as an original specimen study inside The Farrelio Paper.",
    ],
    role: "Visual Strategy & Web Engineering",
    deliverables: ["Product Narrative", "Interactive Showcase", "Motion System"],
    heroImage: "/images/editorial-sculpture.jpg",
    thumbImage: "/images/editorial-sculpture.jpg",
    objectPosition: "50% 42%",
    galleryImages: [
      {
        src: "/images/editorial-sculpture.jpg",
        caption: "Plate 01 · Brushed brass acoustic monolith on walnut plinth.",
      },
      {
        src: "/images/proj-kinetika.jpg",
        caption: "Plate 02 · Listening chamber warm terracotta acoustics.",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "meridian-craft",
    title: "Meridian Craft",
    shortTitle: "Meridian Craft",
    client: "Meridian Object Studio",
    year: "2025",
    isNew: false,
    categories: ["Branding", "Object"],
    summary:
      "Meridian Craft frames architectural drafting tools, geometric sketches, and tactile objects inside a classic serif monograph ledger.",
    storyParagraphs: [
      "Every object sits inside a clean hairline frame that protects the negative space around its silhouette.",
      "The digital experience mirrors a studio ledger: calm captions, material tags in inverted ink pills, and clear contact inquiry dispatch.",
      "Prepared as an original specimen record inside The Farrelio Paper.",
    ],
    role: "Brand Direction & Editorial Web",
    deliverables: ["Digital Monograph", "Grid Tokens", "Art Direction"],
    heroImage: "/images/craft-studio.jpg",
    thumbImage: "/images/craft-studio.jpg",
    objectPosition: "center center",
    galleryImages: [
      {
        src: "/images/craft-studio.jpg",
        caption: "Plate 01 · Drafting compass, walnut scale, and folded paper grids.",
      },
      {
        src: "/images/editorial-sculpture.jpg",
        caption: "Plate 02 · Cast brass studio object monograph study.",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "nocturne-press",
    title: "Nocturne Press",
    shortTitle: "Nocturne Press",
    client: "Nocturne Independent Books",
    year: "2025",
    isNew: false,
    categories: ["Publishing", "WebGL"],
    summary:
      "Nocturne Press celebrates editorial print craft, archival portraits, and procedural torn-paper screen transitions inspired by physical bindery.",
    storyParagraphs: [
      "Built around the metaphor of uncut signatures and galley proofs, Nocturne Press pairs classic drop-cap typography with an on-demand WebGL page curtain.",
      "The transition shader stays dormant when idle so battery and GPU budgets stay respectful while still giving page changes physical weight.",
      "Prepared as an original specimen study for Godlift Farrelio.",
    ],
    role: "Design, Shader Engineering & Dev",
    deliverables: ["WebGL Curtain", "Editorial System", "Book Spine Archive"],
    heroImage: "/images/portrait-side.jpg",
    thumbImage: "/images/portrait-side.jpg",
    objectPosition: "50% 25%",
    galleryImages: [
      {
        src: "/images/portrait-side.jpg",
        caption: "Plate 01 · Ink-and-gouache editorial profile proof.",
      },
      {
        src: "/images/portrait-main.jpg",
        caption: "Plate 02 · Frontispiece portrait companion plate.",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "velvet-frame",
    title: "Velvet Frame",
    shortTitle: "Velvet Frame",
    client: "Velvet Motion House",
    year: "2024",
    isNew: false,
    categories: ["Motion", "Portfolio"],
    summary:
      "An archival study showcasing title-sequence art direction and disciplined kinetic typography for cultural institutions and independent film.",
    storyParagraphs: [
      "Velvet Frame studies how frame timing, pauses, and typography weight turn static stills into memorable opening credits.",
      "Prepared as a studio archive entry inside The Farrelio Paper.",
    ],
    role: "Motion Direction",
    deliverables: ["Title System", "Web Index"],
    heroImage: "/images/portrait-main.jpg",
    thumbImage: "/images/portrait-main.jpg",
    imageFilter: "sepia(0.18) contrast(1.06)",
    objectPosition: "50% 22%",
    galleryImages: [
      { src: "/images/portrait-main.jpg", caption: "Plate 01 · Character portrait frame study." },
      { src: "/images/proj-monolith.jpg", caption: "Plate 02 · Monochrome framing sequence." },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "atelier-sable",
    title: "Atelier Sable",
    shortTitle: "Atelier Sable",
    client: "Sable Spatial Collective",
    year: "2024",
    isNew: false,
    categories: ["Spatial", "Brand"],
    summary:
      "Pairing tactile limestone arches and afternoon shadow geometry with understated editorial storytelling and calm exhibition indexes.",
    storyParagraphs: [
      "Focused on restraint, Atelier Sable replaces loud gradients with warm paper tones and razor-thin ink rules.",
      "Prepared as a studio archive entry inside The Farrelio Paper.",
    ],
    role: "Brand & Web Design",
    deliverables: ["Visual Identity", "Website Build"],
    heroImage: "/images/proj-kinetika.jpg",
    thumbImage: "/images/proj-kinetika.jpg",
    imageFilter: "saturate(0.72) contrast(1.08)",
    objectPosition: "75% 35%",
    galleryImages: [
      {
        src: "/images/proj-kinetika.jpg",
        caption: "Plate 01 · Vaulted plaster archway daylight study.",
        imageFilter: "saturate(0.72) contrast(1.08)",
      },
      { src: "/images/proj-solaris.jpg", caption: "Plate 02 · Gallery spatial prototype." },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "forma-chronicle",
    title: "Forma Chronicle",
    shortTitle: "Forma Chronicle",
    client: "Forma Type Journal",
    year: "2024",
    isNew: false,
    categories: ["Editorial", "Type"],
    summary:
      "An independent digital journal dedicated to condensed display headlines, serif reading columns, and long-form craft essays.",
    storyParagraphs: [
      "Built as a fast, accessible reading platform that honors classic broadsheet column hierarchy across every screen width.",
      "Prepared as a studio archive entry inside The Farrelio Paper.",
    ],
    role: "Editorial Design",
    deliverables: ["Type Scale", "Article System"],
    heroImage: "/images/proj-solaris.jpg",
    thumbImage: "/images/proj-solaris.jpg",
    imageFilter: "grayscale(1) contrast(1.1)",
    objectPosition: "20% 45%",
    galleryImages: [
      {
        src: "/images/proj-solaris.jpg",
        caption: "Plate 01 · Monochrome showroom grid study.",
        imageFilter: "grayscale(1) contrast(1.1)",
      },
      { src: "/images/craft-studio.jpg", caption: "Plate 02 · Editorial layout drafting proof." },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "stratum-studio",
    title: "Stratum Studio",
    shortTitle: "Stratum Studio",
    client: "Stratum Architecture",
    year: "2023",
    isNew: false,
    categories: ["Creative Dev", "Web"],
    summary:
      "An architecture portfolio built around layered concrete planes, strict grid discipline, and fluid horizontal/vertical reading modes.",
    storyParagraphs: [
      "Stratum Studio translates structural blueprint grids into responsive CSS layouts without sacrificing warmth or tactile character.",
      "Prepared as a studio archive entry inside The Farrelio Paper.",
    ],
    role: "Creative Development",
    deliverables: ["Design System", "Responsive Engineering"],
    heroImage: "/images/proj-monolith.jpg",
    thumbImage: "/images/proj-monolith.jpg",
    imageFilter: "contrast(1.22) brightness(0.92)",
    objectPosition: "50% 60%",
    galleryImages: [
      {
        src: "/images/proj-monolith.jpg",
        caption: "Plate 01 · Brutalist concrete perspective.",
        imageFilter: "contrast(1.22) brightness(0.92)",
      },
      { src: "/images/proj-kinetika.jpg", caption: "Plate 02 · Warm gallery lighting contrast." },
    ],
    liveLabel: "Specimen Preview",
  },
];

export const EDITION_METRICS = [
  { labelTop: "Selected Archive", labelMain: "Projects", value: "10" },
  { labelTop: "Design Systems", labelMain: "Crafted", value: "06" },
  { labelTop: "Shader Studies", labelMain: "WebGL", value: "04" },
  { labelTop: "Broadsheet Issue", labelMain: "Volume", value: "26" },
];

export interface TestimonialCard {
  id: string;
  quote: string;
  author: string;
  role: string;
  noteTag: string;
}

export const TESTIMONIAL_CARDS: TestimonialCard[] = [
  {
    id: "note-1",
    quote:
      "Rarely do typographic restraint and interactive engineering align this cleanly. Every screen feels authored like heavy print stock.",
    author: "Raka Pradipta",
    role: "Creative Director · Specimen",
    noteTag: "NOTE",
  },
  {
    id: "note-2",
    quote:
      "Godlift approaches motion with genuine editorial discipline: zero gimmickry, effortless pacing, and rock-solid responsiveness.",
    author: "Nadia Santoso",
    role: "Design Partner · Specimen",
    noteTag: "NOTE",
  },
  {
    id: "note-3",
    quote:
      "From the WebGL torn-paper transitions to keyboard-first accessibility, every micro-interaction reinforces the story without slowing the read.",
    author: "Bima Kusuma",
    role: "Lead Engineer · Specimen",
    noteTag: "NOTE",
  },
  {
    id: "note-4",
    quote:
      "A clear visual thesis carried through every detail, from condensed mastheads to calm case-study layouts that let the work breathe.",
    author: "Clara Wijaya",
    role: "Art Director · Specimen",
    noteTag: "NOTE",
  },
];

export interface AboutFact {
  label: string;
  value: string;
}

export interface AboutStory {
  headline: string;
  paragraphs: string[];
  colophonFacts: AboutFact[];
}

export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  scope: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  place: string;
  summary: string;
  focus: string;
  current?: boolean;
}

export interface ToolkitItem {
  name: string;
  detail: string;
}

export interface ToolkitGroup {
  index: string;
  title: string;
  items: ToolkitItem[];
}

export const ABOUT_STORY: AboutStory = {
  headline: "The Artisan Behind The Paper",
  paragraphs: [
    "Godlift Farrelio is an independent designer and creative developer based in Jakarta, Indonesia. Working between editorial art direction and front-end engineering, he shapes websites that carry the tactile discipline of heavy broadsheet print.",
    "Rather than chasing short-lived template trends, every commission begins with typographic proportion, strict hairline grids, and natural reading rhythm. Motion choreography and WebGL shaders enter only where they give transitions genuine physical weight.",
    "Across independent commissions and studio partnerships, direction and production code live under one roof so every spacing detail, keyboard interaction, and animation curve survives intact from sketch to browser.",
  ],
  colophonFacts: [
    { label: "Based In", value: "Jakarta, Indonesia" },
    { label: "Practice", value: "Direction & Creative Dev" },
    { label: "Availability", value: "Open for 2026" },
  ],
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    index: "01",
    title: "Art Direction & Editorial Systems",
    summary:
      "Shaping distinctive visual languages anchored in typography, proportion, and disciplined layout grids that feel authored rather than assembled from templates.",
    scope: ["Visual Direction", "Broadsheet Grids", "Type Hierarchy"],
  },
  {
    index: "02",
    title: "Interactive Web Design",
    summary:
      "Designing flagship portfolios, digital monographs, and brand publications with clear reading rhythms tailored from narrow phones to wide studio monitors.",
    scope: ["Flagship Websites", "Case Monographs", "Responsive UI"],
  },
  {
    index: "03",
    title: "Creative Front-End Engineering",
    summary:
      "Building resilient React and TypeScript interfaces with clean semantic structure, keyboard-first accessibility, and fast asset delivery.",
    scope: ["React & TypeScript", "Modern CSS", "Accessibility QA"],
  },
  {
    index: "04",
    title: "Motion & WebGL Craft",
    summary:
      "Choreographing scroll pacing, smooth inertia, and on-demand GLSL shaders so page changes feel tactile without competing against the content.",
    scope: ["GSAP & ScrollTrigger", "Lenis Inertia", "OGL & GLSL"],
  },
];

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    period: "2026 : Present",
    role: "Independent Creative Developer & Art Director",
    place: "The Farrelio Paper · Jakarta, ID",
    summary:
      "Directing and engineering editorial websites, interactive monographs, and custom motion systems for independent brands and cultural studios.",
    focus: "Art Direction · Editorial Systems · Creative Coding",
    current: true,
  },
  {
    period: "2024 : 2025",
    role: "Senior Interactive Designer",
    place: "Studio Meridian (Specimen) · Jakarta",
    summary:
      "Led flagship digital launches and typographic design systems while collaborating closely with engineering teams on motion timing and responsive polish.",
    focus: "Flagship Web · Type Systems · Motion Direction",
  },
  {
    period: "2023 : 2024",
    role: "Front-End Creative Technologist",
    place: "Kinetika Digital (Specimen) · Remote",
    summary:
      "Engineered bespoke React interfaces, scroll-driven narratives, and reusable UI primitives tuned for smooth frame pacing and clean accessibility.",
    focus: "React · TypeScript · GSAP · Performance",
  },
  {
    period: "2022 : 2023",
    role: "Visual & Editorial Designer",
    place: "Forma Practice (Specimen) · Jakarta",
    summary:
      "Crafted print-inspired brand publications, exhibition indexes, and grid foundations that informed a transition into interactive web publishing.",
    focus: "Editorial Layout · Print Craft · Brand Identity",
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    index: "01",
    title: "Design & Direction",
    items: [
      { name: "Figma", detail: "UI & Grids" },
      { name: "Editorial Typography", detail: "Hierarchy" },
      { name: "Interactive Prototyping", detail: "Flow & Timing" },
      { name: "Art Direction", detail: "Visual Systems" },
    ],
  },
  {
    index: "02",
    title: "Frontend & Core",
    items: [
      { name: "React 19", detail: "Architecture" },
      { name: "TypeScript", detail: "Type Safety" },
      { name: "Tailwind CSS", detail: "Design Tokens" },
      { name: "Vite", detail: "Fast Bundling" },
    ],
  },
  {
    index: "03",
    title: "Motion & WebGL",
    items: [
      { name: "GSAP & ScrollTrigger", detail: "Choreography" },
      { name: "Lenis", detail: "Scroll Inertia" },
      { name: "OGL / WebGL", detail: "Lightweight 3D" },
      { name: "GLSL Shaders", detail: "Paper Curtain" },
    ],
  },
  {
    index: "04",
    title: "Craft & Delivery",
    items: [
      { name: "Semantic HTML & ARIA", detail: "Keyboard A11y" },
      { name: "Multi-Viewport QA", detail: "320px to 1440px+" },
      { name: "Git & GitHub", detail: "Version Control" },
      { name: "Vercel", detail: "Edge Hosting" },
    ],
  },
];

export interface AwardGroup {
  id: string;
  title: string;
  count: string;
  entries: { title: string; project: string; year: string }[];
}

export const AWARDS_ACCORDION: AwardGroup[] = [
  {
    id: "design-honors",
    title: "Design Honours",
    count: "03",
    entries: [
      { title: "Editorial Direction Citation (Specimen)", project: "Solaris Atelier", year: "2026" },
      { title: "Architectural Web Monograph (Specimen)", project: "Kinetika House", year: "2026" },
      { title: "Print-to-Web Craft Feature (Specimen)", project: "Nocturne Press", year: "2025" },
    ],
  },
  {
    id: "interactive-craft",
    title: "Interactive Craft",
    count: "03",
    entries: [
      { title: "Motion Choreography Selection (Specimen)", project: "Vesper Sound", year: "2025" },
      { title: "On-Demand Shader Engineering (Specimen)", project: "Nocturne Press", year: "2025" },
      { title: "Kinetic Typography Study (Specimen)", project: "Velvet Frame", year: "2024" },
    ],
  },
  {
    id: "creative-direction",
    title: "Creative Direction",
    count: "02",
    entries: [
      { title: "Monochrome Exhibition Index (Specimen)", project: "Monolith Archive", year: "2026" },
      { title: "Object Identity Monograph (Specimen)", project: "Meridian Craft", year: "2025" },
    ],
  },
  {
    id: "systems-code",
    title: "Systems & Code",
    count: "02",
    entries: [
      { title: "Fluid Broadsheet Grid System (Specimen)", project: "Forma Chronicle", year: "2024" },
      { title: "Responsive Editorial Engine (Specimen)", project: "Stratum Studio", year: "2023" },
    ],
  },
];

export const PUBLICATIONS = [
  { issue: "01", title: "Editorial Motion Systems for the Modern Web", venue: "Design Forum · Specimen", year: "2026" },
  { issue: "02", title: "Translating Broadsheet Print Rhythm into Fluid CSS", venue: "Type Journal · Specimen", year: "2025" },
  { issue: "03", title: "Building On-Demand WebGL Transitions with OGL", venue: "Creative Code · Specimen", year: "2025" },
  { issue: "04", title: "Hairline Rules & Negative Space in Digital Archives", venue: "Archive Review · Specimen", year: "2024" },
  { issue: "05", title: "Responsive Typography from 320px to Cinema Displays", venue: "Studio Session · Specimen", year: "2024" },
  { issue: "06", title: "Independent Craft & Creative Development Notes", venue: "Maker Audio · Specimen", year: "2023" },
];
