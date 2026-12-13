import type { Picture } from "./site";
import { images } from "./images";

/** A picture that only stands in for the project's own imagery (draft preview only). */
export type ProjectPicture = Picture & { placeholder?: boolean };

/** Gallery block of a case study. Rendered only when it has content. */
export type ProjectGallery = { items: (ProjectPicture & { caption?: string })[] };

/** A numbered note pinned to a point of a photograph (x, y in % of its width and height). */
export type DetailNote = { x: number; y: number; title: string; text: string };

/** Template: one photograph with numbered notes on its details. */
export type ProjectDetails = { picture: ProjectPicture; notes: DetailNote[] } | null;

/** Template: one room of the walkthrough. */
export type ProjectRoom = { name: string; text: string | null; picture: ProjectPicture };

export type Project = {
  slug: string;
  name: string;
  status: "draft" | "published";
  order: number;
  featured: boolean;
  category: string;
  location: string | null;
  style: string | null;
  /** Work completed during previous employment must say so, with team attribution. */
  attribution: string | null;
  summary: string | null;
  cover: ProjectPicture | null;
  story: {
    overview: string | null;
    brief: string | null;
    challenge: string | null;
    concept: string | null;
    solution: string | null;
    contribution: string | null;
  };
  designDirection: string[];
  palette: { name: string; hex: string }[];
  materials: string[];
  furniture: string[];
  layouts: ProjectGallery; // 2D floor plans and technical drawings
  renders: ProjectGallery; // 3D visualisations
  photography: ProjectGallery; // actual photographs
  credits: string[];
  /** Annotated details: numbered notes on the things that make a room. */
  details: ProjectDetails;
  /** Room-by-room walkthrough. */
  rooms: ProjectRoom[];
};

const empty = { items: [] };

export const projects: Project[] = [
  {
    slug: "sobha-royal-pavilion",
    name: "SOBHA Royal Pavilion",
    status: "draft", // publish only after the owner confirms content and permissions
    order: 1,
    featured: true,
    category: "Residential Interior Design",
    location: "Bengaluru, India",
    style: "Neo-Classical",
    attribution: null, // e.g. "Designed while at Livspace, with the Livspace design team" — owner to confirm
    summary: null,
    cover: null,
    story: { overview: null, brief: null, challenge: null, concept: null, solution: null, contribution: null },
    designDirection: [
      "Elegant neo-classical residential interiors",
      "Traditional Indian Pichwai artwork",
      "Refined luxury",
      "A warm and homely atmosphere",
      "A balance between cultural identity and contemporary residential living",
    ],
    palette: [],
    materials: [],
    furniture: [],
    layouts: empty,
    renders: empty,
    photography: empty,
    credits: [],
    details: null,
    rooms: [],
  },
  {
    slug: "abhigna-misty-woods",
    name: "ABHIGNA Misty Woods",
    status: "draft",
    order: 2,
    featured: true,
    category: "Residential Interior Design",
    location: null,
    style: null,
    attribution: null,
    summary: null,
    cover: null,
    story: { overview: null, brief: null, challenge: null, concept: null, solution: null, contribution: null },
    designDirection: [],
    palette: [],
    materials: [],
    furniture: [],
    layouts: empty,
    renders: empty,
    photography: empty,
    credits: [],
    details: null,
    rooms: [],
  },
];

/* ---------- placeholder imagery for the case-study template ----------
   Library photographs that fill an empty draft until the project's own imagery arrives.
   Drafts are shown on the live site for now (owner's decision), each stand-in image marked
   "Placeholder" and each draft page kept out of search engines and the sitemap. A published
   project never gets placeholders: it must show only the atelier's own work. */

const placeholderCaption = "Placeholder image — to be replaced with the project's own";
const ph = (pic: Picture): ProjectPicture => ({ ...pic, placeholder: true });
const phGallery = (pics: Picture[]): ProjectGallery => ({ items: pics.map((pic) => ({ ...ph(pic), caption: placeholderCaption })) });

type PlaceholderSet = Pick<Project, "cover" | "renders" | "photography" | "details" | "rooms">;

/* The notes and room names below describe the stand-in photographs, not the project. */
const placeholderSets: Record<string, PlaceholderSet> = {
  "sobha-royal-pavilion": {
    cover: ph(images.loungeDarkGold),
    renders: phGallery([images.livingMarbleLounge, images.consoleStyled, images.diningTeal]),
    photography: phGallery([images.chairPanelledWall, images.wardrobeLit, images.livingBeamedArches]),
    details: {
      picture: ph(images.loungeDarkGold),
      notes: [
        { x: 28, y: 36, title: "Cluster of globe pendants", text: "Hung at staggered heights, so the light pools low beside the sofa." },
        { x: 42, y: 30, title: "Gold-leaf artworks", text: "A pair of framed pieces in warm metal: the room's one bright note." },
        { x: 22, y: 66, title: "Glowing table lamp", text: "A soft cube of light at seating height for the evenings." },
        { x: 64, y: 79, title: "Copper accents", text: "Low bowls on the table echo the gold of the artworks." },
      ],
    },
    rooms: [
      { name: "Foyer", text: null, picture: ph(images.consoleStyled) },
      { name: "Living Room", text: null, picture: ph(images.livingMarbleLounge) },
      { name: "Dining", text: null, picture: ph(images.diningTeal) },
      { name: "Bedroom", text: null, picture: ph(images.wardrobeLit) },
    ],
  },
  "abhigna-misty-woods": {
    cover: ph(images.livingOpenTerrace),
    renders: phGallery([images.kitchenIslandOpen, images.livingLakeView, images.apartmentCorner]),
    photography: phGallery([images.kitchenWhite, images.vanityMirror, images.windowIronwork]),
    details: {
      picture: ph(images.kitchenIslandOpen),
      notes: [
        { x: 56, y: 30, title: "Glass globe pendants", text: "Four in a line, stepping down along the length of the island." },
        { x: 62, y: 70, title: "Waterfall island", text: "The white stone top folds down to the floor at its end." },
        { x: 34, y: 78, title: "Warm timber fronts", text: "Wood-grain cabinetry beneath the cool stone." },
        { x: 80, y: 52, title: "Linear fireplace wall", text: "A textured panel that anchors the living area beyond." },
      ],
    },
    rooms: [
      { name: "Living Room", text: null, picture: ph(images.livingOpenTerrace) },
      { name: "Kitchen", text: null, picture: ph(images.kitchenWhite) },
      { name: "Reading Corner", text: null, picture: ph(images.apartmentCorner) },
      { name: "Bath", text: null, picture: ph(images.vanityMirror) },
    ],
  },
};

/** A draft with its empty image slots filled by placeholders; a published project is returned as it is. */
function withPlaceholders(p: Project): Project {
  const set = placeholderSets[p.slug];
  if (p.status !== "draft" || !set) return p;
  return {
    ...p,
    cover: p.cover ?? set.cover,
    renders: p.renders.items.length ? p.renders : set.renders,
    photography: p.photography.items.length ? p.photography : set.photography,
    details: p.details ?? set.details,
    rooms: p.rooms.length ? p.rooms : set.rooms,
  };
}

export function visibleProjects() {
  return projects
    .map(withPlaceholders)
    .sort((a, b) => a.order - b.order);
}

export function findProject(slug: string) {
  return visibleProjects().find((p) => p.slug === slug) ?? null;
}
