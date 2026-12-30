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
  editionLabel: "Specimen Edition · Dummy Archive",
  roles: [
    "Digital Art Director",
    "Interactive Designer",
    "Creative Developer",
    "Godlift Farrelio.",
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
  craftCollage: "/images/proj-monolith.jpg",
  editorialTrophy: "/images/portrait-side.jpg",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "solaris-atelier",
    title: "Solaris Atelier",
    shortTitle: "Solaris Atelier",
    client: "Solaris Retail Concept (Dummy)",
    year: "2026",
    isNew: true,
    categories: ["Ecommerce", "Fashion"],
    summary:
      "Solaris Atelier is an editorial flagship store concept blending cool alabaster architecture with crisp broadsheet grids and tactile browsing transitions.",
    storyParagraphs: [
      "Designed as an antidote to cluttered storefront templates, Solaris Atelier frames each garment zone like a calm gallery vitrine. Generous margins, strict hairline dividers, and condensed titles guide the eye straight to product craft.",
      "Desktop visitors traverse seasonal editions horizontally while mobile shoppers get a streamlined vertical catalog index with fast thumb-friendly controls.",
      "All brand metadata and project notes in this edition are dummy specimens ready to be replaced with verified launches.",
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
        src: "/images/proj-solaris.jpg",
        caption: "Plate 03 · Recessed vitrine study in warm archival grade.",
        imageFilter: "sepia(0.28) contrast(1.06)",
        objectPosition: "left center",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "monolith-archive",
    title: "Monolith Archive",
    shortTitle: "Monolith Archive",
    client: "Monolith Foundation (Dummy)",
    year: "2025",
    isNew: true,
    categories: ["Digital", "Experience"],
    summary:
      "Monolith Archive is a stark monochrome exhibition index organizing architectural concrete studies through disciplined typography and diagonal light.",
    storyParagraphs: [
      "Inspired by mid-century museum catalogues, Monolith Archive strips ornament back to pure structure: ink, raw stone photography, and measured column grids.",
      "The reading interface preserves strict contrast ratios while introducing tactile ink-toggle controls for archival viewing.",
      "Copy and client credits represent placeholder entries for the Godlift Farrelio dummy portfolio edition.",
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
    client: "Kinetika Spatial Lab (Dummy)",
    year: "2026",
    isNew: true,
    categories: ["Architecture", "Editorial"],
    summary:
      "Kinetika House is a specimen digital monograph exploring architectural volume, warm darkroom toning, and quiet spatial pacing.",
    storyParagraphs: [
      "Conceived as a printed architectural quarterly translated into the browser, Kinetika House balances monumental display typography with calm photographic rests. Every section mirrors the tactile rhythm of turning heavy uncoated stock.",
      "Navigation treats each pavilion room as a chapter spread, pairing hairline indexes with gentle horizontal drag strips and restrained motion curves designed to feel grounded rather than flashy.",
      "This entry uses placeholder specimen copy prepared for Godlift Farrelio so real client case studies can be dropped into the same data structure without changing layout code.",
    ],
    role: "Art Direction, Design & Creative Dev",
    deliverables: ["Editorial Web System", "Motion Choreography", "Gallery Drawer UI"],
    heroImage: "/images/proj-monolith.jpg",
    thumbImage: "/images/proj-monolith.jpg",
    imageFilter: "sepia(0.55) contrast(1.12) brightness(0.9)",
    objectPosition: "25% 40%",
    galleryImages: [
      {
        src: "/images/proj-monolith.jpg",
        caption: "Plate 01 · Warm amber-toned concrete atrium study.",
        imageFilter: "sepia(0.55) contrast(1.12) brightness(0.9)",
      },
      {
        src: "/images/proj-solaris.jpg",
        caption: "Plate 02 · Warm plaster shelving proportion plate.",
        imageFilter: "sepia(0.38) contrast(1.06)",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "vesper-sound",
    title: "Vesper Sound",
    shortTitle: "Vesper Sound",
    client: "Vesper Audio Instruments (Dummy)",
    year: "2025",
    isNew: false,
    categories: ["Audio", "Interactive"],
    summary:
      "Vesper Sound documents a fictional studio identity through high-contrast chiaroscuro framing and disciplined editorial pacing.",
    storyParagraphs: [
      "Product storytelling works best when materiality and shadow speak before a single specification sheet appears.",
      "Large headline blocks alternate with cropped architectural studies, pacing technical notes like liner notes inside a vinyl sleeve.",
      "Prepared as a placeholder specimen project inside The Farrelio Paper.",
    ],
    role: "Visual Strategy & Web Engineering",
    deliverables: ["Product Narrative", "Interactive Showcase", "Motion System"],
    heroImage: "/images/proj-solaris.jpg",
    thumbImage: "/images/proj-solaris.jpg",
    imageFilter: "hue-rotate(-14deg) saturate(1.18) contrast(1.08) brightness(0.94)",
    objectPosition: "80% 55%",
    galleryImages: [
      {
        src: "/images/proj-solaris.jpg",
        caption: "Plate 01 · Studio shelving rhythm in evening tone.",
        imageFilter: "hue-rotate(-14deg) saturate(1.18) contrast(1.08) brightness(0.94)",
      },
      {
        src: "/images/proj-monolith.jpg",
        caption: "Plate 02 · Acoustic concrete geometry study.",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "meridian-craft",
    title: "Meridian Craft",
    shortTitle: "Meridian Craft",
    client: "Meridian Object Studio (Dummy)",
    year: "2024",
    isNew: false,
    categories: ["Branding", "Object"],
    summary:
      "Meridian Craft frames sculptural plinths and ceramic forms against calm architectural planes and classic serif monograph layouts.",
    storyParagraphs: [
      "Every object sits inside a clean hairline frame that protects the negative space around its silhouette.",
      "The digital experience mirrors a studio ledger: calm captions, material tags in inverted ink pills, and clear contact inquiry dispatch.",
      "All details shown here are dummy specimen records for previewing layout structure.",
    ],
    role: "Brand Direction & Editorial Web",
    deliverables: ["Digital Monograph", "Grid Tokens", "Art Direction"],
    heroImage: "/images/proj-solaris.jpg",
    thumbImage: "/images/proj-solaris.jpg",
    imageFilter: "sepia(0.26) saturate(0.85) contrast(1.04)",
    objectPosition: "50% 72%",
    galleryImages: [
      {
        src: "/images/proj-solaris.jpg",
        caption: "Plate 01 · Travertine plinth display cluster.",
        imageFilter: "sepia(0.26) saturate(0.85) contrast(1.04)",
        objectPosition: "50% 72%",
      },
      {
        src: "/images/proj-monolith.jpg",
        caption: "Plate 02 · Gallery plinth lighting test.",
      },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "nocturne-press",
    title: "Nocturne Press",
    shortTitle: "Nocturne Press",
    client: "Nocturne Independent Books (Dummy)",
    year: "2024",
    isNew: false,
    categories: ["Publishing", "WebGL"],
    summary:
      "Nocturne Press celebrates editorial print craft, archival portraits, and procedural torn-paper screen transitions inspired by physical bindery.",
    storyParagraphs: [
      "Built around the metaphor of uncut signatures and galley proofs, Nocturne Press pairs classic drop-cap typography with an on-demand WebGL page curtain.",
      "The transition shader stays dormant when idle so battery and GPU budgets stay respectful while still giving page changes physical weight.",
      "Placeholder dummy case study for Godlift Farrelio's portfolio blueprint.",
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
    client: "Velvet Motion House (Dummy)",
    year: "2024",
    isNew: false,
    categories: ["Motion", "Portfolio"],
    summary:
      "Dummy archive entry showcasing title-sequence art direction and disciplined kinetic typography for film and cultural institutions.",
    storyParagraphs: [
      "Velvet Frame studies how frame timing, pauses, and typography weight turn static stills into memorable opening credits.",
      "This dummy archive entry rounds out the horizontal bookshelf index on /work.",
    ],
    role: "Motion Direction",
    deliverables: ["Title System", "Web Index"],
    heroImage: "/images/portrait-main.jpg",
    thumbImage: "/images/portrait-main.jpg",
    imageFilter: "sepia(0.2) contrast(1.08)",
    objectPosition: "50% 24%",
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
    client: "Sable Spatial Collective (Dummy)",
    year: "2023",
    isNew: false,
    categories: ["Spatial", "Brand"],
    summary:
      "Dummy specimen entry pairing tactile limestone textures with understated editorial storytelling and calm product indexes.",
    storyParagraphs: [
      "Focused on restraint, Atelier Sable replaces loud gradients with warm paper tones and razor-thin ink rules.",
      "Placeholder copy provided for initial layout testing.",
    ],
    role: "Brand & Web Design",
    deliverables: ["Visual Identity", "Website Build"],
    heroImage: "/images/proj-monolith.jpg",
    thumbImage: "/images/proj-monolith.jpg",
    imageFilter: "brightness(1.06) contrast(0.95) sepia(0.24)",
    objectPosition: "75% 30%",
    galleryImages: [
      {
        src: "/images/proj-monolith.jpg",
        caption: "Plate 01 · Diagonal daylight beam study.",
        imageFilter: "brightness(1.06) contrast(0.95) sepia(0.24)",
      },
      { src: "/images/proj-solaris.jpg", caption: "Plate 02 · Retail spatial prototype." },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "forma-chronicle",
    title: "Forma Chronicle",
    shortTitle: "Forma Chronicle",
    client: "Forma Journal (Dummy)",
    year: "2023",
    isNew: false,
    categories: ["Editorial", "Type"],
    summary:
      "Dummy specimen journal dedicated to condensed grotesk headlines, serif reading columns, and long-form design essays.",
    storyParagraphs: [
      "Built as a fast, accessible reading platform that honors classic broadsheet column hierarchy across every screen width.",
      "Placeholder archive item inside The Farrelio Paper.",
    ],
    role: "Editorial Design",
    deliverables: ["Type Scale", "Article System"],
    heroImage: "/images/proj-solaris.jpg",
    thumbImage: "/images/proj-solaris.jpg",
    imageFilter: "grayscale(1) contrast(1.08)",
    objectPosition: "20% 45%",
    galleryImages: [
      {
        src: "/images/proj-solaris.jpg",
        caption: "Plate 01 · Monochrome showroom grid study.",
        imageFilter: "grayscale(1) contrast(1.08)",
      },
      { src: "/images/portrait-side.jpg", caption: "Plate 02 · Editorial feature illustration." },
    ],
    liveLabel: "Specimen Preview",
  },
  {
    slug: "stratum-studio",
    title: "Stratum Studio",
    shortTitle: "Stratum Studio",
    client: "Stratum Architecture (Dummy)",
    year: "2023",
    isNew: false,
    categories: ["Creative Dev", "Web"],
    summary:
      "Dummy architecture portfolio built around layered planes, clear grid discipline, and fluid horizontal/vertical reading modes.",
    storyParagraphs: [
      "Stratum Studio translates structural blueprint grids into responsive CSS layouts without sacrificing warmth or tactile character.",
      "Placeholder archive entry for Godlift Farrelio.",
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
      { src: "/images/proj-solaris.jpg", caption: "Plate 02 · Alabaster ceiling geometry." },
    ],
    liveLabel: "Specimen Preview",
  },
];

export const EDITION_METRICS = [
  { labelTop: "Specimen Issue", labelMain: "Edition", value: "01" },
  { labelTop: "Archive Projects", labelMain: "Listed", value: "10" },
  { labelTop: "Core Chapters", labelMain: "Routes", value: "06" },
  { labelTop: "Dummy Status", labelMain: "Volume", value: "26" },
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
      "Placeholder editorial quote: Swap this specimen card with a verified collaborator note once client testimonials are ready.",
    author: "Dummy Note 01",
    role: "Creative Director · Placeholder",
    noteTag: "SPECIMEN",
  },
  {
    id: "note-2",
    quote:
      "Placeholder editorial quote: Focus on specific craft outcomes, motion restraint, and collaborative delivery when adding real feedback.",
    author: "Dummy Note 02",
    role: "Design Partner · Placeholder",
    noteTag: "SPECIMEN",
  },
  {
    id: "note-3",
    quote:
      "Placeholder editorial quote: Every card supports hover, click, tap, and keyboard navigation so no quote stays clipped on any device.",
    author: "Dummy Note 03",
    role: "Founder · Placeholder",
    noteTag: "SPECIMEN",
  },
  {
    id: "note-4",
    quote:
      "Placeholder editorial quote: Reserve this stacked coupon deck for real client praise or remove the section before final launch.",
    author: "Dummy Note 04",
    role: "Lead Engineer · Placeholder",
    noteTag: "SPECIMEN",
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
    title: "Design Honors",
    count: "03",
    entries: [
      { title: "Placeholder Award Entry 01", project: "Solaris Atelier", year: "2026" },
      { title: "Placeholder Award Entry 02", project: "Kinetika House", year: "2026" },
      { title: "Placeholder Award Entry 03", project: "Nocturne Press", year: "2024" },
    ],
  },
  {
    id: "interactive-craft",
    title: "Interactive Craft",
    count: "03",
    entries: [
      { title: "Placeholder Motion Mention 01", project: "Vesper Sound", year: "2025" },
      { title: "Placeholder Shader Feature 02", project: "Nocturne Press", year: "2024" },
      { title: "Placeholder Micro-Interaction 03", project: "Velvet Frame", year: "2024" },
    ],
  },
  {
    id: "creative-direction",
    title: "Creative Direction",
    count: "02",
    entries: [
      { title: "Placeholder Editorial Selection", project: "Monolith Archive", year: "2025" },
      { title: "Placeholder Identity Feature", project: "Meridian Craft", year: "2024" },
    ],
  },
  {
    id: "systems-code",
    title: "Systems & Code",
    count: "02",
    entries: [
      { title: "Placeholder Performance Study", project: "Forma Chronicle", year: "2023" },
      { title: "Placeholder Responsive Showcase", project: "Stratum Studio", year: "2023" },
    ],
  },
];

export const PUBLICATIONS = [
  { issue: "01", title: "Dummy Talk · Editorial Motion Systems", venue: "Design Forum (Sample)", year: "2026" },
  { issue: "02", title: "Dummy Essay · Print Rhythm on the Web", venue: "Type Journal (Sample)", year: "2025" },
  { issue: "03", title: "Dummy Interview · Tactile Shaders", venue: "Creative Code (Sample)", year: "2025" },
  { issue: "04", title: "Dummy Feature · Broadsheet Layouts", venue: "Archive Review (Sample)", year: "2024" },
  { issue: "05", title: "Dummy Workshop · Fluid Grid Math", venue: "Studio Session (Sample)", year: "2024" },
  { issue: "06", title: "Dummy Podcast · Independent Craft", venue: "Maker Audio (Sample)", year: "2023" },
];
