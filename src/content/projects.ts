import type { Picture } from "./site";
import { images } from "./images";

/** A picture that only stands in for the project's own imagery (draft preview only). */
export type ProjectPicture = Picture & { placeholder?: boolean };

/** Gallery block of a case study. Rendered only when it has content. */
export type ProjectGallery = { items: (ProjectPicture & { caption?: string })[] };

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
  },
];

/** Draft projects are visible only when SHOW_DRAFTS=1 (local design review), never in production. */
export const showDrafts = process.env.SHOW_DRAFTS === "1" && process.env.NODE_ENV !== "production";

/* ---------- placeholder imagery for the case-study template ----------
   Library photographs that fill an empty draft so its layout can be reviewed. They are used
   only for drafts in local preview, each marked "Placeholder", and never for a published
   project: the portfolio must show only the atelier's own work. */

const placeholderCaption = "Placeholder image — to be replaced with the project's own";
const ph = (pic: Picture): ProjectPicture => ({ ...pic, placeholder: true });
const phGallery = (pics: Picture[]): ProjectGallery => ({ items: pics.map((pic) => ({ ...ph(pic), caption: placeholderCaption })) });

const placeholderSets: Record<string, Pick<Project, "cover" | "renders" | "photography">> = {
  "sobha-royal-pavilion": {
    cover: ph(images.loungeDarkGold),
    renders: phGallery([images.livingMarbleLounge, images.consoleStyled, images.diningTeal]),
    photography: phGallery([images.chairPanelledWall, images.wardrobeLit, images.livingBeamedArches]),
  },
  "abhigna-misty-woods": {
    cover: ph(images.livingOpenTerrace),
    renders: phGallery([images.kitchenIslandOpen, images.livingLakeView, images.apartmentCorner]),
    photography: phGallery([images.kitchenWhite, images.vanityMirror, images.windowIronwork]),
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
  };
}

export function visibleProjects() {
  return projects
    .filter((p) => p.status === "published" || showDrafts)
    .map(withPlaceholders)
    .sort((a, b) => a.order - b.order);
}

export function findProject(slug: string) {
  return visibleProjects().find((p) => p.slug === slug) ?? null;
}
