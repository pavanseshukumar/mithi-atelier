import type { Picture } from "./site";

/** Gallery block of a case study. Rendered only when it has content. */
export type ProjectGallery = { items: (Picture & { caption?: string })[] };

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
  cover: Picture | null;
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
  details: ProjectGallery; // materials & details, mood boards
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
    details: empty,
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
    details: empty,
    photography: empty,
    credits: [],
  },
];

/** Draft projects are visible only when SHOW_DRAFTS=1 (local design review), never in production. */
export const showDrafts = process.env.SHOW_DRAFTS === "1" && process.env.NODE_ENV !== "production";

export function visibleProjects() {
  return projects
    .filter((p) => p.status === "published" || showDrafts)
    .sort((a, b) => a.order - b.order);
}

export function findProject(slug: string) {
  return visibleProjects().find((p) => p.slug === slug) ?? null;
}
