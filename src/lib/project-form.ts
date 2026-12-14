import { z } from "zod";
import type { Project, ProjectPicture } from "@/content/projects";
import { driveUrl } from "./drive";

/**
 * A project as the owner edits it in the dashboard and as it is stored. Empty parts simply do not appear
 * on the site. `private`: only in the dashboard. `placeholder`: on the site with stand-in pictures, marked as
 * such and kept out of search engines. `published`: on the site, with its own pictures only.
 */
export type ProjectStatus = Project["status"];

const line = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters`);
const lines = z.array(line(300)).max(60).transform((l) => Array.from(new Set(l.filter(Boolean))));

const picture = z.object({
  driveId: z.string().regex(/^[\w-]{20,100}$/),
  width: z.number().int().min(1).max(30000),
  height: z.number().int().min(1).max(30000),
  alt: line(250),
  focus: z.string().regex(/^(100|\d{1,2})% (100|\d{1,2})%$/),
});
const gallery = z.array(picture.extend({ caption: line(200) })).max(60, "Please keep each gallery to 60 pictures");
const percent = z.number().min(0).max(100);

export const projectSchema = z.object({
  name: line(120).min(1, "Please enter the project's name"),
  category: line(80),
  location: line(120),
  style: line(120),
  attribution: line(400),
  summary: line(600),
  featured: z.boolean(),
  cover: picture.nullable(),
  story: z.object({ overview: line(4000), brief: line(4000), challenge: line(4000), concept: line(4000), solution: line(4000), contribution: line(4000) }),
  designDirection: lines,
  palette: z.array(z.object({ name: line(60), hex: z.string().regex(/^#[0-9a-f]{6}$/i) })).max(12),
  materials: lines,
  furniture: lines,
  credits: lines,
  layouts: gallery,
  renders: gallery,
  photography: gallery,
  rooms: z.array(z.object({ name: line(80).min(1, "Please name each room"), text: line(400), picture })).max(20),
  details: z.object({
    picture: picture.nullable(),
    notes: z.array(z.object({ x: percent, y: percent, title: line(100).min(1, "Please give each numbered note a title"), text: line(400) })).max(12),
  }),
});

export type ProjectInput = z.infer<typeof projectSchema>;
export type StoredPicture = z.infer<typeof picture>;
export type GalleryPicture = ProjectInput["layouts"][number];

export const emptyProject: ProjectInput = {
  name: "",
  category: "Residential Interior Design",
  location: "",
  style: "",
  attribution: "",
  summary: "",
  featured: true,
  cover: null,
  story: { overview: "", brief: "", challenge: "", concept: "", solution: "", contribution: "" },
  designDirection: [],
  palette: [],
  materials: [],
  furniture: [],
  credits: [],
  layouts: [],
  renders: [],
  photography: [],
  rooms: [],
  details: { picture: null, notes: [] },
};

/** A project written in the code, opened in the dashboard for the first time. Its own pictures are never in the code. */
export const fromSeed = (p: Project): ProjectInput => ({
  ...emptyProject,
  name: p.name,
  category: p.category,
  location: p.location ?? "",
  style: p.style ?? "",
  attribution: p.attribution ?? "",
  summary: p.summary ?? "",
  featured: p.featured,
  story: Object.fromEntries(Object.entries(p.story).map(([k, v]) => [k, v ?? ""])) as ProjectInput["story"],
  designDirection: p.designDirection,
  palette: p.palette,
  materials: p.materials,
  furniture: p.furniture,
  credits: p.credits,
});

/** The project as the site's pages read it. A picture without a description gets a plain one. */
export function toProject(slug: string, status: ProjectStatus, order: number, p: ProjectInput): Project {
  const show = (pic: StoredPicture, fallback: string): ProjectPicture => ({
    src: driveUrl(pic.driveId),
    width: pic.width,
    height: pic.height,
    focus: pic.focus,
    alt: pic.alt || `${p.name}: ${fallback}`,
  });
  const items = (list: GalleryPicture[], what: string) => ({
    items: list.map((pic, i) => ({ ...show(pic, pic.caption || `${what} ${i + 1}`), caption: pic.caption || undefined })),
  });
  const orNull = (s: string) => s || null;
  return {
    slug,
    status,
    order,
    name: p.name,
    featured: p.featured,
    category: p.category,
    location: orNull(p.location),
    style: orNull(p.style),
    attribution: orNull(p.attribution),
    summary: orNull(p.summary),
    cover: p.cover && show(p.cover, "the finished home"),
    story: Object.fromEntries(Object.entries(p.story).map(([k, v]) => [k, orNull(v)])) as Project["story"],
    designDirection: p.designDirection,
    palette: p.palette,
    materials: p.materials,
    furniture: p.furniture,
    credits: p.credits,
    layouts: items(p.layouts, "drawing"),
    renders: items(p.renders, "3D visualisation"),
    photography: items(p.photography, "photograph"),
    rooms: p.rooms.map((r) => ({ name: r.name, text: orNull(r.text), picture: show(r.picture, r.name) })),
    details: p.details.picture && p.details.notes.length ? { picture: show(p.details.picture, "details of a room"), notes: p.details.notes } : null,
  };
}
