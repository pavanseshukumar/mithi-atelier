/* =====================================================================
   MITHI ATELIER — SITE CONTENT
   ---------------------------------------------------------------------
   Every word and picture on the site comes from this file.
   Anything marked  // SAMPLE  is placeholder copy written so the design
   can be seen at full density. Replace it with the real content.

   Pictures: placeholders are Unsplash photographs served by picsum.photos.
   To use real photographs, drop them in /public/images/... and set
   `src: "/images/your-file.jpg"` with the real width and height.
   ===================================================================== */

export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** Placeholder photograph from picsum.photos at an exact crop. */
const ph = (id: number, width: number, height: number, alt: string): Picture => ({
  src: `https://picsum.photos/id/${id}/${width}/${height}`,
  alt,
  width,
  height,
});

/* ---------------------------------------------------------------------
   Studio
   --------------------------------------------------------------------- */
export const studio = {
  name: "Mithi Atelier",
  /** The one plain sentence under the name on the first screen. */
  description: // SAMPLE
    "An interior design studio shaping homes and hospitality spaces around light, material and the way you live.",
  email: "hello@mithiatelier.com", // SAMPLE
  phone: "+91 00000 00000", // SAMPLE
  instagram: { label: "Instagram", href: "https://instagram.com/" }, // SAMPLE
  city: "Studio city", // SAMPLE — e.g. "Hyderabad, India"
  replyTime: "We reply within two working days.", // SAMPLE
  legal: "© 2026 Mithi Atelier", // SAMPLE
};

export const nav = {
  left: [
    { label: "Work", href: "/#work" },
    { label: "Studio", href: "/#studio" },
  ],
  action: { label: "Start a project", href: "/#brief" },
};

/* ---------------------------------------------------------------------
   Home — first screen
   --------------------------------------------------------------------- */
export const hero = {
  /** Two short lines, max ~9 characters each so the stepped title fits a phone. */
  lines: ["Mithi", "Atelier"] as const,
  cta: { label: "See the work", href: "/#work" },
  pictureSmall: ph(311, 960, 600, "A wooden chair beside a curtained window at dusk"),
  pictureTall: ph(625, 960, 1200, "A wooden dining table with white chairs beside tall windows"),
};

/* ---------------------------------------------------------------------
   Intro — the pinned statement (keep it to ~20 words)
   --------------------------------------------------------------------- */
export const intro = {
  statement: // SAMPLE
    "We design slowly: around the light a room gets, the hands that will use it, and materials that age well.",
  pictures: [
    ph(834, 900, 1125, "Three framed prints on a pale wall above a dark tufted bench"),
    ph(208, 1200, 750, "A many-paned window in a dark room looking onto green trees"),
    ph(691, 800, 800, "A green mug on a bedside table beside white bedding"),
  ],
};

/* ---------------------------------------------------------------------
   Projects — used on the home page and on /work/[slug]
   --------------------------------------------------------------------- */
export type Project = {
  slug: string;
  name: string;
  kind: string; // e.g. "Residence", "Café", "Apartment"
  place: string;
  year: string;
  summary: string; // one line, shown on the home page
  body: string[]; // paragraphs on the project page
  facts: { label: string; value: string }[];
  cover: Picture;
  gallery: Picture[];
};

export const projects: Project[] = [
  {
    slug: "courtyard-house", // SAMPLE
    name: "Courtyard House",
    kind: "Residence",
    place: "Location",
    year: "2025",
    summary: "A family home turned inward, around a planted court and a long oak table.",
    body: [
      "The house had good bones and poor light. We opened the plan towards the courtyard, lowered the sills so the planting reads from every seat, and gave the family one long table instead of three rooms they never used.",
      "Walls are finished in lime plaster tinted with the soil from the site; the joinery is oiled oak, built by a workshop twenty minutes away.",
    ],
    facts: [
      { label: "Scope", value: "Full interior, joinery, lighting" },
      { label: "Area", value: "— sq ft" },
      { label: "Photography", value: "—" },
    ],
    cover: ph(625, 1500, 1000, "A wooden dining table with white chairs beside tall windows"),
    gallery: [
      ph(311, 1200, 1500, "A wooden chair by a curtained window"),
      ph(305, 1600, 1000, "A small table with a vase of branches on a balcony"),
      ph(834, 1200, 1200, "Framed prints above a dark bench"),
    ],
  },
  {
    slug: "linen-apartment", // SAMPLE
    name: "Linen Apartment",
    kind: "Apartment",
    place: "Location",
    year: "2025",
    summary: "Two bedrooms, one view, and storage hidden in every wall.",
    body: [
      "A compact apartment for a couple who work from home. Everything that could be built in was built in, so the rooms could stay almost empty.",
      "Linen at the windows, cane on the cupboard fronts, and a single deep green in the study.",
    ],
    facts: [
      { label: "Scope", value: "Interior, storage, styling" },
      { label: "Area", value: "— sq ft" },
      { label: "Photography", value: "—" },
    ],
    cover: ph(691, 1200, 1500, "A green mug on a bedside table beside white bedding"),
    gallery: [
      ph(208, 1600, 1000, "A window onto green trees"),
      ph(1068, 1200, 1200, "A plant in a vase against a blue wall"),
      ph(625, 1600, 1000, "A dining table beside windows"),
    ],
  },
  {
    slug: "tea-room", // SAMPLE
    name: "The Tea Room",
    kind: "Café",
    place: "Location",
    year: "2024",
    summary: "A forty-seat tea room with one bar, warm plaster and morning light.",
    body: [
      "The brief was a room people would stay in. We kept the seating low, the bar long, and every surface warm to the hand.",
      "Brass ages at the counter edge; terrazzo on the floor carries chips of the same stone used outside.",
    ],
    facts: [
      { label: "Scope", value: "Hospitality interior, furniture" },
      { label: "Seats", value: "40" },
      { label: "Photography", value: "—" },
    ],
    cover: ph(42, 1600, 900, "A coffee cup on a long wooden table inside a bright café"),
    gallery: [
      ph(635, 1200, 1500, "Enamel mugs and a teapot on a wooden table"),
      ph(192, 1600, 1000, "People at café tables before large windows"),
      ph(225, 1200, 1200, "A glass teapot beside yellow flowers"),
    ],
  },
  {
    slug: "garden-studio", // SAMPLE
    name: "Garden Studio",
    kind: "Workspace",
    place: "Location",
    year: "2024",
    summary: "A potter's studio at the end of a garden, built around one north window.",
    body: [
      "One room, one window, one long bench. The studio needed steady light for glazing and floors that forgive wet clay.",
      "We kept to three materials: brick, raw timber and lime wash.",
    ],
    facts: [
      { label: "Scope", value: "Interior, fit-out" },
      { label: "Area", value: "— sq ft" },
      { label: "Photography", value: "—" },
    ],
    cover: ph(305, 1500, 1000, "A small table with a vase of branches on a balcony"),
    gallery: [
      ph(210, 1600, 1000, "An old brick wall"),
      ph(1068, 1200, 1500, "A plant in a vase against a blue wall"),
      ph(311, 1200, 1200, "A chair by a curtained window"),
    ],
  },
  {
    slug: "hill-retreat", // SAMPLE
    name: "Hill Retreat",
    kind: "Guest house",
    place: "Location",
    year: "2023",
    summary: "Six guest rooms where the furniture was made by the valley's carpenters.",
    body: [
      "Six rooms, each facing a different slope. We designed the furniture with carpenters from the valley and let each room take one colour from its view.",
      "Beds face the windows; desks face the walls.",
    ],
    facts: [
      { label: "Scope", value: "Hospitality interior, furniture" },
      { label: "Rooms", value: "6" },
      { label: "Photography", value: "—" },
    ],
    cover: ph(546, 1200, 1500, "A vaulted stone corridor lit by warm light"),
    gallery: [
      ph(564, 1600, 1000, "Curving sandstone walls"),
      ph(691, 1200, 1200, "A bedside table and white bedding"),
      ph(208, 1200, 1500, "A window onto green trees"),
    ],
  },
  {
    slug: "reading-room", // SAMPLE
    name: "Reading Room",
    kind: "Residence",
    place: "Location",
    year: "2023",
    summary: "A library for six thousand books and one armchair.",
    body: [
      "A collector asked for a room that could hold every book and still feel like a place to sit. Shelving runs floor to ceiling on three walls; the fourth is a window seat.",
    ],
    facts: [
      { label: "Scope", value: "Joinery, lighting, furniture" },
      { label: "Area", value: "— sq ft" },
      { label: "Photography", value: "—" },
    ],
    cover: ph(834, 1600, 900, "Framed prints above a dark tufted bench"),
    gallery: [
      ph(508, 1200, 1500, "Tall pale vaults in warm light"),
      ph(42, 1600, 1000, "A long wooden table in a bright room"),
      ph(625, 1200, 1200, "Chairs beside tall windows"),
    ],
  },
];

/** A two-line remark set alone beside the third project. */
export const workRemark = // SAMPLE
  "We take on a handful of projects a year, so each one gets our full attention.";

/* ---------------------------------------------------------------------
   Showcase — one project opened up as a band of four pictures
   --------------------------------------------------------------------- */
export const showcase = {
  heading: "Inside the Tea Room", // SAMPLE
  slug: "tea-room",
  panelTitle: ["Morning light,", "forty seats"], // SAMPLE
  caption: "The Tea Room, 2024. Lime plaster, brass, terrazzo.", // SAMPLE
  panels: [
    ph(42, 1400, 1100, "A long wooden table inside a bright café"),
    ph(635, 600, 1100, "Enamel mugs and a teapot on a wooden table"),
    ph(192, 900, 1100, "People at café tables before large windows"),
    ph(225, 600, 1100, "A glass teapot beside yellow flowers"),
  ],
};

/* ---------------------------------------------------------------------
   About / studio
   --------------------------------------------------------------------- */
export const about = {
  heading: "A small studio", // SAMPLE
  lead: // SAMPLE
    "Mithi Atelier is led by its founder, who draws every room by hand before it is drawn on a screen. We work with a close circle of carpenters, metalworkers and upholsterers.",
  overlay: // SAMPLE
    "The studio keeps a library of samples: plasters, stones, timbers and cloths. Clients choose with their hands, not from a screen.",
  picture: ph(42, 1600, 1000, "A long wooden table in a bright room"),
  /** Four short facts under the plan tile. */
  facts: [
    { label: "Practice", value: "Homes and hospitality" }, // SAMPLE
    { label: "Studio visits", value: "By appointment" }, // SAMPLE
    { label: "Projects a year", value: "A handful" }, // SAMPLE
    { label: "Based in", value: "Studio city" }, // SAMPLE
  ],
};

/* ---------------------------------------------------------------------
   Process — three stages, each opens with a run-in phrase
   --------------------------------------------------------------------- */
export const process = {
  heading: "How a room is made", // SAMPLE
  stages: [
    {
      runIn: "At the first meeting,", // SAMPLE
      text: "we visit the space, listen to how you live in it, and measure everything. You leave with a written brief and a fee.",
      picture: ph(311, 900, 1200, "A wooden chair by a curtained window"),
    },
    {
      runIn: "Over the following weeks,", // SAMPLE
      text: "we draw the plan, build a sample board you can hold, and settle every finish, light and piece of furniture with you.",
      picture: ph(210, 900, 900, "Close-up of an old brick wall"),
    },
    {
      runIn: "By handover,", // SAMPLE
      text: "our makers have built, fitted and finished the room, and we have styled it down to the last cushion.",
      picture: ph(625, 1600, 1000, "A finished dining room beside tall windows"),
    },
  ],
};

/* ---------------------------------------------------------------------
   Services — the table, grouped
   --------------------------------------------------------------------- */
export const services = {
  heading: ["From the first plan", "to the last cushion"], // SAMPLE
  label: "Services",
  picture: ph(1068, 900, 1125, "A small plant in a vase against a blue wall"),
  groups: [
    // SAMPLE — replace with the real list of services
    [
      { kind: "Design", name: "Full interior design" },
      { kind: "Design", name: "Space planning" },
      { kind: "Design", name: "Kitchens and joinery" },
      { kind: "Design", name: "Lighting design" },
    ],
    [
      { kind: "Make", name: "Furniture made to order" },
      { kind: "Make", name: "Material sourcing" },
      { kind: "Make", name: "Site supervision" },
    ],
    [
      { kind: "Finish", name: "Styling and art" },
      { kind: "Finish", name: "A single consultation" },
    ],
  ],
};

/* ---------------------------------------------------------------------
   The live thing — "Compose your room": pick a room and materials,
   see them laid out as a sample board, send it as a brief.
   --------------------------------------------------------------------- */
export const brief = {
  heading: "Compose your room",
  sentence: // SAMPLE
    "Pick a room and the materials you are drawn to. We will lay them out as a sample board, and you can send it to us as the start of a brief.",
  rooms: ["Living room", "Kitchen", "Bedroom", "Bathroom", "Workspace", "Café or restaurant"],
  materials: [
    // Swatch colours are drawn in flat colour; replace with photographs of real samples later.
    { id: "lime", name: "Lime plaster", color: "#d9cdb4", ink: "#2b170a" },
    { id: "oak", name: "Smoked oak", color: "#6b4a2b", ink: "#e4e0cf" },
    { id: "terrazzo", name: "Terrazzo", color: "#b9ad9b", ink: "#2b170a" },
    { id: "brass", name: "Brushed brass", color: "#b8913f", ink: "#2b170a" },
    { id: "linen", name: "Natural linen", color: "#cfc3aa", ink: "#2b170a" },
    { id: "cane", name: "Cane", color: "#c49a5c", ink: "#2b170a" },
    { id: "clay", name: "Clay tile", color: "#9a5a3a", ink: "#e4e0cf" },
    { id: "olive", name: "Olive green", color: "#525e1b", ink: "#e4e0cf" },
    { id: "stone", name: "Grey stone", color: "#8b867a", ink: "#1e1a14" },
  ],
};

/* ---------------------------------------------------------------------
   Contact
   --------------------------------------------------------------------- */
export const contact = {
  sentence: // SAMPLE
    "We take on a few homes and hospitality spaces each year, and like to hear about yours early.",
  question: "Have a space in mind?",
  picture: ph(1068, 400, 400, "A small plant in a vase against a blue wall"),
};

export const footer = {
  columns: [
    {
      title: "Studio",
      links: [
        { label: "Work", href: "/#work" },
        { label: "Studio", href: "/#studio" },
        { label: "Process", href: "/#process" },
      ],
    },
    {
      title: "Projects",
      links: [
        { label: "Services", href: "/#services" },
        { label: "Compose your room", href: "/#brief" },
      ],
    },
    {
      title: "Elsewhere",
      links: [{ label: "Instagram", href: "https://instagram.com/" }], // SAMPLE
    },
  ],
  credit: "Placeholder photographs from Unsplash via picsum.photos.",
};
